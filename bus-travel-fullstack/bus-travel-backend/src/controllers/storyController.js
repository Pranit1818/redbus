const Story = require('../models/Story');

/**
 * @desc    Get all stories
 * @route   GET /api/stories
 * @access  Public
 */
const getAllStories = async (req, res) => {
  try {
    const stories = await Story.find().sort({ createdAt: -1 }).populate('author', 'name email');
    res.json(stories);
  } catch (error) {
    console.error('Get stories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Get single story
 * @route   GET /api/stories/:id
 * @access  Public
 */
const getStoryById = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id).populate('author', 'name email');
    
    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }
    
    res.json(story);
  } catch (error) {
    console.error('Get story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Create new story
 * @route   POST /api/stories
 * @access  Private
 */
const createStory = async (req, res) => {
  try {
    const { title, description, imageUrl } = req.body;

    const story = await Story.create({
      title,
      description,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800',
      author: req.user._id,
      authorName: req.user.name
    });

    res.status(201).json(story);
  } catch (error) {
    console.error('Create story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Update story
 * @route   PUT /api/stories/:id
 * @access  Private
 */
const updateStory = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    // Check if user is the author
    if (story.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this story' });
    }

    const { title, description, imageUrl } = req.body;
    
    story.title = title || story.title;
    story.description = description || story.description;
    story.imageUrl = imageUrl || story.imageUrl;

    const updatedStory = await story.save();
    res.json(updatedStory);
  } catch (error) {
    console.error('Update story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Delete story
 * @route   DELETE /api/stories/:id
 * @access  Private
 */
const deleteStory = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    // Check if user is the author
    if (story.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this story' });
    }

    await story.deleteOne();
    res.json({ message: 'Story deleted successfully' });
  } catch (error) {
    console.error('Delete story error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllStories,
  getStoryById,
  createStory,
  updateStory,
  deleteStory
};
