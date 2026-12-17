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

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let raw = "";
        req.on("data", (chunk) => {
            raw += chunk;
        });
        req.on("end", () => {
            if (!raw.trim()) {
                return reject(new Error("Request body must be valid JSON"));
            }
            try {
                const parsed = JSON.parse(raw);
                if (
                    parsed === null ||
                    typeof parsed !== "object" ||
                    Array.isArray(parsed)
                ) {
                    return reject(
                        new Error("Request body must be a JSON object"),
                    );
                }
                resolve(parsed);
            } catch {
                reject(new Error("Invalid JSON in request body"));
            }
        });
        req.on("error", (err) => reject(err));
    });
}

module.exports = { sendJson, sendError, sendNoContent, parseBody };
