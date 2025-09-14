const Contact = require('../models/contact.model');

exports.createContact = async (req, res) => {
  const c = await Contact.create(req.body);
  res.status(201).json(c);
};

exports.getContacts = async (req, res) => {
  const list = await Contact.find();
  res.json(list);
};
