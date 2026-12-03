// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-27
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    let category = (req.query.category || '').trim();
    const limit = parseInt(req.query.limit) || 10;
    if (category.toLowerCase() === 'all') category = '';
    let where = '';
    const params = [];
    if (category) {
      where = 'WHERE category = ?';
      params.push(category);
    }
    const pool = yangzihan_getPool();
    const [rows] = await pool.query(
      `SELECT * FROM yangzihan_hot ${where} ORDER BY rank_num ASC LIMIT ?`, [...params, limit]);
    yangzihan_success(res, { list: rows, total: rows.length });
  } catch (err) {
    yangzihan_fail(res, '获取热搜失败: ' + err.message);
  }
});

router.get('/categories', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query('SELECT DISTINCT category FROM yangzihan_hot');
    yangzihan_success(res, rows.map(r => r.category));
  } catch (err) {
    yangzihan_fail(res, '获取分类失败: ' + err.message);
  }
});

module.exports = router;