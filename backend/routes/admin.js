const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Trip = require("../models/Trip");
const Destination = require("../models/Destination");
const Feedback = require("../models/Feedback");

const router = express.Router();

// ================= ADMIN LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await User.findOne({ email, role: "admin" });
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    admin.lastLogin = new Date();
    await admin.save();

    res.json({
      message: "Admin login successful",
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ message: "Admin login error" });
  }
});

// ================= DASHBOARD STATS =================
router.get("/stats", async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalUsers = await User.countDocuments({ role: "user" });
    const totalDestinations = await Destination.countDocuments();

    // ✅ ALL trips counted
    const generatedPlans = await Trip.countDocuments();

    const newSignups = await User.countDocuments({
      role: "user",
      createdAt: { $gte: today },
    });

    // ✅ includes admin also
    const loginsToday = await User.countDocuments({
      lastLogin: { $gte: today },
    });

    res.json({
      totalUsers,
      totalDestinations,
      generatedPlans,
      loginsToday,
      newSignups,
    });
  } catch (err) {
    console.error("Admin stats error:", err);
    res.status(500).json({ message: "Admin stats error" });
  }
});

// ================= ✅ NEW: LOGIN USERS LIST =================
router.get("/logins", async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const users = await User.find({
      lastLogin: { $gte: today },
    })
      .select("name email role lastLogin")
      .sort({ lastLogin: -1 });

    res.json(users);
  } catch (err) {
    console.error("Fetch login users error:", err);
    res.status(500).json({ message: "Failed to fetch login users" });
  }
});

// ================= ALL GENERATED PLANS =================
router.get("/plans", async (req, res) => {
  try {
    const trips = await Trip.find()
      .populate("userId", "email name")
      .select("destination userId")
      .sort({ createdAt: -1 });

    res.json(trips);
  } catch (err) {
    console.error("Fetch plans error:", err);
    res.status(500).json({ message: "Failed to fetch plans" });
  }
});

// ================= USERS LIST =================
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({ role: "user" })
      .select("name email lastLogin createdAt")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    console.error("Fetch users error:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

// ================= FEEDBACK =================
router.get("/feedback", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    console.error("FETCH FEEDBACK ERROR:", error);
    res.status(500).json({ message: "Failed to fetch feedback" });
  }
});

// ================= NEW SIGNUPS =================
router.get("/signups", async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const users = await User.find({
      role: "user",
      createdAt: { $gte: today },
    })
      .select("name email createdAt")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    console.error("New signups error:", err);
    res.status(500).json({ message: "Failed to fetch new signups" });
  }
});

// ================= DESTINATIONS =================
router.get("/destinations", async (req, res) => {
  try {
    const destinations = await Destination.find().sort({ createdAt: -1 });
    res.json(destinations);
  } catch (err) {
    console.error("Fetch destinations error:", err);
    res.status(500).json({ message: "Failed to fetch destinations" });
  }
});

router.post("/destinations", async (req, res) => {
  try {
    const { name, description, image, tags, youtubeVideoId } = req.body;

    if (!name || !description || !image) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const destination = await Destination.create({
      name,
      description,
      image,
      tags,
      youtubeVideoId,
    });

    res.status(201).json(destination);
  } catch (err) {
    console.error("Add destination error:", err);
    res.status(500).json({ message: "Failed to add destination" });
  }
});

router.delete("/destinations/:id", async (req, res) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.json({ message: "Destination deleted" });
  } catch (err) {
    console.error("Delete destination error:", err);
    res.status(500).json({ message: "Failed to delete destination" });
  }
});

module.exports = router;