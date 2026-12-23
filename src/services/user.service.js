const path = require("node:path");
const { readFile, writeFile } = require("../utils/storage");
const { getNextId } = require("../utils/helpers");

const DATA_FILE_PATH = path.join(__dirname, "../data/users.json");

async function getAllUsers() {
  const allUsers = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allUsers)) {
    throw new TypeError("User must be an array");
  }

  return allUsers;
}

async function createUser(userData) {
  const allUsers = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allUsers)) {
    throw new TypeError("User must be an array");
  }

  const newUserId = getNextId(allUsers);
  const now = new Date().toISOString();

  const newUser = {
    id: newUserId,
    name: userData?.userName,
    email: userData?.userEmail,
    password: userData?.password,
    createdAt: now,
    updatedAt: null,
  };

  const updatedUsers = [...allUsers, newUser];

  await writeFile(DATA_FILE_PATH, updatedUsers);

  return newUser;
}

async function deleteUserById(id) {
  const allUsers = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allUsers)) {
    throw new TypeError("User must be an array");
  }

  const userIndex = allUsers.findIndex((user) => user?.id === id);

  if (userIndex === -1) {
    throw new Error(`No user found against Id => ${id}`);
  }

  const updatedUsers = allUsers.filter((user) => user?.id !== id);

  await writeFile(DATA_FILE_PATH, updatedUsers);
}

module.exports = { getAllUsers, createUser, deleteUserById };
