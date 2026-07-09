import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const optionalProtectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return next(); // Just continue without req.user
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return next();
    }

    const user = await User.findById(decoded.userID).select("-password");
    if (user) {
      req.user = user;
    }
    next();
  } catch (error) {
    console.log("Error in optionalProtectRoute middleware:", error.message);
    next();
  }
};
