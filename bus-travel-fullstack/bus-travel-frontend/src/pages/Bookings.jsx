import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { FaBus, FaCalendar, FaUsers, FaMoneyBill, FaTimes } from 'react-icons/fa';
import api from '../utils/api';

const Bookings = () => {
  const { t } = useTranslation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/bookings');
      setBookings(data);
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await api.put(`/bookings/${bookingId}/cancel`);
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (error) {
      toast.error('Failed to cancel booking');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-600 dark:text-gray-300 text-xl">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
          {t('myBookings')}
        </h1>

        {bookings.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center">
            <FaBus className="text-6xl text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
              No bookings yet
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Start your journey by booking your first bus ticket!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1 space-y-3">
                    {/* Route */}
                    <div className="flex items-center space-x-4">
                      <FaBus className="text-2xl text-primary-600 dark:text-primary-400" />
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Route</p>
                        <p className="text-xl font-bold text-gray-800 dark:text-white">
                          {booking.source} → {booking.destination}
                        </p>
                      </div>
                    </div>

                    {/* Date and Passengers */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <FaCalendar className="text-gray-500 dark:text-gray-400" />
                        <div>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            {t('travelDate')}
                          </p>
                          <p className="text-gray-800 dark:text-white font-semibold">
                            {new Date(booking.travelDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FaUsers className="text-gray-500 dark:text-gray-400" />
                        <div>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            {t('passengers')}
                          </p>
                          <p className="text-gray-800 dark:text-white font-semibold">
                            {booking.passengers}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center space-x-2">
                      <FaMoneyBill className="text-green-600 dark:text-green-400" />
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">
                          {t('totalPrice')}
                        </p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          ₹{booking.totalPrice}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status and Actions */}
                  <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end space-y-3">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                        booking.status
                      )}`}
                    >
                      {booking.status.toUpperCase()}
                    </span>
                    
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => handleCancelBooking(booking._id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      >
                        <FaTimes />
                        <span>{t('cancel')}</span>
                      </button>
                    )}

                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Booked on {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
