import express from "express";
import { nanoid } from "nanoid";
import connectDB from "./src/config/mongo.config.js";
import dotenv from "dotenv";
import urlSchema from "./src/models/short_url.model.js";
import shortURL from "./src/routes/short_url.route.js";

const app = express();

dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/create", shortURL);

app.get("/:id", async (req, res) => {
  const { id } = req.params;
  const url = await urlSchema.findOne({ short_url: id });
  if (url) {
    res.redirect(url.full_url);
  } else {
    res.status(400).send("Invalid");
  }
});

app.listen(5000, () => {
  console.log("Running on port 5000");
  connectDB();
});
