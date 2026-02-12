const express = require('express');
const router = express.Router();
const {
  getCommentsByStory,
  createComment,
  deleteComment
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/story/:storyId', getCommentsByStory);

// Protected routes
router.post('/', protect, createComment);
router.delete('/:id', protect, deleteComment);

module.exports = router;
