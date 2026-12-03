// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-27
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query('SELECT id, username, nickname, avatar_url, bio, followers, following FROM yangzihan_user ORDER BY id');
    yangzihan_success(res, { list: rows, total: rows.length });
  } catch (err) {
    yangzihan_fail(res, '获取用户列表失败: ' + err.message);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query('SELECT id, username, nickname, avatar_url, bio, followers, following, role, created_at FROM yangzihan_user WHERE id = ?', [req.params.id]);
    if (!rows.length) return yangzihan_fail(res, '用户不存在');
    const [postCount] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_post WHERE user_id = ?', [req.params.id]);
    rows[0].posts_count = postCount[0].c;
    yangzihan_success(res, rows[0]);
  } catch (err) {
    yangzihan_fail(res, '获取用户详情失败: ' + err.message);
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return yangzihan_fail(res, '用户名和密码不能为空');
    const pool = yangzihan_getPool();
    const [rows] = await pool.query('SELECT * FROM yangzihan_user WHERE username = ? AND password_hash = ?', [username, password]);
    if (!rows.length) return yangzihan_fail(res, '用户名或密码错误');
    const { password_hash, ...safe } = rows[0];
    yangzihan_success(res, safe, '登录成功');
  } catch (err) {
    yangzihan_fail(res, '登录失败: ' + err.message);
  }
});

module.exports = router;