const express = require('express');
const cors = require('cors');
const { dbConnection } = require('../database/config');

class Server {

    constructor() {
        this.app = express();
        this.port = process.env.PORT;

        this.productosPath = '/api/productos';
        this.authPath = '/api/auth';
        this.usuariosPath = '/api/usuarios';

        this.middlewares();
        this.routes();
        this.connectDb();
    }

    async connectDb() {
        await dbConnection();
        console.log('📦 Base de datos conectada');
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(express.static('public'));
    }

    routes() {
        this.app.use(this.productosPath, require('../routes/productos'));
        this.app.use(this.authPath, require('../routes/auth'));
        this.app.use(this.usuariosPath, require('../routes/usuarios'));
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log(`🚀 Servidor corriendo en puerto ${this.port}`);
        });
    }
}

module.exports = Server;