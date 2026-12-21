const express = require("express");

const postRoutes = express.Router();

postRoutes.get("/", (req, res) => {
  return res.status(200).json({
    message: "This is POST route",
  });
});

postRoutes.get("/:id", (req, res) => {
  return res.status(200).json({
    message: `This is single POST route => ${req.params?.id}`,
  });
});

module.exports = postRoutes;
