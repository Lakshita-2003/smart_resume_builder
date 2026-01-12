const express = require("express");
const Resume = require("../models/Resume");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

function generateSuggestions(data) {
  let suggestions = [];

  if (data.skills.length < 5)
    suggestions.push("Add at least 5 skills");

  if (!data.projects)
    suggestions.push("Add projects section");

  if (!data.experience)
    suggestions.push("Add experience or internship");

  return suggestions;
}

router.post("/", auth, async (req, res) => {
  const suggestions = generateSuggestions(req.body);

  const resume = await Resume.create({
    ...req.body,
    userId: req.user.id,
    suggestions
  });

  res.json(resume);
});

router.get("/", auth, async (req, res) => {
  const resumes = await Resume.find({ userId: req.user.id });
  res.json(resumes);
});

module.exports = router;
