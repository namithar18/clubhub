// server/routes/authRoutes.js
import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import Club from "../models/Club.js";

dotenv.config();
const router = express.Router();

// ✅ Club login (no hashing)
router.post("/login", async (req, res) => {
  const { name, password } = req.body;
  console.log("🟢 Login attempt:", { name });

  if (!name || !password)
    return res.status(400).json({ message: "Missing credentials" });

  const club = await Club.findOne({ name });
  if (!club)
    return res.status(401).json({ message: "Invalid credentials" });

  // ✅ simple password check
  const expectedPassword = `${club.name.toLowerCase()}_pes`;
  if (password !== expectedPassword) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { clubId: club._id, name: club.name },
    process.env.JWT_SECRET || "default_secret",
    { expiresIn: "12h" }
  );

  res.json({
    message: "Logged in",
    token,
    club: { name: club.name, emoji: club.emoji },
  });
});

export default router;
