import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { FaBus, FaMapMarkedAlt, FaBook } from 'react-icons/fa';
import api from '../utils/api';
import { toast } from 'react-toastify';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [bookingForm, setBookingForm] = useState({
    source: '',
    destination: '',
    travelDate: '',
    passengers: 1
  });
  const [loading, setLoading] = useState(false);

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error('Please login to book tickets');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      await api.post('/bookings', bookingForm);
      toast.success('Booking confirmed! Check your notifications.');
      setBookingForm({ source: '', destination: '', travelDate: '', passengers: 1 });
      navigate('/bookings');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            {t('welcome')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            {t('bookYourJourney')}
          </p>
        </div>

        {/* Booking Form */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            {t('bookNow')}
          </h2>
          <form onSubmit={handleBooking} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2">
                  {t('source')}
                </label>
                <input
                  type="text"
                  value={bookingForm.source}
                  onChange={(e) => setBookingForm({ ...bookingForm, source: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                  placeholder="Mumbai"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2">
                  {t('destination')}
                </label>
                <input
                  type="text"
                  value={bookingForm.destination}
                  onChange={(e) => setBookingForm({ ...bookingForm, destination: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                  placeholder="Pune"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2">
                  {t('travelDate')}
                </label>
                <input
                  type="date"
                  value={bookingForm.travelDate}
                  onChange={(e) => setBookingForm({ ...bookingForm, travelDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2">
                  {t('passengers')}
                </label>
                <input
                  type="number"
                  value={bookingForm.passengers}
                  onChange={(e) => setBookingForm({ ...bookingForm, passengers: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                  min="1"
                  max="10"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 transition-colors duration-200"
            >
              {loading ? t('loading') : t('bookNow')}
            </button>
          </form>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8">
          <div 
            onClick={() => navigate('/stories')}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center cursor-pointer hover:shadow-2xl transition-shadow duration-200"
          >
            <div className="flex justify-center mb-4">
              <FaBook className="text-5xl text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              {t('travelStories')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {t('exploreStories')}
            </p>
          </div>

          <div 
            onClick={() => navigate('/route-planner')}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center cursor-pointer hover:shadow-2xl transition-shadow duration-200"
          >
            <div className="flex justify-center mb-4">
              <FaMapMarkedAlt className="text-5xl text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              {t('routePlanner')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {t('planRoute')}
            </p>
          </div>

          <div 
            onClick={() => isAuthenticated ? navigate('/bookings') : navigate('/login')}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center cursor-pointer hover:shadow-2xl transition-shadow duration-200"
          >
            <div className="flex justify-center mb-4">
              <FaBus className="text-5xl text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              {t('myBookings')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              View and manage bookings
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
