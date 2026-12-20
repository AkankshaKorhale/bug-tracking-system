const mongoose = require('mongoose');

// Small helper collection that stores an auto-incrementing number used for bug IDs (BUG-0001, ...)
const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

module.exports = mongoose.model('Counter', counterSchema);
