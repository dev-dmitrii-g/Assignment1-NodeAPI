const { createServer } = require("node:http");
const { router } = require("./router");

const hostname = "127.0.0.1";
const port = process.env.PORT || 3000;

const server = createServer((req, res) => {
    const parsedURL = new URL(
        req.url,
        `http://${req.headers.host || hostname}`,
    );
    const pathname = parsedURL.pathname;
    const method = req.method;

    res.end(router(pathname, method));
    res.on("finish", function () {
        console.log(pathname, method);
    });
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`);
});
