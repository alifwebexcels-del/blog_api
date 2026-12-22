async function getAllUsers(req, res) {
  return res
    .status(200)
    .json({ message: "This is users controller function." });
}
async function getUserById(req, res) {
  return res
    .status(200)
    .json({ message: "This is users/id controller function." });
}
async function createUser(req, res) {
  return res
    .status(200)
    .json({ message: "This is create users controller function." });
}
async function updateUser(req, res) {
  return res
    .status(200)
    .json({ message: "This is update users controller function." });
}
async function deleteUser(req, res) {
  return res
    .status(200)
    .json({ message: "This is delete users controller function." });
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
