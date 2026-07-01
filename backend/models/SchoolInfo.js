const mongoose = require('mongoose');

const SchoolInfoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tagline: { type: String },
  about: { type: String },
  admission: { type: String },
  programs: { type: [String] },
  contactEmail: { type: String },
  contactPhone: { type: String },
  address: { type: String },
});

module.exports = mongoose.model('SchoolInfo', SchoolInfoSchema);
