const { randomUUID } = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateTask, cleanTask } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');


async function getTasks(req, res, url) {
    let tasks = await readAll();

    const status = url.searchParams.get('status');

    if (status !== null) {
        tasks = tasks.filter(task =>
            task.status.toLowerCase() === status.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: tasks.length,
        data: tasks
    });
}


async function getTask(req, res, id) {
    const tasks = await readAll();

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return sendError(res, 404, "Task not found");
    }

    sendJson(res, 200, { data: task });
}


async function createTask(req, res) {
    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        if (error instanceof SyntaxError) {
            return sendError(res, 400, "Invalid JSON body");
        }

        throw error;
    }

    const errors = validateTask(body);

    if (errors.length > 0) {
        return sendError(
            res, 400, "Validation failed", errors
        );
    }

    const tasks = await readAll();

    const now = new Date().toISOString();

    const task = {
        ...cleanTask(body),
        id: randomUUID(),
        createdAt: now,
        updatedAt: now
    };

    tasks.push(task);

    await writeAll(tasks);

    res.setHeader('Location', '/api/tasks/' + task.id);

    sendJson(res, 201, { data: task });
}


async function replaceTask(req, res, id) {
    const tasks = await readAll();

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return sendError(res, 404, "Task not found");
    }

    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        if (error instanceof SyntaxError) {
            return sendError(res, 400, "Invalid JSON body");
        }

        throw error;
    }

    const errors = validateTask(body);

    if (errors.length > 0) {
        return sendError(
            res, 400, "Validation failed", errors
        );
    }

    const task = {
        ...cleanTask(body),
        id: tasks[index].id,
        createdAt: tasks[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    tasks[index] = task;

    await writeAll(tasks);

    sendJson(res, 200, { data: task });
}


async function updateTask(req, res, id) {
    const tasks = await readAll();

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return sendError(res, 404, "Task not found");
    }

    let body;

    try {
        body = await parseBody(req);
    } catch (error) {
        if (error instanceof SyntaxError) {
            return sendError(res, 400, "Invalid JSON body");
        }

        throw error;
    }

    const errors = validateTask(body, true);

    if (errors.length > 0) {
        return sendError(
            res, 400, "Validation failed", errors
        );
    }

    const task = {
        ...tasks[index],
        ...cleanTask(body),
        updatedAt: new Date().toISOString()
    };

    tasks[index] = task;

    await writeAll(tasks);

    sendJson(res, 200, { data: task });
}


async function deleteTask(req, res, id) {
    const tasks = await readAll();

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return sendError(res, 404, "Task not found");
    }

    tasks.splice(index, 1);

    await writeAll(tasks);

    res.statusCode = 204;
    res.end();
}


module.exports = {
    getTasks,
    getTask,
    createTask,
    replaceTask,
    updateTask,
    deleteTask
};