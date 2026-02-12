const Booking = require('../models/Booking');
const Notification = require('../models/Notification');
const { sendBookingConfirmation } = require('../utils/emailService');

/**
 * @desc    Get all bookings for logged in user
 * @route   GET /api/bookings
 * @access  Private
 */
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Get single booking
 * @route   GET /api/bookings/:id
 * @access  Private
 */
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Create new booking
 * @route   POST /api/bookings
 * @access  Private
 */
const createBooking = async (req, res) => {
  try {
    const { source, destination, travelDate, passengers } = req.body;

    // Calculate price (₹500 per passenger as base price)
    const totalPrice = passengers * 500;

    const booking = await Booking.create({
      user: req.user._id,
      userName: req.user.name,
      source,
      destination,
      travelDate,
      passengers,
      totalPrice,
      status: 'confirmed'
    });

    // Create notification for user
    await Notification.create({
      user: req.user._id,
      title: 'Booking Confirmed',
      message: `Your booking from ${source} to ${destination} has been confirmed. Total: ₹${totalPrice}`,
      type: 'booking'
    });

    // Send mock email
    await sendBookingConfirmation(req.user.email, {
      source,
      destination,
      travelDate,
      passengers,
      totalPrice
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Cancel booking
 * @route   PUT /api/bookings/:id/cancel
 * @access  Private
 */
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Create notification
    await Notification.create({
      user: req.user._id,
      title: 'Booking Cancelled',
      message: `Your booking from ${booking.source} to ${booking.destination} has been cancelled.`,
      type: 'booking'
    });

    res.json(booking);
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getUserBookings,
  getBookingById,
  createBooking,
  cancelBooking
};
