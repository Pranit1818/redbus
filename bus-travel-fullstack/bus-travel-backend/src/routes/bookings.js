const express = require('express');
const router = express.Router();
const {
  getUserBookings,
  getBookingById,
  createBooking,
  cancelBooking
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

// All booking routes are protected
router.use(protect);

router.get('/', getUserBookings);
router.get('/:id', getBookingById);
router.post('/', createBooking);
router.put('/:id/cancel', cancelBooking);

module.exports = router;
