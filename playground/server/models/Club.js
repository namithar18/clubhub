// server/models/Club.js
import mongoose from "mongoose";

const clubSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  emoji: { type: String, default: "🏷️" },
  description: { type: String, default: "" },
  about: { type: String, default: "" },
  tagline: { type: String, default: "" },
  foundedYear: { type: String, default: "" },
  domains: { type: [String], default: [] },
  members: { type: Number, default: 0 },
  passwordHash: { type: String }, // hashed password for club admin
  category: { type: String, default: "Technical" } // e.g. Technical / Sports / Cultural
}, { timestamps: true });

export default mongoose.model("Club", clubSchema);
