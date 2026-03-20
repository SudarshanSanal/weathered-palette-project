// Nessart simple comments: clean file header
const express = require("express");
const router = express.Router();
const Item = require("../models/Item");
const auth = require("../middleware/authMiddleware");

function normalizeTags(tags) {
  if (!tags) return [];

  return tags
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .map((tag) => {
      if (tag.includes("clear") || tag.includes("sun")) return "sunny";
      if (tag.includes("rain") || tag.includes("drizzle")) return "rainy";
      if (
        tag.includes("cloud") ||
        tag.includes("fog") ||
        tag.includes("mist") ||
        tag.includes("haze") ||
        tag.includes("smoke")
      )
        return "cloudy";
      if (tag.includes("snow")) return "cold";
      if (tag.includes("storm") || tag.includes("thunder")) return "stormy";
      if (tag.includes("dry")) return "hot";
      return tag;
    })
    .filter(Boolean);
}

router.post("/add", auth, async (req, res) => {
  try {
    if (!req.user.isAdmin)
      return res.status(403).json({ success: false, message: "Access denied (Admin only)" });

    const {
      type,
      title,
      weatherTags,
      image,
      link,
      description,
      mealTime,
      rating,
      ratingCount,
      country
    } = req.body;

    if (!type || !title)
      return res.status(400).json({
        success: false,
        message: "Type and title are required",
      });

    const conditionTags = normalizeTags(weatherTags);

    const data = {
      type,
      title,
      description: description || "",
      conditionTags,
      image: image || "",
      country: country || "IN",
      rating: Number(rating) || 0,
      ratingCount: Number(ratingCount) || 0,
    };

    if (type === "food") {
      data.orderLink = link || "";
      data.mealTime = mealTime; // ⭐ FIXED: correct schema field
    } else if (type === "movie") {
      data.metadata = { trailer: link || "" };
    } else if (type === "song") {
      data.metadata = { spotify: link || "" };
    }

    const newItem = new Item(data);
    await newItem.save();

    return res.json({ success: true, message: "Item added!", item: newItem });
  } catch (err) {
    console.error("ADMIN ADD ERROR:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

router.put("/update/:id", auth, async (req, res) => {
  try {
    if (!req.user.isAdmin)
      return res.status(403).json({ success: false, message: "Admin only" });

    const {
      type,
      title,
      weatherTags,
      image,
      link,
      description,
      mealTime,
      rating,
      ratingCount,
      country
    } = req.body;

    const conditionTags = normalizeTags(weatherTags);

    const updateData = {
      type,
      title,
      description,
      conditionTags,
      image,
      country,
      rating,
      ratingCount,
    };

    if (type === "food") {
      updateData.orderLink = link;
      updateData.mealTime = mealTime;
    } else if (type === "movie") {
      updateData.metadata = { trailer: link };
    } else if (type === "song") {
      updateData.metadata = { spotify: link };
    }

    const item = await Item.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    return res.json({ success: true, message: "Item updated!", item });
  } catch (err) {
    console.error("ADMIN UPDATE ERROR:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});
router.delete("/delete/:id", auth, async (req, res) => {
  try {
    if (!req.user.isAdmin)
      return res.status(403).json({
        success: false,
        message: "Admin only",
      });

    const deleted = await Item.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    return res.json({
      success: true,
      message: "Item deleted successfully",
    });
  } catch (err) {
    console.error("ADMIN DELETE ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


router.get("/all", auth, async (req, res) => {
  try {
    if (!req.user.isAdmin)
      return res.status(403).json({ success: false, message: "Admin only" });

    const items = await Item.find().sort({ createdAt: -1 });

    return res.json({ success: true, items });
  } catch (err) {
    console.error("ADMIN GET ALL ERROR:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
