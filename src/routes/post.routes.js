const express = require("express");

const postRoutes = express.Router();

postRoutes.use((req, res, next) => {
  const method = req.method;
  const url = req.originalUrl;
  const now = new Date().toISOString();
  console.log(`${now} => ${method} => ${url}`);
  next();
});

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
