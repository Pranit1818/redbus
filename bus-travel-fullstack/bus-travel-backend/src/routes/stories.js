const express = require('express');
const router = express.Router();
const {
  getAllStories,
  getStoryById,
  createStory,
  updateStory,
  deleteStory
} = require('../controllers/storyController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/', getAllStories);
router.get('/:id', getStoryById);

// Protected routes
router.post('/', protect, createStory);
router.put('/:id', protect, updateStory);
router.delete('/:id', protect, deleteStory);

module.exports = router;
