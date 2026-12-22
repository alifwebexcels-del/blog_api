const fs = require("node:fs/promises");
const path = require("node:path");

async function readfile({ filePath, encoding = "utf-8" }) {
  try {
    const file_path = path.join(__dirname, filePath);
    const content = await fs.readFile(file_path, encoding);
    const data = JSON.parse(content);

    if (!Array.isArray(data)) {
      throw new Error("Invalid notes file: expected an array.");
    }

    return parsedData;
  } catch (error) {
    if (error.message === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeFile({ input = [], filePath, encoding = "utf-8" }) {
  if (!Array.isArray(input)) {
    throw new TypeError("Notes must be an array.");
  }

  const file_path = path.join(__dirname, filePath);

  const dir = path.dirname(file_path);

  await fs.mkdir(dir, { recursive: true });

  const data = JSON.stringify(input, null, 2);

  await fs.writeFile(file_path, data, encoding);
}

module.exports = { readfile, writeFile };
