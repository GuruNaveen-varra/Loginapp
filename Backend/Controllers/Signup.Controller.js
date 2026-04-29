import userModel from "../Models/mongoDb.Models.js";
import bcrypt from "bcrypt";

export const signup = async (req, res) => {
  try {
    let { username, firstName, lastName, emailId, password, phoneNumber } =
      req.body;

    // ✅ Required check
    if (
      !username ||
      !firstName ||
      !lastName ||
      !emailId ||
      !password ||
      !phoneNumber
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Normalize
    username = username.trim();
    emailId = emailId.trim().toLowerCase();
    password = password.trim();

    // ✅ Check existing user
    const existingUser = await userModel.findOne({
      $or: [{ emailId }, { username }],
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Username or email already exists",
      });
    }

    // ✅ Username validation (fixed)
    const usernameRegex = /^[a-zA-Z0-9]{4,20}$/;
    if (!usernameRegex.test(username)) {
      return res.status(400).json({
        message: "Username must be 4–20 characters, letters and numbers only",
      });
    }

    // ✅ Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailId)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // ✅ Password validation
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters",
      });
    }

    // ✅ Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      return res.status(400).json({
        message: "Phone number must be 10 digits",
      });
    }

    // 🔐 Hash password
    const hashPassword = await bcrypt.hash(password, 12);

    // ✅ Insert user (safe fields only)
    const newUser = await userModel.create({
      username,
      firstName,
      lastName,
      emailId,
      password: hashPassword,
      phoneNumber,
    });

    return res.status(201).json({
      message: "User registered successfully",
      id: newUser._id, // ✅ fixed
    });
  } catch (error) {
    console.error("Signup Error:", error);

    // ✅ handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
