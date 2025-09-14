const Trip = require("../models/trip.model");
const Booking = require("../models/booking.model");
const storageService=('..services/storage.service');
const{v4:uuid}=require("uuid")


// Public: Get all trips
exports.getTrips = async (req, res) => {
  try {
    const trips = await Trip.find();
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Public: Get single trip
exports.getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId);
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
   }
};


// User: Book a trip
exports.bookTrip = async (req, res) => {
  try {
    const booking = new Booking({
      user: req.user.id,   // taken from JWT
      trip: req.params.tripId
    });
    await booking.save();
    res.status(201).json({ message: "Trip booked successfully", booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
  const fileUploadResult=await storageService.uploadFile(req.file.buffer,uuid())
  console.log(fileUploadResult)
};
