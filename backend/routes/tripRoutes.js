const express = require("express");
const Trip = require("../models/Trip");

const router = express.Router();

// ================= SAVE TRIP =================
// POST /api/trips/add
router.post("/add", async (req, res) => {
  try {
    const {
      userId,
      destination,
      budget,
      startDate,
      endDate,
      travelStyle,
      itinerary,
    } = req.body;

    if (!userId || !destination) {
      return res.status(400).json({
        message: "User and destination are required",
      });
    }

    const trip = await Trip.create({
      userId,
      destination,
      budget: budget || "",
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
      travelStyle: travelStyle || "budget",
      itinerary: itinerary || "",

      // ✅ IMPORTANT FIX FOR ADMIN DASHBOARD
      isGenerated: itinerary && itinerary.trim() !== "" ? true : false,
    });

    res.status(201).json({
      message: "Trip saved successfully",
      trip,
    });
  } catch (error) {
    console.error("SAVE TRIP ERROR:", error);
    res.status(500).json({
      message: "Failed to save trip",
    });
  }
});

// ================= GET MY TRIPS =================
// GET /api/trips/:userId
router.get("/:userId", async (req, res) => {
  try {
    const trips = await Trip.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json(trips);
  } catch (error) {
    console.error("FETCH TRIPS ERROR:", error);
    res.status(500).json({
      message: "Failed to fetch trips",
    });
  }
});

module.exports = router;