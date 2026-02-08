const connectDB = require("./_db");
const Booking = require("./_model");

module.exports = async (req, res) => {
  await connectDB();
  // Gets the single most recent booking
  const latest = await Booking.findOne().sort({ createdAt: -1 });
  res.json({ success: true, data: latest });
};