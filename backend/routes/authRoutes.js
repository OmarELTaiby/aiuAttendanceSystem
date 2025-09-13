import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Register route
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  // ✅ Password validation
  if (!password || password.length < 6 || !/[a-zA-Z]/.test(password)) {
    return res.status(400).json({
      message: "Password must be at least 6 characters long and contain at least one letter",
    });
  }

  try {
    const userExists = await User.findOne({ username });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashedPassword });

    res.status(201).json({ message: "User created", userId: user._id });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Login route with session management
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Set session data
    req.session.user = { id: user._id, username: user.username };  // Storing user info in session

    // Optional: Generate a JWT token (if you still need to use it in the future)
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({ token, message: "Login successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Logout route to clear session
router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to log out" });
    }
    res.status(200).json({ message: "Logged out successfully" });
  });
});

// Protected route that requires session authentication
router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "Welcome to the protected route!" });
});

export default router;
