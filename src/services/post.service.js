const path = require("node:path");
const { readFile, writeFile } = require("../utils/storage");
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

module.exports = { getAllPosts, getPostById };
