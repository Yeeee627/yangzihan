// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-23 | 大模型：Claude
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const size = parseInt(req.query.size) || 10;
    const offset = (page - 1) * size;
    const keyword = (req.query.keyword || '').trim();
    const category = (req.query.category || '').trim();

    let where = '';
    const params = [];
    if (keyword) {
      where += 'WHERE (title LIKE ? OR summary LIKE ?)';
      params.push('%' + keyword + '%', '%' + keyword + '%');
    }
    if (category) {
      where += (where ? ' AND' : 'WHERE') + ' category = ?';
      params.push(category);
    }

    const pool = yangzihan_getPool();
    const [[totalRow]] = await pool.query(`SELECT COUNT(*) AS c FROM yangzihan_news ${where}`, params);
    const [rows] = await pool.query(
      `SELECT id, title, summary, source, category, views, created_at FROM yangzihan_news ${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, size, offset]
    );

    console.log(`[GET /api/news] keyword=${keyword || '-'} category=${category || '-'} page=${page} → ${rows.length} 条`);
    yangzihan_success(res, {
      list: rows,
      total: totalRow.c,
      page: page,
      size: size,
      totalPages: Math.ceil(totalRow.c / size) || 1
    });
  } catch (err) {
    console.error('[GET /api/news]', err);
    yangzihan_fail(res, '获取新闻列表失败: ' + err.message);
  }
});

router.get('/categories', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query('SELECT DISTINCT category FROM yangzihan_news WHERE category IS NOT NULL');
    yangzihan_success(res, rows.map(r => r.category));
  } catch (err) {
    yangzihan_fail(res, '获取分类失败: ' + err.message);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const id = parseInt(req.params.id);
    const [rows] = await pool.query('SELECT * FROM yangzihan_news WHERE id = ?', [id]);
    if (!rows.length) return yangzihan_fail(res, '新闻不存在');
    await pool.query('UPDATE yangzihan_news SET views = views + 1 WHERE id = ?', [id]);
    console.log(`[GET /api/news/${id}] views+1`);
    yangzihan_success(res, rows[0]);
  } catch (err) {
    yangzihan_fail(res, '获取新闻详情失败: ' + err.message);
  }
});

module.exports = router;
