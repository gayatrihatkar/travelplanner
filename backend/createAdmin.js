const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/traveldb");

async function createAdmin() {
  const exists = await User.findOne({ email: "admin@wanderwise.ai" });
  if (exists) {
    console.log("Admin already exists");
    process.exit();
  }

  const hashedPassword = await bcrypt.hash("admin123", 10);

  await User.create({
    name: "Admin",
    email: "admin@wanderwise.ai",
    password: hashedPassword,
    role: "admin"
  });

  console.log("Admin created in traveldb");
  process.exit();
}

createAdmin();
