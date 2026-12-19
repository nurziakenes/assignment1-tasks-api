function sendJson(res, status, data) {
    res.statusCode = status;

    res.setHeader(
        'Content-Type',
        'application/json; charset=utf-8'
    );

    res.end(JSON.stringify(data));
}

function sendError(res, status, message, details) {
    const error = {
        status: status,
        message: message
    };

    if (details !== undefined) {
        error.details = details;
    }

    sendJson(res, status, { error: error });
}

async function parseBody(req) {
    let body = '';

    for await (const chunk of req) {
        body += chunk;
    }

    const data = JSON.parse(body);

    if (
        data === null ||
        typeof data !== 'object' ||
        Array.isArray(data)
    ) {
        throw new SyntaxError("Body must be a JSON object");
    }

    return data;
}

module.exports = { sendJson, sendError, parseBody };