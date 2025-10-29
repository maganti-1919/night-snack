
import mongoose from "mongoose";

export const dbConnection = () => {
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "NightCollegeSnacks",
    })
    .then(() => {
      console.log("✅ Connected to MongoDB successfully!");
    })
    .catch((err) => {
      console.log(`❌ Database connection error: ${err}`);
    });
};
