// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-23 | 大模型：Claude
const mysql = require('mysql2/promise');
require('dotenv').config();

let yangzihan_pool = null;

function yangzihan_getPool() {
  if (!yangzihan_pool) {
    yangzihan_pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'root',
      database: process.env.DB_NAME || 'yangzihan_weibo',
      waitForConnections: true,
      connectionLimit: 10,
      charset: 'utf8mb4'
    });
  }
  return yangzihan_pool;
}

async function yangzihan_ensureDatabase() {
  const tmp = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root'
  });
  const dbName = process.env.DB_NAME || 'yangzihan_weibo';
  await tmp.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await tmp.end();
  console.log('[DB] Database ready:', dbName);
}

async function yangzihan_testConnection(user, password, host, dbName) {
  try {
    const conn = await mysql.createConnection({
      host: host || 'localhost',
      user: user || 'root',
      password: password || 'root',
      database: dbName || undefined
    });
    await conn.query('SELECT 1 AS ok');
    await conn.end();
    return { ok: true };
  } catch (err) {
    return { ok: false, message: err.message };
  }
}

module.exports = {
  yangzihan_getPool,
  yangzihan_ensureDatabase,
  yangzihan_testConnection
};
