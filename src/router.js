const { sendJson, sendError } = require('./utils');

const {
    getTasks,
    getTask,
    createTask,
    replaceTask,
    updateTask,
    deleteTask
} = require('./handlers');


async function router(req, res) {
    const url = new URL(req.url, 'http://localhost');

    const pathname = url.pathname;
    const method = req.method;


    if (pathname === '/') {
        if (method === 'GET') {
            return sendJson(res, 200, {
                data: {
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
                }
            });
        }

        res.setHeader('Allow', 'GET');
        return sendError(res, 405, "Method Not Allowed");
    }


    if (pathname === '/api/tasks') {
        if (method === 'GET') {
            return getTasks(req, res, url);
        }

        if (method === 'POST') {
            return createTask(req, res);
        }

        res.setHeader('Allow', 'GET, POST');

        return sendError(res, 405, "Method Not Allowed");
    }


    const parts = pathname.split('/');

    if (
        parts.length === 4 &&
        parts[1] === 'api' &&
        parts[2] === 'tasks' &&
        parts[3] !== ''
    ) {
        const id = parts[3];

        if (method === 'GET') {
            return getTask(req, res, id);
        }

        if (method === 'PUT') {
            return replaceTask(req, res, id);
        }

        if (method === 'PATCH') {
            return updateTask(req, res, id);
        }

        if (method === 'DELETE') {
            return deleteTask(req, res, id);
        }

        res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');

        return sendError(res, 405, "Method Not Allowed");
    }


    sendError(res, 404, "Not Found");
}

module.exports = { router };