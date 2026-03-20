// Nessart simple comments: clean file header
const express = require("express");
const router = express.Router();
const Like = require("../models/Like");
const Item = require("../models/Item");

router.post("/like", async (req, res) => {
  try {
    const { userId, itemId, type } = req.body;

    const like = await Like.findOne({ userId, itemId });

    if (like) {
      return res.json({ success: true, message: "Already liked" });
    }

    await Like.create({ userId, itemId, type });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post("/unlike", async (req, res) => {
  try {
    const { userId, itemId } = req.body;

    await Like.deleteOne({ userId, itemId });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get("/user-likes/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    let likes = await Like.find({ userId })
      .populate("itemId") // joins the item details
      .lean();

    likes = likes.filter((l) => l.itemId && l.itemId._id);

    res.json({ success: true, likes });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
