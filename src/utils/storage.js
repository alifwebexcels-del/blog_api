const fs = require("node:fs/promises");
const path = require("node:path");

async function readFile(filePath) {
  try {
    const content = await fs.readFile(filePath, "utf-8");
    const parsedData = JSON.parse(content);

    return parsedData;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeFile(filePath, data) {
  const dir = path.dirname(filePath);

  await fs.mkdir(dir, { recursive: true });

  const jsonData = JSON.stringify(data, null, 2);

  await fs.writeFile(filePath, jsonData, "utf-8");
}

module.exports = { readFile, writeFile };
