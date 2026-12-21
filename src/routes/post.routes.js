const express = require("express");

const postRouter = express.Router();

postRouter.get("/", (req, res) => {
  return res.status(200).json({
    message: "This is POST route",
  });
});

postRouter.get("/:id", (req, res) => {
  return res.status(200).json({
    message: `This is single POST route => ${req.params?.id}`,
  });
});

module.exports = postRouter;
