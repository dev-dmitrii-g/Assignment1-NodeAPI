function logger(req, res, next) {
    const start = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - start;
        const shortId = req.id ? req.id.slice(0, 8) : "unknown";
        console.log(
            `[${new Date().toISOString()}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
        );
    });

    next();
}

module.exports = logger;
