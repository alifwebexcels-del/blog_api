const {
  getAllPosts: getPosts,
  getPostById: getPost,
} = require("../services/post.service");

async function getAllPosts(req, res) {
  try {
    const data = await getPosts();

    if (!Array.isArray(data)) {
      throw new TypeError(`Data must be of type array`);
    }

    return res.status(200).json({
      success: true,
      data: data,
    });
  } catch (error) {
    console.log(error);
  }
}

async function getPostById(req, res) {
  try {
    const postId = Number(req.params?.id);

    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Id must be a positive integer",
      });
    }

    const requestedPost = await getPost(postId);

    if (!requestedPost) {
      return res.status(404).json({
        success: false,
        message: `No post found for id => ${postId}`,
      });
    }

    return res.status(200).json({
      success: true,
      message: requestedPost,
    });
  } catch (error) {
    console.log(error);
  }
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
