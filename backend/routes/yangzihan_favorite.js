// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-10 | 大模型：GLM-5.3-Flash
// 微博收藏夹：用户可收藏/取消任意微博，列表带分页与内容 JOIN
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const { yangzihan_authRequired } = require('../middleware/yangzihan_auth');
const router = express.Router();

/* GET /api/favorite?page=1&size=10  我的收藏列表 */
router.get('/', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const page = parseInt(req.query.page) || 1;
    const size = Math.min(parseInt(req.query.size) || 10, 30);
    const offset = (page - 1) * size;
    const pool = yangzihan_getPool();
    const [rows] = await pool.query(
      `SELECT f.id AS fav_id, f.created_at AS fav_time,
              p.id AS post_id, p.content, p.likes, p.comments_count,
              u.nickname, u.username
       FROM yangzihan_favorite f
       INNER JOIN yangzihan_post p ON f.post_id = p.id
       LEFT JOIN yangzihan_user u ON p.user_id = u.id
       WHERE f.user_id = ?
       ORDER BY f.created_at DESC
       LIMIT ? OFFSET ?`, [userId, size, offset]);
    const [[{ total }]] = await pool.query(
      'SELECT COUNT(*) AS total FROM yangzihan_favorite WHERE user_id = ?', [userId]);
    yangzihan_success(res, { list: rows, total, page, size });
  } catch (err) {
    yangzihan_fail(res, '获取收藏失败: ' + err.message);
  }
});

/* GET /api/favorite/check/:postId  检查某条微博是否已收藏 */
router.get('/check/:postId', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const postId = parseInt(req.params.postId);
    const pool = yangzihan_getPool();
    const [rows] = await pool.query(
      'SELECT id FROM yangzihan_favorite WHERE user_id = ? AND post_id = ?',
      [userId, postId]);
    yangzihan_success(res, { favorited: rows.length > 0 });
  } catch (err) {
    yangzihan_fail(res, '检查收藏失败: ' + err.message);
  }
});

/* POST /api/favorite  收藏一条微博  body: { post_id } */
router.post('/', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const postId = parseInt(req.body.post_id);
    if (!postId) return yangzihan_fail(res, '微博 ID 不能为空');
    const pool = yangzihan_getPool();

    /* 微博必须存在 */
    const [post] = await pool.query('SELECT id FROM yangzihan_post WHERE id = ?', [postId]);
    if (!post.length) return yangzihan_fail(res, '该微博不存在');

    /* 幂等：已收藏直接返回成功 */
    const [exist] = await pool.query(
      'SELECT id FROM yangzihan_favorite WHERE user_id = ? AND post_id = ?',
      [userId, postId]);
    if (exist.length) return yangzihan_success(res, { id: exist[0].id }, '已收藏');

    const [result] = await pool.query(
      'INSERT INTO yangzihan_favorite (user_id, post_id) VALUES (?, ?)',
      [userId, postId]);
    yangzihan_success(res, { id: result.insertId }, '收藏成功');
  } catch (err) {
    yangzihan_fail(res, '收藏失败: ' + err.message);
  }
});

/* DELETE /api/favorite/:postId  取消收藏 */
router.delete('/:postId', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const postId = parseInt(req.params.postId);
    const pool = yangzihan_getPool();
    const [result] = await pool.query(
      'DELETE FROM yangzihan_favorite WHERE user_id = ? AND post_id = ?',
      [userId, postId]);
    if (result.affectedRows === 0) return yangzihan_fail(res, '未收藏该微博');
    yangzihan_success(res, null, '已取消收藏');
  } catch (err) {
    yangzihan_fail(res, '取消收藏失败: ' + err.message);
  }
});

module.exports = router;
