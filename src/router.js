const {
    index,
    listCourses,
    getCourse,
    createCourse,
    replaceCourse,
    updateCourse,
    deleteCourse,
} = require("./handlers");
const { sendError } = require("./utils");

async function router(req, res, parsedURL) {
    const pathname = parsedURL.pathname;
    const method = req.method;

    if (pathname === "/") {
        if (method === "GET") {
            return index(req, res);
        }
        return sendError(res, 405, `Method ${method} not allowed`, undefined, {
            Allow: "GET",
        });
    }

    if (pathname === "/api/courses") {
        if (method === "GET") return await listCourses(req, res, parsedURL);
        if (method === "POST") return await createCourse(req, res);
        res.setHeader("Allow", "GET, POST");
        return sendError(res, 405, `Method ${method} not allowed`);
    }

    const match = pathname.match(/^\/api\/courses\/([^/]+)$/);
    if (match) {
        const id = decodeURIComponent(match[1]);
        if (method === "GET") return await getCourse(req, res, id);
        if (method === "PUT") return await replaceCourse(req, res, id);
        if (method === "PATCH") return await updateCourse(req, res, id);
        if (method === "DELETE") return await deleteCourse(req, res, id);
        res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
        return sendError(res, 405, `Method ${method} not allowed`);
    }

    sendError(res, 404, "Route not found");
}

module.exports = { router };
