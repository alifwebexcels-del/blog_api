const path = require("node:path");
const { readFile, writeFile } = require("../utils/storage");
const DATA_FILE_PATH = path.join(__dirname, "../data/posts.json");

async function getAllPosts() {
  try {
    const posts = await readFile(DATA_FILE_PATH);
    return posts;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function getPostById(id) {
  try {
    const posts = await readFile(DATA_FILE_PATH);
    const requirePost = posts.find((post) => post?.id === id);
    return requirePost;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

module.exports = { getAllPosts, getPostById };
