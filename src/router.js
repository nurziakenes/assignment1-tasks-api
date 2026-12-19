const { sendJson } = require('./utils');

function router(req, res) {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'GET' && url.pathname === '/') {
        const data = {
            name: "Kenes Nurziya",
            group: "SE-2536",
            variant: 0,
            resource: "Tasks",
            endpoints: [
                "GET /",
                "GET /api/tasks",
                "GET /api/tasks/:id",
                "POST /api/tasks",
                "PUT /api/tasks/:id",
                "PATCH /api/tasks/:id",
                "DELETE /api/tasks/:id"
            ]
        };

        return sendJson(res, 200, data);
    }

    sendJson(res, 404, {
        error: {
            status: 404,
            message: "Not Found"
        }
    });
}

module.exports = { router };