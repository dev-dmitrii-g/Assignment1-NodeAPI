function sendJson(res, statusCode, payload, extraHeaders = {}) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
        ...extraHeaders,
    });
    res.end(JSON.stringify(payload));
}

function sendError(res, statusCode, message, details) {
    const error = { status: statusCode, message };
    if (Array.isArray(details) && details.length > 0) {
        error.details = details;
    }
    sendJson(res, statusCode, { error });
}

function sendNoContent(res) {
    res.writeHead(204);
    res.end();
}
