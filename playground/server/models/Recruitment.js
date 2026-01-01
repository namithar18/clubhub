import mongoose from "mongoose";

const recruitmentSchema = new mongoose.Schema({
  clubName: { type: String, required: true },
  domain: { type: String, required: true },
  mode: { type: String },
  venue: { type: String },
  time: { type: String },
  url: { type: String, required: true },
  lastDate: { type: String },
  description: { type: String, required: true },
});

const Recruitment = mongoose.model("Recruitment", recruitmentSchema);
export default Recruitment;
