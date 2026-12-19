function validateTask(data, partial = false) {
    const errors = [];

    if (!partial || data.title !== undefined) {
        if (data.title === undefined) {
            errors.push("title is required");
        } else if (
            typeof data.title !== 'string' ||
            data.title.trim().length < 1 ||
            data.title.length > 100
        ) {
            errors.push("title must be a string of 1-100 characters");
        }
    }

    if (!partial || data.status !== undefined) {
        if (data.status === undefined) {
            errors.push("status is required");
        } else if (
            !['todo', 'in-progress', 'done'].includes(data.status)
        ) {
            errors.push("status must be todo, in-progress or done");
        }
    }

    if (data.description !== undefined) {
        if (typeof data.description !== 'string') {
            errors.push("description must be a string");
        }
    }

    if (data.dueDate !== undefined) {
        if (
            typeof data.dueDate !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(data.dueDate)
        ) {
            errors.push("dueDate must have YYYY-MM-DD format");
        } else {
            const date = new Date(data.dueDate);

            if (
                isNaN(date.getTime()) ||
                date.toISOString().slice(0, 10) !== data.dueDate
            ) {
                errors.push("dueDate must be a valid date");
            }
        }
    }

    return errors;
}

function cleanTask(data) {
    const task = {};

    const fields = [
        'title',
        'description',
        'status',
        'dueDate'
    ];

    for (const field of fields) {
        if (data[field] !== undefined) {
            task[field] = data[field];
        }
    }

    return task;
}

module.exports = { validateTask, cleanTask };