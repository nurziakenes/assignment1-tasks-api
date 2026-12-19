const http = require('http');
const { router } = require('./router');
const { sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const date = new Date().toISOString();

        console.log(
            `[${date}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
        console.error(error);

        if (!res.headersSent) {
            sendError(res, 500, "Internal Server Error");
        } else {
            res.end();
        }
    }
});

server.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});