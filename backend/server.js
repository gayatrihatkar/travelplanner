const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/admin");
const destinationRoutes = require("./routes/destinationRoutes");
const tripRoutes = require("./routes/tripRoutes");
const feedbackRoutes = require("./routes/feedback"); 
const aiRoutes = require("./routes/aiRoutes");// ✅ FIXED

const app = express();

// ===== MIDDLEWARE =====
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

// ===== ROUTES =====
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/ai", aiRoutes);

// ===== DATABASE CONNECTION =====
connectDB();

// ===== SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
