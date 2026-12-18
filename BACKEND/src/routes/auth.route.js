import express from "express";
import { login, logout, signUp, checkAuth } from "../controller/auth.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/signup", signUp);
router.post("/login",login);
router.post("/logout", protectRoute,logout);
router.get("/check", protectRoute, checkAuth);

export default router;
