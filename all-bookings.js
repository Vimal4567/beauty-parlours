const connectDB = require("./_db");
const Booking = require("./_model");

module.exports = async (req, res) => {
  await connectDB();
  const all = await Booking.find().sort({ createdAt: -1 });
  res.json({ success: true, data: all });
};
