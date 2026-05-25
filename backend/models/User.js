const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true, // ✅ fast lookup
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // ✅ Track last login (used for dashboard analytics)
    lastLogin: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true, // ✅ adds createdAt & updatedAt
  }
);

// ✅ Optional: clean JSON output (remove password automatically)
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userSchema);