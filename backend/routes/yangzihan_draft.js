// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-10 | 大模型：GLM-5.3-Flash
// 微博草稿箱：用户发布框可暂存草稿，支持列表/修改/删除/一键发布
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const { yangzihan_authRequired } = require('../middleware/yangzihan_auth');
const router = express.Router();

/* GET /api/draft  我的草稿列表（按更新时间倒序） */
router.get('/', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const pool = yangzihan_getPool();
    const [rows] = await pool.query(
      'SELECT id, content, created_at, updated_at FROM yangzihan_draft ' +
      'WHERE user_id = ? ORDER BY updated_at DESC LIMIT 50', [userId]);
    yangzihan_success(res, rows);
  } catch (err) {
    yangzihan_fail(res, '获取草稿失败: ' + err.message);
  }
});

/* POST /api/draft  保存草稿  body: { content } */
router.post('/', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const content = String(req.body.content || '').trim();
    if (!content) return yangzihan_fail(res, '草稿内容不能为空');
    if (content.length > 500) return yangzihan_fail(res, '草稿内容不能超过 500 字');
    const pool = yangzihan_getPool();
    const [result] = await pool.query(
      'INSERT INTO yangzihan_draft (user_id, content) VALUES (?, ?)',
      [userId, content]);
    yangzihan_success(res, { id: result.insertId }, '草稿已保存');
  } catch (err) {
    yangzihan_fail(res, '保存草稿失败: ' + err.message);
  }
});

/* PUT /api/draft/:id  修改草稿 */
router.put('/:id', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const id = parseInt(req.params.id);
    const content = String(req.body.content || '').trim();
    if (!content) return yangzihan_fail(res, '草稿内容不能为空');
    const pool = yangzihan_getPool();
    const [result] = await pool.query(
      'UPDATE yangzihan_draft SET content = ?, updated_at = CURRENT_TIMESTAMP ' +
      'WHERE id = ? AND user_id = ?', [content, id, userId]);
    if (result.affectedRows === 0) return yangzihan_fail(res, '草稿不存在');
    yangzihan_success(res, null, '草稿已更新');
  } catch (err) {
    yangzihan_fail(res, '更新草稿失败: ' + err.message);
  }
});

/* DELETE /api/draft/:id  删除草稿 */
router.delete('/:id', yangzihan_authRequired, async (req, res) => {
  try {
    const userId = req.yangzihan_user.id;
    const id = parseInt(req.params.id);
    const pool = yangzihan_getPool();
    const [result] = await pool.query(
      'DELETE FROM yangzihan_draft WHERE id = ? AND user_id = ?', [id, userId]);
    if (result.affectedRows === 0) return yangzihan_fail(res, '草稿不存在');
    yangzihan_success(res, null, '草稿已删除');
  } catch (err) {
    yangzihan_fail(res, '删除草稿失败: ' + err.message);
  }
});

/* POST /api/draft/publish/:id  从草稿发布微博（发布成功后自动删除草稿） */
router.post('/publish/:id', yangzihan_authRequired, async (req, res) => {
  const pool = yangzihan_getPool();
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const userId = req.yangzihan_user.id;
    const id = parseInt(req.params.id);
    const [drafts] = await conn.query(
      'SELECT * FROM yangzihan_draft WHERE id = ? AND user_id = ? FOR UPDATE',
      [id, userId]);
    if (!drafts.length) { await conn.rollback(); return yangzihan_fail(res, '草稿不存在'); }

    const content = drafts[0].content;
    if (!content) { await conn.rollback(); return yangzihan_fail(res, '草稿内容为空'); }

    const [postResult] = await conn.query(
      'INSERT INTO yangzihan_post (user_id, content) VALUES (?, ?)',
      [userId, content]);
    await conn.query('DELETE FROM yangzihan_draft WHERE id = ?', [id]);
    await conn.commit();
    yangzihan_success(res, { post_id: postResult.insertId }, '发布成功');
  } catch (err) {
    await conn.rollback();
    yangzihan_fail(res, '发布失败: ' + err.message);
  } finally {
    conn.release();
  }
});

module.exports = router;
