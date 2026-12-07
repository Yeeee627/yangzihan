// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const {
  yangzihan_hashPassword,
  yangzihan_verifyPassword,
  yangzihan_signToken
} = require('../utils/yangzihan_auth');
const { yangzihan_authRequired } = require('../middleware/yangzihan_auth');

const router = express.Router();

function yangzihan_safeUser(row) {
  return {
    id: row.id,
    username: row.username,
    nickname: row.nickname,
    avatar_url: row.avatar_url,
    bio: row.bio,
    followers: row.followers,
    following: row.following,
    role: row.role
  };
}

router.post('/register', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    const nickname = String(req.body.nickname || '').trim() || username;
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      return yangzihan_fail(res, '用户名需为 3-20 位字母、数字或下划线');
    }
    if (password.length < 6) return yangzihan_fail(res, '密码长度不能少于 6 位');
    if (nickname.length > 20) return yangzihan_fail(res, '昵称不能超过 20 个字符');

    const pool = yangzihan_getPool();
    const [exist] = await pool.query('SELECT id FROM yangzihan_user WHERE username = ?', [username]);
    if (exist.length) return yangzihan_fail(res, '该用户名已被注册');

    const hash = yangzihan_hashPassword(password);
    const [result] = await pool.query(
      'INSERT INTO yangzihan_user (username, nickname, password_hash, bio, followers, following, role) VALUES (?, ?, ?, ?, 0, 0, ?)',
      [username, nickname, hash, '这个人很懒，什么都没留下', 'user']
    );
    const [rows] = await pool.query('SELECT * FROM yangzihan_user WHERE id = ?', [result.insertId]);
    const user = yangzihan_safeUser(rows[0]);
    const token = yangzihan_signToken({ id: user.id, username: user.username, role: user.role });
    yangzihan_success(res, { token, user }, '注册成功');
  } catch (err) {
    yangzihan_fail(res, '注册失败: ' + err.message);
  }
});

router.post('/login', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    if (!username || !password) return yangzihan_fail(res, '用户名和密码不能为空');

    const pool = yangzihan_getPool();
    const [rows] = await pool.query('SELECT * FROM yangzihan_user WHERE username = ?', [username]);
    if (!rows.length) return yangzihan_fail(res, '用户名或密码错误');

    const check = yangzihan_verifyPassword(password, rows[0].password_hash);
    if (!check.ok) return yangzihan_fail(res, '用户名或密码错误');

    if (check.legacy) {
      await pool.query('UPDATE yangzihan_user SET password_hash = ? WHERE id = ?', [
        yangzihan_hashPassword(password),
        rows[0].id
      ]);
    }

    const user = yangzihan_safeUser(rows[0]);
    const token = yangzihan_signToken({ id: user.id, username: user.username, role: user.role });
    yangzihan_success(res, { token, user }, '登录成功');
  } catch (err) {
    yangzihan_fail(res, '登录失败: ' + err.message);
  }
});

router.get('/me', yangzihan_authRequired, async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [rows] = await pool.query('SELECT * FROM yangzihan_user WHERE id = ?', [req.yangzihan_user.id]);
    if (!rows.length) return yangzihan_fail(res, '用户不存在');
    yangzihan_success(res, yangzihan_safeUser(rows[0]));
  } catch (err) {
    yangzihan_fail(res, '获取登录信息失败: ' + err.message);
  }
});

router.post('/logout', (req, res) => {
  yangzihan_success(res, null, '已退出登录');
});

module.exports = router;
