import express from "express";
import { login } from "../Controllers/Login.Controller.js";

const router = express.Router();

router.post("/", login);

export default router;
