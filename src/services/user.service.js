const path = require("node:path");
const { readFile } = require("../utils/storage");

const DATA_FILE_PATH = path.join(__dirname, "../data/users.json");

async function getAllUsers() {
  const allUsers = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allUsers)) {
    throw new TypeError("User must be an array");
  }

  return allUsers;
}

module.exports = { getAllUsers };
