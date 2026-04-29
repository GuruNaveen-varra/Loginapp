import userModel from "../Models/mongoDb.Models.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const login = async (req, res) => {
  try {
    let { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        message: "Email/Username and password required",
      });
    }

    // ✅ Normalize
    identifier = identifier.trim().toLowerCase();
    password = password.trim();

    // 🔍 Find user (include password)
    const user = await userModel
      .findOne({
        $or: [{ emailId: identifier }, { username: identifier }],
      })
      .select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 🔐 Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 🎟️ Generate JWT
    const token = jwt.sign(
      {
        userid: user._id,
        username: user.username,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      },
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("LoginError:", error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
