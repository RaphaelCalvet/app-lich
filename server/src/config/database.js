const { Pool } = require('pg');
require('dotenv').config();

class Database {
    constructor() {
        if (!Database.instance) {
            this.pool = new Pool({
                user: process.env.DB_USER || 'postgres',
                host: process.env.DB_HOST || 'localhost',
                database: process.env.DB_NAME || 'lich_social',
                password: process.env.DB_PASSWORD || 'password',
                port: process.env.DB_PORT || 5432,
            });
            Database.instance = this;
            console.log('PostgreSQL Connection Pool Created');
        }
        return Database.instance;
    }

    async query(text, params) {
        return this.pool.query(text, params);
    }
}

module.exports = new Database();