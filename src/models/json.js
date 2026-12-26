const fs = require("fs/promises");
const path = require("path");

async function readAll() {
    const filePath = path.join(__dirname, "../../data/courses.json");
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}

module.exports = { readAll };
