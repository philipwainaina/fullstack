const express = require("express");
const Note = require("../models/Notes");
const router = express.Router();

// CREATE POST /api/notes
router.post("/", async (req, res) => {
    const { title, content, userId } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });
    const note = await Note.create({ title, content, userId });
    res.status(201).json(note);
});

// READ GET /api/notes
router.get("/", async (req, res) => {
    const { userId } = req.query; // use query for filtering
    const filter = userId ? { userId } : {};
    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.json(notes);
});

// UPDATE PUT /api/notes/:id
router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    const updated = await Note.findByIdAndUpdate(
        id,
        { $set: { title, content } },
        { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Note not found" });
    res.json(updated);
});

// DELETE DELETE /api/notes/:id
router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    const result = await Note.deleteOne({ _id: id });
    if (result.deletedCount === 0) return res.status(404).json({ message: "Nothing to delete" });
    res.json({ ok: true });
});

module.exports = router;