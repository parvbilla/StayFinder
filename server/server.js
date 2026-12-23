import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import chatRoute from "./routes/chatRoute.js";
import supportRoute from "./routes/supportRoute.js";

dotenv.config();
connectDB();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
// ✅ API Routes
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

// ✅ AI Chat route (global)
app.use("/api/chat", chatRoute);

// ✅ Support query route (MongoDB FAQ)
app.use("/api/support", supportRoute);

// ✅ Health Check (VERY IMPORTANT PRO FEATURE)
app.get("/api/health", (req, res) => {
  res.json({ status: "OK 🚀" });
});

// ✅ Global Error Handler (PRO)
app.use((err, req, res, next) => {
  console.error("❌ ERROR:", err.message);
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});