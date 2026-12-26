const express = require("express");
const validate = require("../middleware/validate");
const {
    listCourses,
    getCourse,
    createCourse,
    replaceCourse,
    updateCourse,
    deleteCourse,
} = require("../controllers/course.controller");

const router = express.Router();

function methodNotAllowed(allowed) {
    return (req, res) => {
        res.set("Allow", allowed)
            .status(405)
            .json({
                error: {
                    status: 405,
                    message: `Method ${req.method} not allowed`,
                },
            });
    };
}

router
    .route("/")
    .get(listCourses)
    .post(validate(false), createCourse)
    .all(methodNotAllowed("GET, POST"));

router
    .route("/:id")
    .get(getCourse)
    .put(validate(false), replaceCourse)
    .patch(validate(true), updateCourse)
    .delete(deleteCourse)
    .all(methodNotAllowed("GET, PUT, PATCH, DELETE"));

module.exports = router;
