const connectDB = require("./_db");
const Booking = require("./_model");

module.exports = async (req, res) => {
  await connectDB();

  if (req.method === "POST") {
    try {
      const newBooking = new Booking(req.body);
      await newBooking.save();
      return res.status(200).json({ success: true });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
  
  res.status(405).json({ message: "Method not allowed" });
};