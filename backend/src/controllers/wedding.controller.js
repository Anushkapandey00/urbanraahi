const Wedding = require('../models/wedding.model');

exports.listWeddings = async (req, res) => {
  const items = await Wedding.find();
  res.json(items);
};

exports.createWedding = async (req, res) => {
  const item = await Wedding.create(req.body);
  res.status(201).json(item);
};

exports.bookWedding = async (req, res) => {
  // Implementation depends on booking model for weddings — similar to trip booking
  res.json({ message: 'booking endpoint placeholder' });
};
