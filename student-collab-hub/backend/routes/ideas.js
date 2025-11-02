import express from 'express';
import { body, validationResult } from 'express-validator';
import Idea from '../models/Idea.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/ideas
// @desc    Get all ideas
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { status, domain, ownerId } = req.query;
    let query = {};

    if (status) query.status = status;
    if (domain) query.domain = domain;
    if (ownerId) query.ownerId = ownerId;

    const ideas = await Idea.find(query)
      .populate('ownerId', 'name email college skills')
      .populate('team', 'name email skills')
      .populate('messages.senderId', 'name')
      .sort({ createdAt: -1 });
    
    res.json(ideas);
  } catch (error) {
    console.error('Get ideas error:', error);
    res.status(500).json({ message: 'Server error fetching ideas' });
  }
});

// @route   GET /api/ideas/:id
// @desc    Get idea by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id)
      .populate('ownerId', 'name email college skills')
      .populate('team', 'name email college skills')
      .populate('messages.senderId', 'name');
    
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }
    
    res.json(idea);
  } catch (error) {
    console.error('Get idea error:', error);
    res.status(500).json({ message: 'Server error fetching idea' });
  }
});

// @route   POST /api/ideas
// @desc    Create new idea
// @access  Private
router.post('/', protect, [
  body('title').notEmpty().trim().withMessage('Title is required'),
  body('description').notEmpty().trim().withMessage('Description is required'),
  body('domain').notEmpty().trim().withMessage('Domain is required'),
  body('requiredSkills').isArray().withMessage('Required skills must be an array')
], async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, domain, requiredSkills, status } = req.body;

    const idea = await Idea.create({
      title,
      description,
      domain,
      requiredSkills: requiredSkills || [],
      status: status || 'open',
      ownerId: req.user._id,
      team: [req.user._id],
      messages: []
    });

    const populatedIdea = await Idea.findById(idea._id)
      .populate('ownerId', 'name email college skills')
      .populate('team', 'name email skills');

    res.status(201).json(populatedIdea);
  } catch (error) {
    console.error('Create idea error:', error);
    res.status(500).json({ message: 'Server error creating idea' });
  }
});

// @route   PUT /api/ideas/:id
// @desc    Update idea
// @access  Private (owner only)
router.put('/:id', protect, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check if user is the owner
    if (idea.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this idea' });
    }

    // Update fields
    idea.title = req.body.title || idea.title;
    idea.description = req.body.description || idea.description;
    idea.domain = req.body.domain || idea.domain;
    idea.requiredSkills = req.body.requiredSkills || idea.requiredSkills;
    idea.status = req.body.status || idea.status;
    idea.githubUrl = req.body.githubUrl !== undefined ? req.body.githubUrl : idea.githubUrl;
    idea.demoUrl = req.body.demoUrl !== undefined ? req.body.demoUrl : idea.demoUrl;

    const updatedIdea = await idea.save();
    
    const populatedIdea = await Idea.findById(updatedIdea._id)
      .populate('ownerId', 'name email college skills')
      .populate('team', 'name email skills');

    res.json(populatedIdea);
  } catch (error) {
    console.error('Update idea error:', error);
    res.status(500).json({ message: 'Server error updating idea' });
  }
});

// @route   DELETE /api/ideas/:id
// @desc    Delete idea
// @access  Private (owner only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check if user is the owner
    if (idea.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this idea' });
    }

    await idea.deleteOne();
    res.json({ message: 'Idea removed successfully' });
  } catch (error) {
    console.error('Delete idea error:', error);
    res.status(500).json({ message: 'Server error deleting idea' });
  }
});

// @route   POST /api/ideas/:id/messages
// @desc    Add message to idea
// @access  Private (team members only)
router.post('/:id/messages', protect, [
  body('text').notEmpty().trim().withMessage('Message text is required')
], async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const idea = await Idea.findById(req.params.id);
    
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check if user is in the team
    const isTeamMember = idea.team.some(memberId => memberId.toString() === req.user._id.toString());
    if (!isTeamMember) {
      return res.status(403).json({ message: 'Only team members can send messages' });
    }

    const newMessage = {
      text: req.body.text,
      senderId: req.user._id,
      timestamp: new Date()
    };

    idea.messages.push(newMessage);
    await idea.save();

    const populatedIdea = await Idea.findById(idea._id)
      .populate('ownerId', 'name email college skills')
      .populate('team', 'name email skills')
      .populate('messages.senderId', 'name');

    res.status(201).json(populatedIdea);
  } catch (error) {
    console.error('Add message error:', error);
    res.status(500).json({ message: 'Server error adding message' });
  }
});

// @route   POST /api/ideas/:id/team/:userId
// @desc    Add user to team
// @access  Private (owner only)
router.post('/:id/team/:userId', protect, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check if user is the owner
    if (idea.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the owner can add team members' });
    }

    // Check if user is already in team
    const isAlreadyInTeam = idea.team.some(memberId => memberId.toString() === req.params.userId);
    if (isAlreadyInTeam) {
      return res.status(400).json({ message: 'User is already in the team' });
    }

    idea.team.push(req.params.userId);
    await idea.save();

    const populatedIdea = await Idea.findById(idea._id)
      .populate('ownerId', 'name email college skills')
      .populate('team', 'name email skills');

    res.json(populatedIdea);
  } catch (error) {
    console.error('Add team member error:', error);
    res.status(500).json({ message: 'Server error adding team member' });
  }
});

// @route   DELETE /api/ideas/:id/team/:userId
// @desc    Remove user from team
// @access  Private (owner only)
router.delete('/:id/team/:userId', protect, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check if user is the owner
    if (idea.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the owner can remove team members' });
    }

    // Cannot remove the owner
    if (req.params.userId === idea.ownerId.toString()) {
      return res.status(400).json({ message: 'Cannot remove the owner from the team' });
    }

    idea.team = idea.team.filter(memberId => memberId.toString() !== req.params.userId);
    await idea.save();

    const populatedIdea = await Idea.findById(idea._id)
      .populate('ownerId', 'name email college skills')
      .populate('team', 'name email skills');

    res.json(populatedIdea);
  } catch (error) {
    console.error('Remove team member error:', error);
    res.status(500).json({ message: 'Server error removing team member' });
  }
});

export default router;
