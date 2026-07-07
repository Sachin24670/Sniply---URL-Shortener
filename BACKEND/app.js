import express from "express";
import { nanoid } from "nanoid";
import connectDB from "./src/config/mongo.config.js";
import dotenv from "dotenv";

const app = express();

dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/api/create", (req, res) => {
  const { url } = req.body;
  console.log(url);
  res.send(nanoid(7));
});

app.listen(5000, () => {
  console.log("Running on port 5000");
  connectDB();
});
