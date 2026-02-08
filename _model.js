const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  service: String,
  price: String,
  date: String,
  time: String
}, { timestamps: true });

module.exports =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
