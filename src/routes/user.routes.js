const express = require("express");
const { asyncHandler } = require("../utils/asyncHandler");

const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/user.controller");
  
const userRoutes = express.Router();

//! GET REQUESTS
userRoutes.get("/", asyncHandler(getAllUsers));
userRoutes.get("/:id", asyncHandler(getUserById));
//! POST REQUESTS
userRoutes.post("/", asyncHandler(createUser));
//! PUT REQUESTS
userRoutes.put("/:id", asyncHandler(updateUser));
//! DELETE REQUESTS
userRoutes.delete("/:id", asyncHandler(deleteUser));

module.exports = userRoutes;
