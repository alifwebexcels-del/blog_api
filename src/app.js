const express = require("express");
const app = express();

const userRouter = require("./routes/user.routes");
const postRouter = require("./routes/post.routes");

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Hello! from express server.",
  });
});

app.use("/posts", postRouter);
app.use("/users", userRouter);

module.exports = { app };
