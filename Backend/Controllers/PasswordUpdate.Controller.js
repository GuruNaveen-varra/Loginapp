import userModel from "../Models/mongoDb.Models.js";
import bcrypt from "bcrypt";

export const resetPassword = async (req, res) => {
  try {
    let { identifier, newPassword } = req.body;

    if (!identifier || !newPassword) {
      return res.status(400).json({
        message: "Identifier and new password required",
      });
    }

    identifier = identifier.trim().toLowerCase();
    newPassword = newPassword.trim();

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters",
      });
    }

    // 🔍 Find user
    const user = await userModel.findOne({
      $or: [{ emailId: identifier }, { username: identifier }],
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // 💾 Update password
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({
      message: "Password updated successfully",
    });
  } catch (error) {
    console.error("ResetError:", error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
