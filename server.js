import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Client Management System API running...");
});

// Server Listening
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

import mongoose from "mongoose";

const TestSchema = new mongoose.Schema({ name: String });
const TestModel = mongoose.model("Test", TestSchema);

app.get("/test-db", async (req, res) => {
  const doc = new TestModel({ name: "Atlas Connected" });
  await doc.save();
  const allDocs = await TestModel.find();
  res.json(allDocs);
});
