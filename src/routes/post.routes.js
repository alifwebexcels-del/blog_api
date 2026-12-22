const express = require("express");

const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/post.controller");

const postRoutes = express.Router();

//! GET REQUESTS
postRoutes.get("/", getAllPosts);
postRoutes.get("/:id", getPostById);
//! POST REQUESTS
postRoutes.post("/", createPost);
//! PUT REQUESTS
postRoutes.put("/:id", updatePost);
//! DELETE REQUESTS
postRoutes.delete("/:id", deletePost);

module.exports = postRoutes;
