import Order from "../models/OrderSchema.js";
import ErrorHandler from "../error/error.js";

export const placeOrder = async (req, res, next) => {
  const { studentName, items, totalPrice } = req.body;

  if (!studentName || !items || items.length === 0 || !totalPrice) {
    return next(new ErrorHandler("All order fields are required", 400));
  }

  try {
    const order = await Order.create({ studentName, items, totalPrice });
    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate("items.snack");
    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    next(error);
  }
};
