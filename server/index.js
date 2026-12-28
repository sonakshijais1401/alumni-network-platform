const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

dotenv.config();

const app = express();

/* =======================
   MIDDLEWARES
======================= */

// ✅ Better CORS (more flexible)
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://alumni-network-platform-frontend.onrender.com"
  ],
  credentials: true
}));

// ✅ Body parser
app.use(express.json());

// ✅ Static folder for uploads
app.use("/uploads", express.static("uploads"));

/* =======================
   ROUTES
======================= */

app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/users", userRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/applications", applicationRoutes);

/* =======================
   ROOT CHECK
======================= */

app.get("/", (req, res) => {
  res.send("API is running ✅");
});

/* =======================
   ERROR HANDLER (NEW 🔥)
======================= */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong on server",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

/* =======================
   START SERVER
======================= */

async function startServer() {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();





