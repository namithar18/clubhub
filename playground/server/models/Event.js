import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  clubName: String,
  name: String,
  description: String,
  date: String,
  venue: String,
  eligibility: String,
  url: String,
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);
