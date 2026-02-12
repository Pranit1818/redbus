import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { FaPlus, FaComment, FaTrash, FaEdit } from 'react-icons/fa';
import api from '../utils/api';

const Stories = () => {
  const { isAuthenticated, user } = useAuth();
  const { t } = useTranslation();
  
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);
  const [comments, setComments] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [storyForm, setStoryForm] = useState({
    title: '',
    description: '',
    imageUrl: ''
  });

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const { data } = await api.get('/stories');
      setStories(data);
    } catch (error) {
      toast.error('Failed to fetch stories');
    }
  };

  const fetchComments = async (storyId) => {
    try {
      const { data } = await api.get(`/comments/story/${storyId}`);
      setComments(data);
    } catch (error) {
      toast.error('Failed to fetch comments');
    }
  };

  const handleCreateStory = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await api.post('/stories', storyForm);
      toast.success('Story posted successfully!');
      setShowCreateModal(false);
      setStoryForm({ title: '', description: '', imageUrl: '' });
      fetchStories();
    } catch (error) {
      toast.error('Failed to create story');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStory = async (storyId) => {
    if (!window.confirm('Are you sure you want to delete this story?')) return;
    
    try {
      await api.delete(`/stories/${storyId}`);
      toast.success('Story deleted');
      fetchStories();
    } catch (error) {
      toast.error('Failed to delete story');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    
    try {
      await api.post('/comments', {
        text: commentText,
        storyId: selectedStory._id
      });
      toast.success('Comment added!');
      setCommentText('');
      fetchComments(selectedStory._id);
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`);
      toast.success('Comment deleted');
      fetchComments(selectedStory._id);
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  const openStoryModal = (story) => {
    setSelectedStory(story);
    fetchComments(story._id);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            {t('travelStories')}
          </h1>
          {isAuthenticated && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              <FaPlus />
              <span>{t('shareStory')}</span>
            </button>
          )}
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story) => (
            <div
              key={story._id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-200"
              onClick={() => openStoryModal(story)}
            >
              <img
                src={story.imageUrl}
                alt={story.title}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800';
                }}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {story.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {story.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    By {story.authorName}
                  </span>
                  {isAuthenticated && user?._id === story.author && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteStory(story._id);
                      }}
                      className="text-red-600 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {stories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No stories yet. Be the first to share your journey!
            </p>
          </div>
        )}
      </div>

      {/* Create Story Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              {t('shareStory')}
            </h2>
            <form onSubmit={handleCreateStory} className="space-y-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2">
                  {t('title')}
                </label>
                <input
                  type="text"
                  value={storyForm.title}
                  onChange={(e) => setStoryForm({ ...storyForm, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2">
                  {t('description')}
                </label>
                <textarea
                  value={storyForm.description}
                  onChange={(e) => setStoryForm({ ...storyForm, description: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows="5"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2">
                  {t('imageUrl')} (Optional)
                </label>
                <input
                  type="url"
                  value={storyForm.imageUrl}
                  onChange={(e) => setStoryForm({ ...storyForm, imageUrl: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:bg-gray-400"
                >
                  {loading ? t('loading') : t('postStory')}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded-lg hover:bg-gray-400"
                >
                  {t('close')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Story Detail Modal with Comments */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full my-8">
            <div className="p-6">
              <img
                src={selectedStory.imageUrl}
                alt={selectedStory.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800';
                }}
              />
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                {selectedStory.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {selectedStory.description}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                By {selectedStory.authorName} • {new Date(selectedStory.createdAt).toLocaleDateString()}
              </p>

              {/* Comments Section */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center space-x-2">
                  <FaComment />
                  <span>{t('comments')} ({comments.length})</span>
                </h3>

                {isAuthenticated && (
                  <form onSubmit={handleAddComment} className="mb-6">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-2"
                      placeholder={t('writeComment')}
                      rows="3"
                      required
                    />
                    <button
                      type="submit"
                      className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                    >
                      {t('addComment')}
                    </button>
                  </form>
                )}

                {/* Comments List */}
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {comments.map((comment) => (
                    <div key={comment._id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold text-gray-800 dark:text-white">
                            {comment.authorName}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(comment.createdAt).toLocaleString()}
                          </p>
                        </div>
                        {isAuthenticated && user?._id === comment.author && (
                          <button
                            onClick={() => handleDeleteComment(comment._id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <FaTrash />
                          </button>
                        )}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{comment.text}</p>
                    </div>
                  ))}
                  {comments.length === 0 && (
                    <p className="text-center text-gray-500 dark:text-gray-400 py-4">
                      No comments yet. Be the first to comment!
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedStory(null)}
                className="mt-6 w-full py-2 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded-lg hover:bg-gray-400"
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stories;
