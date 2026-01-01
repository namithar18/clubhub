import express from "express";
import Event from "../models/Event.js";
import Club from "../models/Club.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

// POST: add new event for a club
router.post("/:clubName", requireAuth, async (req, res) => {
  try {
    const { clubName } = req.params;

    if (req.user.name !== clubName)
      return res.status(403).json({ message: "Forbidden" });

    const club = await Club.findOne({ name: clubName });
    if (!club) return res.status(404).json({ message: "Club not found" });

    // ✅ Only store clubName (no club._id)
    const event = new Event({ ...req.body, clubName });
    const savedEvent = await event.save();

    console.log("✅ Saved event:", savedEvent);
    res.status(201).json(savedEvent);
  } catch (err) {
    console.error("❌ Error saving event:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Fetch events by clubName (matches your schema)
router.get("/:clubName", async (req, res) => {
  try {
    const events = await Event.find({ clubName: req.params.clubName }).sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// DELETE /api/events/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Event not found" });
    res.json({ message: "🗑️ Event deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting event:", err);
    res.status(500).json({ error: "Failed to delete event" });
  }
});

export default router;
