import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    default: 5
  },
  comment: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const roomSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  description: String,

  price: {
    type: Number,
    required: true
  },

  city: {
    type: String,
    required: true
  },

  rating: {
    type: Number,
    default: 4.5
  },

  maxGuests: {
    type: Number,
    default: 2
  },

  images: [String],

  amenities: [String],

  // 🔥 FIX: ADD THIS (IMPORTANT)
  reviews: [reviewSchema]

}, { timestamps: true });

export default mongoose.model("Room", roomSchema);