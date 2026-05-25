const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true   // ✅ enables search
    },

    description: {
      type: String,
      required: true
    },

    image: {
      type: String,
      required: true
    },

    tags: {
      type: [String],
      default: []
    },

    youtubeVideoId: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Destination", destinationSchema);
