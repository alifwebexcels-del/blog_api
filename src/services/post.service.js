const path = require("node:path");
const { readFile, writeFile } = require("../utils/storage");
const { write } = require("node:fs");
const DATA_FILE_PATH = path.join(__dirname, "../data/posts.json");

async function getAllPosts() {
  const posts = await readFile(DATA_FILE_PATH);
  if (!Array.isArray(posts)) {
    throw new TypeError(`Data must be of type array`);
  }
  return posts;
}

async function getPostById(id) {
  const posts = await readFile(DATA_FILE_PATH);

  if (!Array.isArray(posts)) {
    throw new TypeError(`Data must be of type array`);
  }

  const requestedPost = posts.find((post) => post?.id === id);

  if (!requestedPost) {
    throw new Error(`No Post found for Id => ${id}`);
  }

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

  return {success: true,};
}

module.exports = { getAllPosts, getPostById, editPostById, deletePostById };
