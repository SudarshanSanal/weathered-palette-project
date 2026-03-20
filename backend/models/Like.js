// Nessart simple comments: clean file header
const mongoose = require("mongoose");

const LikeSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  itemId: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
  type: { type: String, enum: ["Movie", "Song", "Meal"], required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Like", LikeSchema);
