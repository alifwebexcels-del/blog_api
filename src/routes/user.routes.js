const express = require("express");

const userRouter = express.Router();

userRouter.get("/", (req, res) => {
  return res.status(200).json({
    message: "This is USER route",
  });
});

userRouter.get("/:id", (req, res) => {
  return res.status(200).json({
    message: `This is single POST route => ${req.params?.id}`,
  });
});

module.exports = userRouter;
