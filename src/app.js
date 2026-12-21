const express = require("express");
const app = express();

const userRouter = require("./routes/user.routes");
const userRoutes = require("./routes/post.routes");

app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Hello! from express server.",
  });
});

app.use("/posts", postRoutes);
app.use("/users", userRoutes);

module.exports = { app };
