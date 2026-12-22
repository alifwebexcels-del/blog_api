async function getAllPosts(req, res) {
  return res
    .status(200)
    .json({ message: "This is posts controller function." });
}

async function getPostById(req, res) {
  return res
    .status(200)
    .json({ message: "This is posts/id controller function." });
}

async function createPost(req, res) {
  return res
    .status(200)
    .json({ message: "This is create posts controller function." });
}

async function updatePost(req, res) {
  return res
    .status(200)
    .json({ message: "This is update posts controller function." });
}

async function deletePost(req, res) {
  return res
    .status(200)
    .json({ message: "This is delete posts controller function." });
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
