require('dotenv').config(); // 👈 SIEMPRE PRIMERO

const Server = require('./modules/server');
const server = new Server();

server.listen();