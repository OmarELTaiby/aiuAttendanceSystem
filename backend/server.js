import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import Attendance from "./models/Attendance.js"; // ✅ Make sure this path is correct
import authRoutes from "./routes/authRoutes.js"; // Make sure the path is correct
import chatRoutes from './routes/chatRoutes.js'; // adjust path as needed
import attendanceRoutes from "./routes/attendanceRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/attendance", attendanceRoutes);

// Session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'mysecret',  // Use a strong secret key
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,  // MongoDB URI for session storage
      collectionName: 'sessions',      // Mongo collection to store sessions
    }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',  // Set to true if using HTTPS
      maxAge: 1000 * 60 * 60 * 24,  // 1-day session expiry
    },
  })
);

app.use("/api/auth", authRoutes);
app.use('/api/chat', chatRoutes);

// MongoDB Connection
mongoose.connect("mongodb+srv://omareltaiby2023:Password123@cluster0.cv4f5g8.mongodb.net/", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

// POST: Save attendance


// GET: Fetch attendance
app.get("/api/attendance", async (req, res) => {
  try {
    const { className } = req.query;
    const filter = className ? { className } : {};
    const records = await Attendance.find(filter).sort({ date: -1 });

    // Calculate the absence count for each student
    const attendanceWithAbsences = records.map((record) => {
      const absenceCount = records.filter(
        (r) => r.userId === record.userId && r.method === "absent"
      ).length;
      return { ...record.toObject(), absenceCount };
    });

    res.status(200).json(attendanceWithAbsences);
  } catch (err) {
    console.error("❌ Error fetching attendance:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT: Update attendance
app.put("/api/attendance/:id", async (req, res) => {
  try {
    const { id } = req.params;  // Extract the attendance record ID from the request
    const { userId, userName, className, method } = req.body;  // Get the updated values from the request body

    // Ensure the required fields are present
    if (!userId || !userName || !className || !method) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // Find the record by ID and update it
    const updatedRecord = await Attendance.findByIdAndUpdate(
      id,
      { userId, userName, className, method },
      { new: true }  // Return the updated document
    );

    if (!updatedRecord) {
      return res.status(404).json({ message: "Attendance record not found" });
    }

    res.status(200).json({ message: "Attendance updated", updatedRecord });
  } catch (err) {
    console.error("❌ Error updating attendance:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
