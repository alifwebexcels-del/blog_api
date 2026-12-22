const express = require("express");

const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/user.controller");
  
const userRoutes = express.Router();

//! GET REQUESTS
userRoutes.get("/", getAllUsers);
userRoutes.get("/:id", getUserById);
//! POST REQUESTS
userRoutes.post("/", createUser);
//! PUT REQUESTS
userRoutes.put("/:id", updateUser);
//! DELETE REQUESTS
userRoutes.delete("/:id", deleteUser);

module.exports = userRoutes;
