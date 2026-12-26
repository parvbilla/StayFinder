import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true
    },

    checkIn: {
      type: String,
      required: true
    },

    checkOut: {
      type: String,
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    /* ================= PAYMENT INFO ================= */

    paymentMethod: {
      type: String,
      enum: ["online", "offline"],
      required: true
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "pending"],
      default: "pending"
    },

    paymentId: {
      type: String,   // Razorpay ID (only if online)
      default: null
    },

    /* ================= BOOKING STATUS ================= */

    status: {
      type: String,
      enum: ["Confirmed", "Cancelled"],
      default: "Confirmed"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
