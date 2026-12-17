function sendJson(res, statusCode, payload, extraHeaders = {}) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
        ...extraHeaders,
    });
    res.end(JSON.stringify(payload));
}
