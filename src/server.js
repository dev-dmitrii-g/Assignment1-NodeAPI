// src/server.js
const { createServer } = require("node:http");
const { router } = require("./router");
const { sendError } = require("./utils");

const hostname = "127.0.0.1";
const port = process.env.PORT || 3000;

const server = createServer(async (req, res) => {
    const start = Date.now();
    const parsedURL = new URL(
        req.url,
        `http://${req.headers.host || `${hostname}:${port}`}`,
    );

    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(
            `[${new Date().toISOString()}] ${req.method} ${parsedURL.pathname} ${res.statusCode} ${duration}ms`,
        );
    });

    try {
        await router(req, res, parsedURL);
    } catch (err) {
        console.error(err);
        if (!res.headersSent) {
            sendError(res, 500, "Internal server error");
        }
    }
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`);
});
