import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { genearteToken } from "../utils/generateToken.js";

export const signUp = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ message: "All field are required" });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exist" });
    }
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    if (newUser) {
      await newUser.save();
      genearteToken(newUser._id, res);

      return res.status(201).json({
        message: "Signup Successful",
        user: {
          ...newUser._doc,
          password: null,
        }
      });
    } else {
      return res.status(400).json({ message: "Something went Wrong" });
    }
  } catch (Error) {
    console.log(Error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid Credentails" });
    }

    genearteToken(user._id, res);
    res.status(200).json({
      message: "Login Successful",
      user: {
        ...user._doc,
        password: null,
      },
    });
  } catch (error) {
    res.status(400).json({ message: "Internal Server Error" });
    console.log(error.message);
  }
};

export const logout = async (req, res) => {
  try {
    const isProduction = process.env.NODE_ENV === "production";
    res.cookie("token", "", {
      maxAge: 0,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      httpOnly: true,
      expires: new Date(0),
    });
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.log("Internal Server Error", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const checkAuth = (req, res) => {
  try {
    res.status(200).json({
      message: "Authenticated",
      user: req.user
    });
  } catch (error) {
    console.log("Error in checkAuth controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
