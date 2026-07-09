import express from "express";
import { createShortUrl, getUserUrls } from "../controller/short_url.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";
const router = express.Router();

router.post("/", protectRoute, createShortUrl);
router.get("/user", protectRoute, getUserUrls);

export default router;
