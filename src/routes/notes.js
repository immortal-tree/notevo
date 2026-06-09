const express = require("express");
const router = express.Router();

const notes = []; // in-memory for now

router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;
  const end = start + limit;

  const paginated = notes.slice(start, end);

  res.json({
    page,
    limit,
    total: notes.length,
    totalPages: Math.ceil(notes.length / limit),
    data: paginated,
  });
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