const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    destination: {
      type: String,
      required: true,
      trim: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    budget: {
      type: String,
      default: "",
    },

    travelStyle: {
      type: String,
      enum: [
        "family-friendly",
        "adventure",
        "relaxation",
        "budget",
        "culture",
      ],
      default: "budget",
    },

    itinerary: {
      type: String,
      default: "",
    },

    // ✅ NEW: track only real generated plans
    isGenerated: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);