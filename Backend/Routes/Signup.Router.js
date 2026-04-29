import express from "express";

const Router = express.Router();

import { signup } from "../Controllers/Signup.Controller.js";

Router.post("/", signup);

export default Router;
