// server/routes/clubRoutes.js
import express from "express";
import jwt from "jsonwebtoken";
import Club from "../models/Club.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

// ===========================
// ✅ Club Login Route
// ===========================
router.post("/login", async (req, res) => {
  try {
    const { name, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({ message: "Name and password are required" });
    }

    const club = await Club.findOne({ name });
    if (!club) {
      return res.status(400).json({ message: "Club not found" });
    }

    // ✅ Simple password rule: clubname_pes
    const expectedPassword = `${club.name.toLowerCase()}_pes`;
    if (password !== expectedPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { name: club.name },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login successful",
      token,
      club: {
        name: club.name,
        emoji: club.emoji,
        description: club.description,
        tagline: club.tagline,
        category: club.category,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
});

// ===========================
// ✅ Get all clubs (for students/public)
// ===========================
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const clubs = await Club.find(filter);
    res.json(clubs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch clubs" });
  }
});

// ===========================
// ✅ Get a specific club by name
// ===========================
router.get("/:name", async (req, res) => {
  try {
    const club = await Club.findOne({ name: req.params.name });
    if (!club) return res.status(404).json({ message: "Club not found" });
    res.json(club);
  } catch (err) {
    res.status(500).json({ message: "Error fetching club" });
  }
});

// ===========================
// ✅ Update club details (requires auth)
// ===========================
router.put("/:name", requireAuth, async (req, res) => {
  try {
    if (req.user.name !== req.params.name) {
      return res.status(403).json({ message: "Forbidden: can only update your own club" });
    }

    const updates = req.body;
    const updatedClub = await Club.findOneAndUpdate(
      { name: req.params.name },
      updates,
      { new: true }
    );

    res.json(updatedClub);
  } catch (err) {
    console.error("Update club error:", err);
    res.status(500).json({ message: "Failed to update club" });
  }
});

export default router;
