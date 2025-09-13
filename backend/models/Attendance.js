import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  className: { type: String, required: true },
  method: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;
