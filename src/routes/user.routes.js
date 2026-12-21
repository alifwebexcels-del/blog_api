const express = require("express");

const userRoutes = express.Router();

userRoutes.get("/", (req, res) => {
  return res.status(200).json({
    message: "This is USER route",
  });
});

userRoutes.get("/:id", (req, res) => {
  return res.status(200).json({
    message: `This is single POST route => ${req.params?.id}`,
  });
});

module.exports = userRoutes;
