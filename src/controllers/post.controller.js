const {
  getAllPosts: getPosts,
  getPostById: getPost,
  editPostById,
  deletePostById,
  createPost: createNewPost,
} = require("../services/post.service");

const { asyncHandler } = require("../utils/asyncHandler");

async function createPost(req, res, next) {
  try {
    const { authorId, title, body } = req.body ?? {};
    const parsedAuthorId = Number(authorId);

    if (!Number.isSafeInteger(parsedAuthorId) || parsedAuthorId <= 0) {
      return res.status(400).json({
        success: false,
        message: "AuthorId must be an positive integer",
      });
    }

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof body !== "string" ||
      !body.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title and body must be non-empty strings",
      });
    }

    const postData = {
      authorId: parsedAuthorId,
      title: title.trim(),
      body: body.trim(),
    };

    const createdPost = await createNewPost(postData);

    return res.status(201).json({
      success: true,
      data: createdPost,
    });
  } catch (error) {
    next(error);
  }
}

// async function getAllPosts(req, res, next) {
// try {
//   const data = await getPosts();
//   return res.status(200).json({
//     success: true,
//     data: data,
//   });
// } catch (error) {
//   next(error);
// }

//   const data = asyncHandler(getPosts());
//   if (!data) {
//     return res.status(404).json({
//       success: false,
//       message: "No Data Found!.",
//     });
//   }
//   return res.status(200).json({
//     success: true,
//     data: data,
//   });
// }

async function getAllPosts(req, res, next) {
  const data = await getPosts();
  return res.status(200).json({
    success: true,
    data: data,
  });
}

async function getPostById(req, res, next) {
  const postId = Number(req.params?.id);

  if (!Number.isInteger(postId) || postId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Id must be a positive integer",
    });
  }

  const requestedPost = await getPost(postId);

  return res.status(200).json({
    success: true,
    data: requestedPost,
  });
}

async function updatePost(req, res, next) {
  const postId = Number(req.params?.id);

  if (!Number.isSafeInteger(postId) || postId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Id must be a positive integer",
    });
  }

  const { title, body } = req.body ?? {};

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof body !== "string" ||
    !body.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and body must be non-empty strings",
    });
  }

  const postData = {
    title: title.trim(),
    body: body.trim(),
  };

  const updatedPost = await editPostById(postId, postData);

  if (!updatedPost) {
    return res.status(404).json({
      success: false,
      message: "Failed to update the post",
    });
  }

  return res.status(200).json({
    success: true,
    data: updatedPost,
  });
}

async function deletePost(req, res, next) {
  const postId = Number(req.params?.id);

  if (!Number.isSafeInteger(postId) || postId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Id must be positive integer",
    });
  }

  const deleteResponse = await deletePostById(postId);

  if (deleteResponse?.success !== true) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Post deleted successfully",
  });
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
