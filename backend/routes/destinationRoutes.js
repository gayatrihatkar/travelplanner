const express = require("express");
const router = express.Router();
const Destination = require("../models/Destination");

// ================= GET ALL DESTINATIONS =================
// Used by user destination page + search
router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find().sort({ createdAt: -1 });
    res.status(200).json(destinations);
  } catch (error) {
    console.error("FETCH DESTINATIONS ERROR:", error);
    res.status(500).json({
      message: "Failed to fetch destinations"
    });
  }
});

// ================= ADD DESTINATION =================
// (Admin dashboard uses /api/admin/destinations already)
router.post("/add", async (req, res) => {
  try {
    const { name, description, image, tags, youtubeVideoId } = req.body;

    if (!name || !description || !image) {
      return res.status(400).json({
        message: "Required fields missing"
      });
    }

    const destination = await Destination.create({
      name,
      description,
      image,
      tags: tags || [],
      youtubeVideoId: youtubeVideoId || ""
    });

    res.status(201).json(destination);
  } catch (error) {
    console.error("ADD DESTINATION ERROR:", error);
    res.status(500).json({
      message: "Failed to add destination"
    });
  }
});

module.exports = router;
