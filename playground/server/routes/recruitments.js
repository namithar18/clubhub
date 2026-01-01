// server/routes/recruitments.js
import express from "express";
import Recruitment from "../models/Recruitment.js";

const router = express.Router();

// ✅ GET all recruitments for a club
router.get("/:clubName", async (req, res) => {
  try {
    const { clubName } = req.params;
    const recruitments = await Recruitment.find({ clubName });
    res.status(200).json(recruitments);
  } catch (err) {
    console.error("❌ Error fetching recruitments:", err);
    res.status(500).json({ error: "Failed to fetch recruitments" });
  }
});

// ✅ POST new recruitment
router.post("/:clubName", async (req, res) => {
  try {
    const { clubName } = req.params;
    const newRecruitment = new Recruitment({ ...req.body, clubName });
    await newRecruitment.save();

    const allRecruitments = await Recruitment.find({ clubName });
    res.status(201).json(allRecruitments);
  } catch (err) {
    console.error("❌ Error creating recruitment:", err);
    res.status(500).json({ error: "Failed to create recruitment" });
  }
});

// ✅ PUT (update recruitment)
router.put("/:id/:clubName", async (req, res) => {
  try {
    const { id, clubName } = req.params;
    const updated = await Recruitment.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated) return res.status(404).json({ error: "Recruitment not found" });

    const allRecruitments = await Recruitment.find({ clubName });
    res.status(200).json(allRecruitments);
  } catch (err) {
    console.error("❌ Error updating recruitment:", err);
    res.status(500).json({ error: "Failed to update recruitment" });
  }
});

// ✅ DELETE recruitment
router.delete("/:id/:clubName", async (req, res) => {
  try {
    const { id, clubName } = req.params;
    await Recruitment.findByIdAndDelete(id);

    const allRecruitments = await Recruitment.find({ clubName });
    res.status(200).json(allRecruitments);
  } catch (err) {
    console.error("❌ Error deleting recruitment:", err);
    res.status(500).json({ error: "Failed to delete recruitment" });
  }
});

export default router;
