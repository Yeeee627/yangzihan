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

    let where = '';
    const params = [];
    if (keyword) {
      where = 'WHERE title LIKE ? OR content LIKE ?';
      params.push('%' + keyword + '%', '%' + keyword + '%');
    }

    const pool = yangzihan_getPool();
    const [[totalRow]] = await pool.query(`SELECT COUNT(*) AS c FROM yangzihan_article ${where}`, params);
    const [rows] = await pool.query(
      `SELECT id, title, cover, author, likes, created_at FROM yangzihan_article ${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, size, offset]
    );

    console.log(`[GET /api/article] keyword=${keyword || '-'} page=${page} → ${rows.length} 条`);
    yangzihan_success(res, {
      list: rows,
      total: totalRow.c,
      page: page,
      size: size,
      totalPages: Math.ceil(totalRow.c / size) || 1
    });
  } catch (err) {
    console.error('[GET /api/article]', err);
    yangzihan_fail(res, '获取图文列表失败: ' + err.message);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const id = parseInt(req.params.id);
    const [rows] = await pool.query('SELECT * FROM yangzihan_article WHERE id = ?', [id]);
    if (!rows.length) return yangzihan_fail(res, '图文不存在');
    yangzihan_success(res, rows[0]);
  } catch (err) {
    yangzihan_fail(res, '获取图文详情失败: ' + err.message);
  }
});

router.post('/:id/like', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const id = parseInt(req.params.id);
    await pool.query('UPDATE yangzihan_article SET likes = likes + 1 WHERE id = ?', [id]);
    const [rows] = await pool.query('SELECT likes FROM yangzihan_article WHERE id = ?', [id]);
    if (!rows.length) return yangzihan_fail(res, '图文不存在');
    yangzihan_success(res, { likes: rows[0].likes }, '点赞成功');
  } catch (err) {
    yangzihan_fail(res, '点赞失败: ' + err.message);
  }
});

module.exports = router;
