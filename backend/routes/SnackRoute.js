import express from "express";
import { getAllSnacks, addSnack } from "../controller/SnackController.js";

const router = express.Router();

router.get("/snacks", getAllSnacks);
router.post("/snacks", addSnack);

export default router;
