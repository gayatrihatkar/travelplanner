const express = require("express");
const Feedback = require("../models/Feedback");

const router = express.Router();

// ================= ADD FEEDBACK =================
router.post("/add", async (req, res) => {
  try {
    const { userName, rating, comment } = req.body;

    if (!userName || !rating) {
      return res.status(400).json({
        message: "User name and rating are required"
      });
    }

    const feedback = await Feedback.create({
      userName,
      rating,
      comment: comment || ""
    });

    res.status(201).json({
      message: "Feedback submitted successfully",
      feedback
    });
  } catch (error) {
    console.error("FEEDBACK ERROR:", error);
    res.status(500).json({
      message: "Server error while submitting feedback"
    });
  }
});

module.exports = router;
