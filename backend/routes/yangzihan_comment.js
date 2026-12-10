// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-27
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const { yangzihan_authRequired } = require('../middleware/yangzihan_auth');
const router = express.Router();

router.get('/by-post/:postId', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query(
      `SELECT c.*, u.nickname, u.avatar_url
       FROM yangzihan_comment c LEFT JOIN yangzihan_user u ON c.user_id = u.id
       WHERE c.post_id = ? ORDER BY c.created_at DESC`, [req.params.postId]);
    yangzihan_success(res, rows);
  } catch (err) {
    yangzihan_fail(res, '获取评论失败: ' + err.message);
  }
});

router.post('/', yangzihan_authRequired, async (req, res) => {
  try {
    const { post_id, content } = req.body;
    if (!post_id || !content) return yangzihan_fail(res, '参数不完整');
    /* 用户身份取自登录 token，不再信任前端传入的 user_id */
    const user_id = req.yangzihan_user.id;
    const pool = yangzihan_getPool();
    const [result] = await pool.query(
      'INSERT INTO yangzihan_comment (post_id, user_id, content) VALUES (?, ?, ?)',
      [post_id, user_id, content]
    );
    await pool.query('UPDATE yangzihan_post SET comments_count = comments_count + 1 WHERE id = ?', [post_id]);
    yangzihan_success(res, { id: result.insertId }, '评论成功');
  } catch (err) {
    yangzihan_fail(res, '评论失败: ' + err.message);
  }
});

router.get('/', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query(
      `SELECT c.*, u.nickname
       FROM yangzihan_comment c LEFT JOIN yangzihan_user u ON c.user_id = u.id
       ORDER BY c.created_at DESC LIMIT 50`);
    yangzihan_success(res, rows);
  } catch (err) {
    yangzihan_fail(res, '获取评论列表失败: ' + err.message);
  }
});

module.exports = router;