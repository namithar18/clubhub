// server/models/Project.js
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  club: { type: mongoose.Schema.Types.ObjectId, ref: "Club", required: true }, // <– renamed
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ["Ongoing", "Completed"], default: "Ongoing" },
  link: String,
  techStack: String,
  year: String,
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
