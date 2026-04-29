import express from "express";
import { resetPassword } from "../Controllers/PasswordUpdate.Controller.js";

const router = express.Router();

router.post("/", resetPassword);

export default router;
