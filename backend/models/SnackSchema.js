import mongoose from "mongoose";

const snackSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    enum: ["Beverage", "Snack", "Meal"],
    required: true,
  },
  available: {
    type: Boolean,
    default: true,
  },
  image: {
    type: String,
  },
});

export default mongoose.model("Snack", snackSchema);
