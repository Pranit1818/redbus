const Comment = require('../models/Comment');
const Story = require('../models/Story');

/**
 * @desc    Get comments for a story
 * @route   GET /api/comments/story/:storyId
 * @access  Public
 */
const getCommentsByStory = async (req, res) => {
  try {
    const comments = await Comment.find({ story: req.params.storyId })
      .sort({ createdAt: -1 })
      .populate('author', 'name email');
    
    res.json(comments);
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Create new comment
 * @route   POST /api/comments
 * @access  Private
 */
const createComment = async (req, res) => {
  try {
    const { text, storyId } = req.body;

    // Check if story exists
    const story = await Story.findById(storyId);
    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    const comment = await Comment.create({
      text,
      story: storyId,
      author: req.user._id,
      authorName: req.user.name
    });

    const populatedComment = await Comment.findById(comment._id).populate('author', 'name email');
    res.status(201).json(populatedComment);
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Delete comment
 * @route   DELETE /api/comments/:id
 * @access  Private
 */
const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user is the author
    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    await comment.deleteOne();
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getCommentsByStory,
  createComment,
  deleteComment
};
