require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many requests. Please try again later.",
  statusCode: 429,
});

const app = express();

app.use(express.json());
app.use(helmet());
app.use(
  cors({
    origin: process.env.API_CLIENT ?? "http://localhost:5173",
  }),
);

app.use("/posts", apiLimiter);
app.use("/users", apiLimiter);

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Hello! from express server.",
  });
});

app.use("/posts", postRoutes);
app.use("/users", userRoutes);

module.exports = app;
