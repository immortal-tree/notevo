const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");

const notes = []; // in-memory for now

router.get("/", (req, res) => {
  res.json(notes);
});

router.post("/", (req, res) => {
  const { title, body } = req.body;
  const note = { id: notes.length + 1, title, body, createdAt: new Date() };
  notes.push(note);
  res.status(201).json(note);
});

router.delete("/:id", (req, res) => {
  const idx = notes.findIndex((n) => n.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Note not found" });
  notes.splice(idx, 1);
  res.json({ message: "Deleted" });
});

module.exports = router;