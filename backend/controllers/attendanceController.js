import Attendance from "../models/Attendance.js";

export const addAttendance = async (req, res) => {
  try {
    const {
      userId: bodyUserId,
      userName: bodyUserName,
      className,
      method
    } = req.body;

    const sessionUser = req.session?.user || {};
    const userId = bodyUserId || sessionUser.id;
    const userName = bodyUserName || sessionUser.username;

    if (!userId || !userName || !className || !method) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const newRecord = new Attendance({
      userId,
      userName,
      className,
      method,
      date: new Date(),
    });

    await newRecord.save();
    res.status(200).json({ message: "Attendance saved" });
  } catch (err) {
    console.error("❌ Error saving attendance:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// Fetch attendance data
export const getAttendance = async (req, res) => {
  try {
    const { className } = req.query;
    let attendanceRecords = [];

    if (className) {
      attendanceRecords = await Attendance.find({ className });
    } else {
      attendanceRecords = await Attendance.find();
    }

    // Log to verify the fetched data
    console.log("Fetched Attendance:", attendanceRecords);

    res.status(200).json(attendanceRecords);
  } catch (error) {
    console.error("Error fetching attendance:", error);
    res.status(500).json({ message: "Server error", error });
  }
};
