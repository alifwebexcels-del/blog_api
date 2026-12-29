const path = require("node:path");
const { readFile, writeFile } = require("../utils/storage");
const { getNextId } = require("../utils/helpers");
const { getAllUsers } = require("../services/user.service");

const DATA_FILE_PATH = path.join(__dirname, "../data/posts.json");

async function getAllPosts() {
  const allPosts = await readFile(DATA_FILE_PATH);
  if (!Array.isArray(allPosts)) {
    throw new TypeError(`Data must be of type array`);
  }
  return allPosts;
}

async function getPostById(id) {
  const allPosts = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allPosts)) {
    throw new TypeError(`Data must be of type array`);
  }

  const requestedPostIndex = allPosts.findIndex((post) => post?.id === id);

  if (requestedPostIndex === -1) {
    throw new Error(`No post found against id => ${id}`);
  }

  const requestedPost = allPosts[requestedPostIndex];

  // const requestedPost = allPosts.find((post) => post?.id === id);

  // if (!requestedPost) {
  //   throw new Error(`No Post found for Id => ${id}`);
  // }

  return requestedPost;
}

async function editPostById(id, postData) {
  const allPosts = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allPosts)) {
    throw new TypeError(`Data must be of type array`);
  }

  const targetIndex = allPosts.findIndex((post) => post?.id === id);

  if (targetIndex === -1) {
    throw new Error(`No post found against id => ${id}`);
  }

  const existingPost = allPosts[targetIndex];
  const now = new Date().toISOString();

  const newPost = {
    ...existingPost,
    title: postData?.title ?? existingPost.title,
    body: postData?.body ?? existingPost.body,
    updatedAt: now,
  };

  const updatedPosts = allPosts.map((post) => {
    if (post?.id === id) {
      return newPost;
    }
    return post;
  });

  await writeFile(DATA_FILE_PATH, updatedPosts);

  return newPost;
}

async function deletePostById(id) {
  const allPosts = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allPosts)) {
    throw new TypeError(`Data must be of type array`);
  }

  const targetIndex = allPosts.findIndex((post) => post?.id === id);

  if (targetIndex === -1) {
    throw new Error(`No post found against id => ${id}`);
  }

  const updatedPosts = allPosts.filter((post) => post?.id !== id);

  await writeFile(DATA_FILE_PATH, updatedPosts);

  return { success: true };
}

async function createPost(postData) {
  const allUsers = await getAllUsers();

  if (!Array.isArray(allUsers)) {
    throw new TypeError(`Users must be of type array`);
  }

  const author = allUsers.find((user) => user?.id === postData?.authorId);

  if (!author) {
    throw new Error(`Author not found against id => ${postData?.authorId}`);
  }

  const allPosts = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(allPosts)) {
    throw new TypeError(`Posts must be of type array`);
  }

  const newPostId = getNextId(allPosts);
  const now = new Date().toISOString();

  const newPost = {
    id: newPostId,
    title: postData?.title,
    body: postData?.body,
    image: null,
    authorId: postData?.authorId,
    createdAt: now,
    updatedAt: null,
  };

  const updatedPosts = [...allPosts, newPost];

  await writeFile(DATA_FILE_PATH, updatedPosts);

  return newPost;
}

module.exports = {
  getAllPosts,
  getPostById,
  editPostById,
  deletePostById,
  createPost,
};
