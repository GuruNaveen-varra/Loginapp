import session from "express-session";
import crypto from "crypto";

const sessionMiddleware = session({
  name: "sessionId",
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  // 🔥 Custom session ID generator
  genid: () => {
    return crypto.randomBytes(32).toString("hex");
  },

  cookie: {
    httpOnly: true,
    secure: false, // true in production
    maxAge: 1000 * 60 * 60,
  },
});

export default sessionMiddleware;
