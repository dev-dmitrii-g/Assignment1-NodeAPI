const crypto = require("node:crypto");
const { readAll, writeAll } = require("./storage");
const { validateCourse } = require("./validate");
const { sendJson, sendError, sendNoContent, parseBody } = require("./utils");

function index(req, res) {
    const info = {
        fullName: "Dmitriy Gagarin",
        group: "SE-2534",
        variant: 6,
        resource: "courses",
        endpoints: [
            "GET /",
            "GET /api/courses",
            "GET /api/courses?level=<level>",
            "GET /api/courses/:id",
            "POST /api/courses",
            "PUT /api/courses/:id",
            "PATCH /api/courses/:id",
            "DELETE /api/courses/:id",
        ],
    };
    sendJson(res, 200, info);
}

async function listCourses(req, res, parsedURL) {
    const courses = await readAll();
    const levelFilter = parsedURL.searchParams.get("level");

    const filtered = levelFilter
        ? courses.filter(
              (c) =>
                  String(c.level).toLowerCase() === levelFilter.toLowerCase(),
          )
        : courses;

    sendJson(res, 200, { count: filtered.length, data: filtered });
}

async function getCourse(req, res, id) {
    const courses = await readAll();
    const course = courses.find((c) => c.id === id);
    if (!course) {
        return sendError(res, 404, "Course not found");
    }
    sendJson(res, 200, { data: course });
}

async function createCourse(req, res) {
    let body;
    try {
        body = await parseBody(req);
    } catch (err) {
        return sendError(res, 400, err.message);
    }

    const { errors, data } = validateCourse(body, { isPartial: false });
    if (errors.length > 0) {
        return sendError(res, 400, "Validation failed", errors);
    }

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

    sendJson(
        res,
        201,
        { data: newCourse },
        { Location: `/api/courses/${newCourse.id}` },
    );
}

async function replaceCourse(req, res, id) {
    const courses = await readAll();
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) {
        return sendError(res, 404, "Course not found");
    }

    let body;
    try {
        body = await parseBody(req);
    } catch (err) {
        return sendError(res, 400, err.message);
    }

    const { errors, data } = validateCourse(body, { isPartial: false });
    if (errors.length > 0) {
        return sendError(res, 400, "Validation failed", errors);
    }

    const existing = courses[idx];
    const updated = {
        id: existing.id,
        ...data,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString(),
    };

    courses[idx] = updated;
    await writeAll(courses);

    sendJson(res, 200, { data: updated });
}

async function updateCourse(req, res, id) {
    const courses = await readAll();
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) {
        return sendError(res, 404, "Course not found");
    }

    let body;
    try {
        body = await parseBody(req);
    } catch (err) {
        return sendError(res, 400, err.message);
    }

    const { errors, data } = validateCourse(body, { isPartial: true });
    if (errors.length > 0) {
        return sendError(res, 400, "Validation failed", errors);
    }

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

    sendJson(res, 200, { data: updated });
}

async function deleteCourse(req, res, id) {
    const courses = await readAll();
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) {
        return sendError(res, 404, "Course not found");
    }

    courses.splice(idx, 1);
    await writeAll(courses);

    sendNoContent(res);
}

module.exports = {
    index,
    listCourses,
    getCourse,
    createCourse,
    replaceCourse,
    updateCourse,
    deleteCourse,
};
