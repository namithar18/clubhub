// server/routes/projectRoutes.js
import express from "express";
import Project from "../models/Project.js";
import Club from "../models/Club.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/:clubName", requireAuth, async (req, res) => {
  if (req.user.name !== req.params.clubName)
    return res.status(403).json({ message: "Forbidden" });

  const club = await Club.findOne({ name: req.params.clubName });
  if (!club) return res.status(404).json({ message: "Club not found" });

  const project = new Project({
    ...req.body,
    club: club._id,          // ✅ use ObjectId
  });

  await project.save();
  res.json(project);
});

router.get("/:clubName", async (req, res) => {
  const club = await Club.findOne({ name: req.params.clubName });
  if (!club) return res.status(404).json({ message: "Club not found" });

  const projects = await Project.find({ club: club._id }).sort({ createdAt: -1 });
  res.json(projects);
});

export default router;
