const fs = require("node:fs/promises");
const path = require("node:path");

const DATA_DIR = path.join(__dirname, "..", "data");
const DATA_FILE = path.join(DATA_DIR, "courses.json");

async function ensureFile() {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
        await fs.access(DATA_FILE);
    } catch {
        await fs.writeFile(DATA_FILE, "[]", "utf-8");
    }
}

async function readAll() {
    await ensureFile();
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    if (!raw.trim()) {
        return [];
    }
    return JSON.parse(raw);
}

async function writeAll(records) {
    await ensureFile();
    await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}

module.exports = { readAll, writeAll, DATA_FILE };
