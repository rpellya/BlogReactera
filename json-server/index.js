const fs = require('fs');
const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();

const router = jsonServer.router(path.resolve(__dirname, 'db.json'));

server.use(jsonServer.defaults({}));
server.use(jsonServer.bodyParser);

// Задержка только для локального dev-режима (имитация реального API)
if (!process.env.VERCEL) {
    server.use(async (req, res, next) => {
        await new Promise((resolve) => {
            setTimeout(resolve, 800);
        });
        next();
    });
}

// Эндпоинт для логина
server.post('/login', (req, res) => {
    try {
        const { username, password } = req.body;
        const db = JSON.parse(
            fs.readFileSync(path.resolve(__dirname, 'db.json'), 'UTF-8'),
        );
        const { users = [] } = db;

        const userFromBd = users.find(
            (user) => user.username === username && user.password === password,
        );

        if (userFromBd) {
            return res.json(userFromBd);
        }

        return res.status(403).json({ message: 'User not found' });
    } catch (e) {
        console.log(e);
        return res.status(500).json({ message: e.message });
    }
});

// проверяем, авторизован ли пользователь
// eslint-disable-next-line
server.use((req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(403).json({ message: 'AUTH ERROR' });
    }

    next();
});

server.use(router);

// запуск сервера (локально); на Vercel экспортируем server как serverless-функцию
if (!process.env.VERCEL) {
    const PORT = process.env.PORT || 8000;
    server.listen(PORT, () => {
        console.log(`server is running on ${PORT} port`);
    });
}

module.exports = server;
