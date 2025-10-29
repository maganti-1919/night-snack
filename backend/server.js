import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { dbConnection } from "./database/dbConnection.js";
import { errorMiddleware } from "./error/error.js";
import snackRoute from "./routes/SnackRoute.js";
import orderRoute from "./routes/OrderRoute.js";

// 👇 Load environment variables from config.env
dotenv.config({ path: "./config.env" });

const app = express();

app.use(express.json());
app.use(cors());

// Connect to MongoDB
dbConnection();

// Routes
app.use("/api", snackRoute);
app.use("/api", orderRoute);

// Error handling
app.use(errorMiddleware);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
