import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({

  roomId:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Room"
  },

  user:String,

  rating:Number,

  comment:String

});

export default mongoose.model("Review", reviewSchema);