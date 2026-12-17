const ALLOWED_LEVELS = ["beginner", "intermediate", "advanced"];

function validateCourse(payload, { isPartial = false } = {}) {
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

module.exports = { validateCourse, ALLOWED_LEVELS };
