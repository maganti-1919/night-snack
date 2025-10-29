import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: [true, "Student name is required"],
    trim: true,
  },
  items: [
    {
      // 👇 important fix here
      snack: {
        type: String, // ✅ must be String, not ObjectId
        required: [true, "Snack name is required"],
        trim: true,
      },
      quantity: {
        type: Number,
        required: [true, "Quantity is required"],
        min: [1, "Quantity must be at least 1"],
      },
    },
  ],
  totalPrice: {
    type: Number,
    required: [true, "Total price is required"],
    min: [1, "Total price must be positive"],
  },
  orderTime: {
    type: Date,
    default: Date.now,
  },
});

const Order = mongoose.model("Order", orderSchema);
export default Order;
