import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import chatbotRoutes from "./routes/chatbot.route.js";
import cors from "cors";

const app = express();
dotenv.config();

const port = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(express.json());
app.use(cors());

// Database connection code
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("error connecting to MongoDB", error);
  });

// Defining routes
app.use("/bot/v1/", chatbotRoutes);

app.listen(port, () => {
  console.log(`Server is running in port ${port}`);
});
