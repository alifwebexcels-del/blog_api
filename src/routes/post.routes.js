const express = require("express");

const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/post.controller");
const { asyncHandler } = require("../utils/asyncHandler");

const postRoutes = express.Router();

//! GET REQUESTS
postRoutes.get("/", asyncHandler(getAllPosts));
postRoutes.get("/:id", asyncHandler(getPostById));
//! POST REQUESTS
postRoutes.post("/", asyncHandler(createPost));
//! PUT REQUESTS
postRoutes.put("/:id", asyncHandler(updatePost));
//! DELETE REQUESTS
postRoutes.delete("/:id", asyncHandler(deletePost));

module.exports = postRoutes;
