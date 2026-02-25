const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /api/tasks (protected)
router.post("/", auth, async (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "title required" });

    const task = await Task.create({ userId: req.user.id, title });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// GET /api/tasks?page=1&limit=10 (protected)
router.get("/", auth, async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit || "10", 10), 1), 50);
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Task.find({ userId: req.user.id }).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Task.countDocuments({ userId: req.user.id }),
    ]);

    res.json({ page, limit, total, items });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/tasks/:id (protected)
router.patch("/:id", auth, async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $set: req.body },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tasks/:id (protected)
router.delete("/:id", auth, async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;