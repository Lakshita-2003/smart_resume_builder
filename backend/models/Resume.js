const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  name: String,
  education: String,
  skills: [String],
  experience: String,
  projects: String,
  suggestions: [String]
});

module.exports = mongoose.model("Resume", ResumeSchema);
