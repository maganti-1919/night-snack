import express from "express";
import { placeOrder, getAllOrders } from "../controller/OrderController.js";

const router = express.Router();

router.post("/order", placeOrder);
router.get("/order", getAllOrders);

export default router;
