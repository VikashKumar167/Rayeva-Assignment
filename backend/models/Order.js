const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  product: String,
  quantity: Number,
  plastic_saved: Number,
  carbon_avoided: Number,
  impact_statement: String
});

module.exports = mongoose.model("Order", OrderSchema);