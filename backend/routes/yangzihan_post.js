// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-27
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const size = parseInt(req.query.size) || 10;
    const keyword = (req.query.keyword || '').trim();
    const userId = parseInt(req.query.user_id) || 0;
    const offset = (page - 1) * size;
    const conditions = [];
    const params = [];
    if (keyword) {
      conditions.push('p.content LIKE ?');
      params.push('%' + keyword + '%');
    }
    if (userId) {
      conditions.push('p.user_id = ?');
      params.push(userId);
    }
    const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
    const pool = yangzihan_getPool();
    const [[totalRow]] = await pool.query(`SELECT COUNT(*) AS c FROM yangzihan_post p ${where}`, params);
    const [rows] = await pool.query(
      `SELECT p.*, u.nickname, u.avatar_url, u.username
       FROM yangzihan_post p
       LEFT JOIN yangzihan_user u ON p.user_id = u.id
       ${where}
       ORDER BY p.is_pinned DESC, p.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, size, offset]
    );
    yangzihan_success(res, { list: rows, total: totalRow.c, page, size });
  } catch (err) {
    yangzihan_fail(res, '获取微博列表失败: ' + err.message);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query(
      `SELECT p.*, u.nickname, u.avatar_url, u.username
       FROM yangzihan_post p LEFT JOIN yangzihan_user u ON p.user_id = u.id
       WHERE p.id = ?`, [req.params.id]);
    if (!rows.length) return yangzihan_fail(res, '微博不存在');
    await pool.query('UPDATE yangzihan_post SET views = views + 1 WHERE id = ?', [req.params.id]);
    yangzihan_success(res, rows[0]);
  } catch (err) {
    yangzihan_fail(res, '获取微博详情失败: ' + err.message);
  }
});

router.post('/:id/like', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    await pool.query('UPDATE yangzihan_post SET likes = likes + 1 WHERE id = ?', [req.params.id]);
    const [rows] = await pool.query('SELECT likes FROM yangzihan_post WHERE id = ?', [req.params.id]);
    yangzihan_success(res, { likes: rows[0].likes }, '点赞成功');
  } catch (err) {
    yangzihan_fail(res, '点赞失败: ' + err.message);
  }
});

router.post('/', async (req, res) => {
  try {
    const { user_id, content } = req.body;
    if (!user_id || !content) return yangzihan_fail(res, '用户和内容不能为空');
    const pool = yangzihan_getPool();
    const [result] = await pool.query('INSERT INTO yangzihan_post (user_id, content) VALUES (?, ?)', [user_id, content]);
    yangzihan_success(res, { id: result.insertId }, '发布成功');
  } catch (err) {
    yangzihan_fail(res, '发布失败: ' + err.message);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    await pool.query('DELETE FROM yangzihan_post WHERE id = ?', [req.params.id]);
    yangzihan_success(res, null, '删除成功');
  } catch (err) {
    yangzihan_fail(res, '删除失败: ' + err.message);
  }
});

module.exports = router;