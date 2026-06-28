const express = require('express');
const cors = require('cors');
const { db } = require('./db/db');
const { readdirSync } = require('fs');

require('dotenv').config({ path: './.env' });

console.log("ENV:", process.cwd());
console.log("PORT =", process.env.PORT);
console.log("MONGO_URL =", process.env.MONGO_URL);

const app = express();

const PORT = process.env.PORT || 5000;

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
readdirSync('./routes').map((route) => {
    app.use('/api/v1', require('./routes/' + route));
});

const server = async () => {
    await db();

    app.listen(PORT, () => {
        console.log('listening to port:', PORT);
    });
};

server();