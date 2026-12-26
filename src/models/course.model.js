const crypto = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");

const DATA_DIR = path.join(__dirname, "..", "..", "data");
const DATA_FILE = path.join(DATA_DIR, "courses.json");

const ALLOWED_LEVELS = ["beginner", "intermediate", "advanced"];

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

function validateCourse(payload, { isPartial = false } = {}) {
    if (
        payload === null ||
        typeof payload !== "object" ||
        Array.isArray(payload)
    ) {
        return { errors: ["Request body must be a JSON object"], data: {} };
    }

    const errors = [];
    const data = {};

    const hasTitle = Object.prototype.hasOwnProperty.call(payload, "title");
    if (!isPartial || hasTitle) {
        if (
            typeof payload.title !== "string" ||
            payload.title.trim().length === 0
        ) {
            errors.push("title must be a non-empty string");
        } else {
            data.title = payload.title.trim();
        }
    }

    const hasInstructor = Object.prototype.hasOwnProperty.call(
        payload,
        "instructor",
    );
    if (!isPartial || hasInstructor) {
        if (
            typeof payload.instructor !== "string" ||
            payload.instructor.trim().length === 0
        ) {
            errors.push("instructor must be a non-empty string");
        } else {
            data.instructor = payload.instructor.trim();
        }
    }

    const hasLevel = Object.prototype.hasOwnProperty.call(payload, "level");
    if (!isPartial || hasLevel) {
        if (
            typeof payload.level !== "string" ||
            !ALLOWED_LEVELS.includes(payload.level)
        ) {
            errors.push(`level must be one of: ${ALLOWED_LEVELS.join(", ")}`);
        } else {
            data.level = payload.level;
        }
    }

    const hasCredits = Object.prototype.hasOwnProperty.call(payload, "credits");
    if (!isPartial || hasCredits) {
        if (
            typeof payload.credits !== "number" ||
            !Number.isInteger(payload.credits) ||
            payload.credits < 1 ||
            payload.credits > 10
        ) {
            errors.push("credits must be an integer between 1 and 10");
        } else {
            data.credits = payload.credits;
        }
    }

    return { errors, data };
}

async function findAll(levelFilter) {
    const courses = await readAll();
    if (!levelFilter) return courses;
    return courses.filter(
        (c) => String(c.level).toLowerCase() === levelFilter.toLowerCase(),
    );
}

async function findById(id) {
    const courses = await readAll();
    return courses.find((c) => c.id === id) || null;
}

async function create(data) {
    const now = new Date().toISOString();
    const newCourse = {
        id: crypto.randomUUID(),
        ...data,
        createdAt: now,
        updatedAt: now,
    };

    const courses = await readAll();
    courses.push(newCourse);
    await writeAll(courses);
    return newCourse;
}

async function replace(id, data) {
    const courses = await readAll();
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) return null;

    const existing = courses[idx];
    const updated = {
        id: existing.id,
        ...data,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString(),
    };

    courses[idx] = updated;
    await writeAll(courses);
    return updated;
}

async function update(id, data) {
    const courses = await readAll();
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) return null;

    const existing = courses[idx];
    const updated = {
        ...existing,
        ...data,
        id: existing.id,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString(),
    };

    courses[idx] = updated;
    await writeAll(courses);
    return updated;
}

async function remove(id) {
    const courses = await readAll();
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) return false;

    courses.splice(idx, 1);
    await writeAll(courses);
    return true;
}

module.exports = {
    ALLOWED_LEVELS,
    validateCourse,
    findAll,
    findById,
    create,
    replace,
    update,
    remove,
};
