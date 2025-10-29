import Snack from "../models/SnackSchema.js";
import ErrorHandler from "../error/error.js";

export const getAllSnacks = async (req, res, next) => {
  try {
    const snacks = await Snack.find();
    res.status(200).json({
      success: true,
      snacks,
    });
  } catch (error) {
    next(error);
  }
};

export const addSnack = async (req, res, next) => {
  const { name, price, category, available, image } = req.body;

  if (!name || !price) {
    return next(new ErrorHandler("Please provide snack name and price", 400));
  }

  try {
    const snack = await Snack.create({ name, price, category, available, image });
    res.status(201).json({
      success: true,
      message: "Snack added successfully!",
      snack,
    });
  } catch (error) {
    next(error);
  }
};
