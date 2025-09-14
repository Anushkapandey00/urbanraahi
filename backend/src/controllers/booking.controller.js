const Booking = require('../models/booking.model');
const Trip = require('../models/trip.model');

exports.createBooking = async (req, res) => {
  try {
    const { tripId } = req.body;
    const trip = await Trip.findById(tripId);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });

    const booking = await Booking.create({ user: req.user.id, trip: tripId });
    // optionally create payment order here
    res.status(201).json(booking);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getUserBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id }).populate('trip');
  res.json(bookings);
};

// Admin: list all bookings
exports.getAllBookings = async (req, res) => {
  const bookings = await Booking.find().populate('trip user');
  res.json(bookings);
};

exports.updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const booking = await Booking.findByIdAndUpdate(id, { status }, { new: true });
  res.json(booking);
};
