import express from "express";
import connectDB from "./src/config/mongo.config.js";
import dotenv from "dotenv";
import shortURL from "./src/routes/short_url.route.js";
import { redirectFromShortUrl } from "./src/controller/short_url.controller.js";
import errorHandler from "./src/utils/errorHandler.js";
import Auth from "./src/routes/auth.route.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import "./src/config/redis.config.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.ORIGIN_URL,
    credentials: true,
  }),
);

app.use("/api/create", shortURL);
app.use("/auth", Auth);

app.get("/:id", redirectFromShortUrl);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
  connectDB();
});
