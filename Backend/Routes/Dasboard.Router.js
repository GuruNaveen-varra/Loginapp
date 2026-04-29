import express from "express";
import { dashboard } from "../Controllers/Dasboard.Controller.js";

const router = express.Router();

router.get("/", dashboard);

export default router;
