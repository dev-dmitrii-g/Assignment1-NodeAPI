const { index } = require("./handlers");

function router(pathname, method) {
    if (pathname === "/" && method === "GET") {
        return index();
    } else {
        return "404";
    }
}

module.exports = { router };
