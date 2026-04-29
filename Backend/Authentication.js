import express from "express";
import "dotenv/config";
import cors from "cors";

import loginRouter from "./Routes/Login.Router.js";
import signupRouter from "./Routes/Signup.Router.js";
import dashboardRouter from "./Routes/Dasboard.Router.js";
import passwordUpdateRouter from "./Routes/PasswordUpdate.Router.js";

import JwtMiddleware from "./Middlewares/JWT.Middleware.js";
import authRoles from "./Middlewares/Role.middleware.js";

import connectDB from "./db/MongoDb.Connect.js";

const app = express();
const port = process.env.PORT || 8000;

// middleware
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// routes
app.use("/login", loginRouter);
app.use("/signup", signupRouter);

app.use(
  "/dashboard",
  JwtMiddleware,
  authRoles("user", "admin"),
  dashboardRouter,
);

app.use("/passwordupdate", JwtMiddleware, passwordUpdateRouter);

app.get("/admin", JwtMiddleware, authRoles("admin"), (req, res) => {
  res.json({ message: "Admin access granted" });
});

app.get("/", (req, res) => {
  res.send("API running...");
});

// start server
const start = async () => {
  await connectDB();
  app.listen(port, () => console.log(`app running on port :${port}`));
};

start();
