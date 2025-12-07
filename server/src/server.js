const express = require('express');
const cors = require('cors');
const routes = require('./routes');
require('dotenv').config();

class Server {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3001;

        this.middlewares();
        this.routes();
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
    }

    routes() {
        this.app.use('/api', routes);
        this.app.get('/', (req, res) => res.send('Lich Social Backend'));
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`Server running on http://localhost:${this.port}`);
            console.log(`Database: ${process.env.DB_HOST}`);
        });
    }
}

const server = new Server();
server.start();