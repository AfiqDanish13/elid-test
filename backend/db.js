const  { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    port: 5432,
    password: 'postgres',
    database: 'devices',
});

module.exports = pool;