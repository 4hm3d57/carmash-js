import mysql from 'mysql2/promise'
import dotenv from 'dotenv';

dotenv.config();

const db_config = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    timezone: 'Z'
};

const conn_pool = mysql.createPool(db_config);

export default conn_pool;
