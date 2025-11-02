import express from 'express';
import JoinRequest from '../models/JoinRequest.js';
import Idea from '../models/Idea.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/join-requests
// @desc    Get all join requests (with filters)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { ideaId, userId, status } = req.query;
    let query = {};

    if (ideaId) query.ideaId = ideaId;
    if (userId) query.userId = userId;
    if (status) query.status = status;

    const joinRequests = await JoinRequest.find(query)
      .populate('ideaId', 'title description domain ownerId')
      .populate('userId', 'name email college skills')
      .sort({ createdAt: -1 });
    
    res.json(joinRequests);
  } catch (error) {
    console.error('Get join requests error:', error);
    res.status(500).json({ message: 'Server error fetching join requests' });
  }
});

// @route   GET /api/join-requests/my-ideas
// @desc    Get join requests for user's ideas
// @access  Private
router.get('/my-ideas', protect, async (req, res) => {
  try {
    // Find all ideas owned by the current user
    const userIdeas = await Idea.find({ ownerId: req.user._id }).select('_id');
    const ideaIds = userIdeas.map(idea => idea._id);

    // Find join requests for those ideas
    const joinRequests = await JoinRequest.find({ 
      ideaId: { $in: ideaIds },
      status: 'pending'
    })
      .populate('ideaId', 'title description domain')
      .populate('userId', 'name email college skills')
      .sort({ createdAt: -1 });
    
    res.json(joinRequests);
  } catch (error) {
    console.error('Get my ideas join requests error:', error);
    res.status(500).json({ message: 'Server error fetching join requests' });
  }
});

// @route   GET /api/join-requests/:id
// @desc    Get join request by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const joinRequest = await JoinRequest.findById(req.params.id)
      .populate('ideaId', 'title description domain ownerId')
      .populate('userId', 'name email college skills');
    
    if (!joinRequest) {
      return res.status(404).json({ message: 'Join request not found' });
    }
    
    res.json(joinRequest);
  } catch (error) {
    console.error('Get join request error:', error);
    res.status(500).json({ message: 'Server error fetching join request' });
  }
});

// @route   POST /api/join-requests
// @desc    Create new join request
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { ideaId } = req.body;

    if (!ideaId) {
      return res.status(400).json({ message: 'Idea ID is required' });
    }

    // Check if idea exists
    const idea = await Idea.findById(ideaId);
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check if user is already in the team
    const isAlreadyInTeam = idea.team.some(memberId => memberId.toString() === req.user._id.toString());
    if (isAlreadyInTeam) {
      return res.status(400).json({ message: 'You are already a member of this team' });
    }

    // Check if user is the owner
    if (idea.ownerId.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You are the owner of this idea' });
    }

    // Check if request already exists
    const existingRequest = await JoinRequest.findOne({
      ideaId,
      userId: req.user._id
    });

    if (existingRequest) {
      if (existingRequest.status === 'pending') {
        return res.status(400).json({ message: 'You have already sent a request to join this idea' });
      } else if (existingRequest.status === 'rejected') {
        // Allow resubmission if previously rejected
        existingRequest.status = 'pending';
        await existingRequest.save();
        
        const populatedRequest = await JoinRequest.findById(existingRequest._id)
          .populate('ideaId', 'title description domain')
          .populate('userId', 'name email college skills');
        
        return res.json(populatedRequest);
      }
    }

    // Create new join request
    const joinRequest = await JoinRequest.create({
      ideaId,
      userId: req.user._id
    });

    const populatedRequest = await JoinRequest.findById(joinRequest._id)
      .populate('ideaId', 'title description domain')
      .populate('userId', 'name email college skills');

    res.status(201).json(populatedRequest);
  } catch (error) {
    console.error('Create join request error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Join request already exists' });
    }
    res.status(500).json({ message: 'Server error creating join request' });
  }
});

// @route   PUT /api/join-requests/:id/approve
// @desc    Approve join request
// @access  Private (idea owner only)
router.put('/:id/approve', protect, async (req, res) => {
  try {
    const joinRequest = await JoinRequest.findById(req.params.id)
      .populate('ideaId');
    
    if (!joinRequest) {
      return res.status(404).json({ message: 'Join request not found' });
    }

    // Check if user is the owner of the idea
    if (joinRequest.ideaId.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the idea owner can approve requests' });
    }

    if (joinRequest.status !== 'pending') {
      return res.status(400).json({ message: 'This request has already been processed' });
    }

    // Update join request status
    joinRequest.status = 'approved';
    await joinRequest.save();

    // Add user to idea team
    const idea = await Idea.findById(joinRequest.ideaId._id);
    if (!idea.team.includes(joinRequest.userId)) {
      idea.team.push(joinRequest.userId);
      await idea.save();
    }

    const populatedRequest = await JoinRequest.findById(joinRequest._id)
      .populate('ideaId', 'title description domain')
      .populate('userId', 'name email college skills');

    res.json(populatedRequest);
  } catch (error) {
    console.error('Approve join request error:', error);
    res.status(500).json({ message: 'Server error approving join request' });
  }
});

// @route   PUT /api/join-requests/:id/reject
// @desc    Reject join request
// @access  Private (idea owner only)
router.put('/:id/reject', protect, async (req, res) => {
  try {
    const joinRequest = await JoinRequest.findById(req.params.id)
      .populate('ideaId');
    
    if (!joinRequest) {
      return res.status(404).json({ message: 'Join request not found' });
    }

    // Check if user is the owner of the idea
    if (joinRequest.ideaId.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the idea owner can reject requests' });
    }

    if (joinRequest.status !== 'pending') {
      return res.status(400).json({ message: 'This request has already been processed' });
    }

    // Update join request status
    joinRequest.status = 'rejected';
    await joinRequest.save();

    const populatedRequest = await JoinRequest.findById(joinRequest._id)
      .populate('ideaId', 'title description domain')
      .populate('userId', 'name email college skills');

    res.json(populatedRequest);
  } catch (error) {
    console.error('Reject join request error:', error);
    res.status(500).json({ message: 'Server error rejecting join request' });
  }
});

// @route   DELETE /api/join-requests/:id
// @desc    Delete join request
// @access  Private (request creator or idea owner)
router.delete('/:id', protect, async (req, res) => {
  try {
    const joinRequest = await JoinRequest.findById(req.params.id)
      .populate('ideaId');
    
    if (!joinRequest) {
      return res.status(404).json({ message: 'Join request not found' });
    }

    // Check if user is the creator or the idea owner
    const isCreator = joinRequest.userId.toString() === req.user._id.toString();
    const isOwner = joinRequest.ideaId.ownerId.toString() === req.user._id.toString();

    if (!isCreator && !isOwner) {
      return res.status(403).json({ message: 'Not authorized to delete this request' });
    }

    await joinRequest.deleteOne();
    res.json({ message: 'Join request removed successfully' });
  } catch (error) {
    console.error('Delete join request error:', error);
    res.status(500).json({ message: 'Server error deleting join request' });
  }
});

export default router;
