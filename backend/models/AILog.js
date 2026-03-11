const mongoose = require("mongoose");

const AILogSchema = new mongoose.Schema({
  module: String,
  prompt: String,
  response: Object,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AILog", AILogSchema);