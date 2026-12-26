const CourseModel = require("../models/course.model");

function getApiInfo(req, res) {
    res.status(200).json({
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
    });
}

async function listCourses(req, res) {
    const levelFilter = req.query.level;
    const filtered = await CourseModel.findAll(levelFilter);
    res.status(200).json({ count: filtered.length, data: filtered });
}

async function getCourse(req, res) {
    const course = await CourseModel.findById(req.params.id);
    if (!course) {
        return res.status(404).json({
            error: { status: 404, message: "Course not found" },
        });
    }
    res.status(200).json({ data: course });
}

async function createCourse(req, res) {
    const newCourse = await CourseModel.create(req.validatedData);
    res.status(201)
        .set("Location", `/api/courses/${newCourse.id}`)
        .json({ data: newCourse });
}

async function replaceCourse(req, res) {
    const updated = await CourseModel.replace(req.params.id, req.validatedData);
    if (!updated) {
        return res.status(404).json({
            error: { status: 404, message: "Course not found" },
        });
    }
    res.status(200).json({ data: updated });
}

async function updateCourse(req, res) {
    const updated = await CourseModel.update(req.params.id, req.validatedData);
    if (!updated) {
        return res.status(404).json({
            error: { status: 404, message: "Course not found" },
        });
    }
    res.status(200).json({ data: updated });
}

async function deleteCourse(req, res) {
    const deleted = await CourseModel.remove(req.params.id);
    if (!deleted) {
        return res.status(404).json({
            error: { status: 404, message: "Course not found" },
        });
    }
    res.status(204).end();
}

module.exports = {
    getApiInfo,
    listCourses,
    getCourse,
    createCourse,
    replaceCourse,
    updateCourse,
    deleteCourse,
};
