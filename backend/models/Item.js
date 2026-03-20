// Nessart simple comments: clean file header
const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  title: String,
  type: { type: String, enum: ['movie', 'song', 'food'] },

  tags: [String],

  conditionTags: [String],


  mealTime: { type: String, enum: ['morning', 'afternoon', 'evening', 'night'] },

  rating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  ratingDetails: [
    {
      userId: String,
      rating: Number
    }
  ],

  description: String,
  metadata: Object,
  recipe: String,
  country: { type: String },
  orderLink: String,
  image: String
});

module.exports = mongoose.model('Item', ItemSchema);
