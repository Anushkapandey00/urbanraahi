const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/admin.model");
const User = require("../models/user.model");
const Trip = require("../models/trip.model");

// Register Admin
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new Admin({ username, email, password: hashedPassword });
    await admin.save();

    res.status(201).json({ message: "Admin created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login Admin
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });

    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign({ id: admin._id, role: admin.role }, "SECRET_KEY", { expiresIn: "1h" });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin powers: Ban a user
exports.banUser = async (req, res) => {
  try {
    const { userId } = req.params;
    await User.findByIdAndUpdate(userId, { isBanned: true });
    res.json({ message: "User banned successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin powers: Unban a user
exports.unbanUser = async (req, res) => {
  try {
    const { userId } = req.params;
    await User.findByIdAndUpdate(userId, { isBanned: false });
    res.json({ message: "User unbanned successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin powers: View all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.addTrip = async (req, res) => {
  try {
    const { title, destination, price, description, startDate, endDate } = req.body;

    const trip = new Trip({
      title,
      destination,
      price,
      description,
      startDate,
      endDate,
      createdBy: req.user.id
    });

    await trip.save();
    res.status(201).json({ message: "Trip created successfully", trip });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: Update Trip
exports.updateTrip = async (req, res) => {
  try {
    const { tripId } = req.params;
    const updatedTrip = await Trip.findByIdAndUpdate(tripId, req.body, { new: true });
    if (!updatedTrip) return res.status(404).json({ message: "Trip not found" });
    res.json({ message: "Trip updated successfully", updatedTrip });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: Delete Trip
exports.deleteTrip = async (req, res) => {
  try {
    const { tripId } = req.params;
    const deletedTrip = await Trip.findByIdAndDelete(tripId);
    if (!deletedTrip) return res.status(404).json({ message: "Trip not found" });
    res.json({ message: "Trip deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: View All Trips
exports.getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find();
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};