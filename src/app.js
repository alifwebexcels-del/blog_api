require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");


const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // max requests per IP per window
  standardHeaders: "draft-8", // use modern RateLimit headers
  legacyHeaders: false, // disable X-RateLimit-* headers
  ipv6Subnet: 56, // adjust IPv6 grouping if needed
});


const app = express();

app.use(express.json());
app.use(helmet());
app.use(
  cors({
    origin: process.env.API_CLIENT,
  }),
);

app.use(apiLimiter);

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Hello! from express server.",
  });
});

app.use("/posts", postRoutes);
app.use("/users", userRoutes);

module.exports = app;
