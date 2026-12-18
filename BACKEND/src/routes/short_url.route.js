import express from "express";
import {
  createShortUrl,
  deleteUserUrl,
  getUserUrls,
  updateUserUrl,
} from "../controller/short_url.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/", protectRoute, createShortUrl);
router.get("/user", protectRoute, getUserUrls);
router.patch("/:id", protectRoute, updateUserUrl);
router.delete("/:id", protectRoute, deleteUserUrl);

export default router;
