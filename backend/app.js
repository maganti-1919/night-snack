import express from "express";
import cors from "cors";
import { errorMiddleware } from "./error/error.js";
import snackRoute from "./routes/SnackRoute.js";
import orderRoute from "./routes/OrderRoute.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api", snackRoute);
app.use("/api", orderRoute);

// Error handler
app.use(errorMiddleware);

export default app;
