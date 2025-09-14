const mongoose = require('mongoose');

const weddingSchema = new mongoose.Schema({
  location: { type: String, required: true },
  title: { type: String },
  description: { type: String },
  price: { type: Number },
  images: [{ type: String }],
  availableSlots: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Wedding', weddingSchema);
