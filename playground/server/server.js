import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// ✅ Import route files
import projectRoutes from "./routes/projectRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import recruitmentRoutes from "./routes/recruitments.js"; // fixed plural to match file
import clubRoutes from "./routes/clubRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();

// ===========================
// ✅ Middleware
// ===========================
app.use(cors());
app.use(express.json());

// ===========================
// ✅ MongoDB Connection
// ===========================
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/clubDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// ===========================
// ✅ API Routes
// ===========================
app.use("/api/projects", projectRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/recruitments", recruitmentRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/auth", authRoutes);

// ===========================
// ✅ Health Check
// ===========================
app.get("/", (req, res) => {
  res.send("🌐 ClubHub backend is running successfully!");
});

// ===========================
// ✅ Start Server
// ===========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
