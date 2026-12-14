// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
const express = require('express');
const { yangzihan_getPool } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');
const { yangzihan_hashPassword } = require('../utils/yangzihan_auth');
const { yangzihan_adminRequired } = require('../middleware/yangzihan_auth');

const router = express.Router();
/* 整个后台路由组统一走管理员守卫：普通用户 / 未登录用户一律拒绝 */
router.use(yangzihan_adminRequired);

function yangzihan_pageParams(req) {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 8));
  return { page, size, offset: (page - 1) * size };
}

router.get('/stats', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const [[users]] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_user');
    const [[posts]] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_post');
    const [[comments]] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_comment');
    const [[hot]] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_hot');
    const [[news]] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_news');
    const [postsByDay] = await pool.query(
      `SELECT DATE_FORMAT(created_at, '%m-%d') AS date, COUNT(*) AS count
       FROM yangzihan_post
       WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
       GROUP BY DATE_FORMAT(created_at, '%m-%d') ORDER BY MIN(created_at)`
    );
    const [hotCategories] = await pool.query(
      'SELECT category, COUNT(*) AS count FROM yangzihan_hot GROUP BY category ORDER BY count DESC'
    );
    yangzihan_success(res, {
      counts: {
        users: users.c,
        posts: posts.c,
        comments: comments.c,
        hot: hot.c,
        news: news.c
      },
      postsByDay,
      hotCategories
    });
  } catch (err) {
    yangzihan_fail(res, '获取统计数据失败: ' + err.message);
  }
});

/* ========== 微博管理 ========== */
router.get('/posts', async (req, res) => {
  try {
    const { page, size, offset } = yangzihan_pageParams(req);
    const keyword = (req.query.keyword || '').trim();
    const conditions = [];
    const params = [];
    if (keyword) {
      conditions.push('(p.content LIKE ? OR u.nickname LIKE ?)');
      params.push('%' + keyword + '%', '%' + keyword + '%');
    }
    const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
    const pool = yangzihan_getPool();
    const [[totalRow]] = await pool.query(
      `SELECT COUNT(*) AS c FROM yangzihan_post p LEFT JOIN yangzihan_user u ON p.user_id = u.id ${where}`,
      params
    );
    const [rows] = await pool.query(
      `SELECT p.id, p.user_id, p.content, p.likes, p.reposts, p.comments_count, p.views, p.is_pinned, p.created_at, u.nickname
       FROM yangzihan_post p LEFT JOIN yangzihan_user u ON p.user_id = u.id
       ${where} ORDER BY p.id DESC LIMIT ? OFFSET ?`,
      [...params, size, offset]
    );
    yangzihan_success(res, { list: rows, total: totalRow.c, page, size });
  } catch (err) {
    yangzihan_fail(res, '获取微博列表失败: ' + err.message);
  }
});

router.post('/posts', async (req, res) => {
  try {
    const userId = parseInt(req.body.user_id) || 1;
    const content = String(req.body.content || '').trim();
    if (!content) return yangzihan_fail(res, '微博内容不能为空');
    const pool = yangzihan_getPool();
    const [result] = await pool.query(
      'INSERT INTO yangzihan_post (user_id, content, likes, is_pinned) VALUES (?, ?, ?, ?)',
      [userId, content, parseInt(req.body.likes) || 0, req.body.is_pinned ? 1 : 0]
    );
    yangzihan_success(res, { id: result.insertId }, '新增微博成功');
  } catch (err) {
    yangzihan_fail(res, '新增微博失败: ' + err.message);
  }
});

router.put('/posts/:id', async (req, res) => {
  try {
    const content = String(req.body.content || '').trim();
    if (!content) return yangzihan_fail(res, '微博内容不能为空');
    const pool = yangzihan_getPool();
    await pool.query(
      'UPDATE yangzihan_post SET content = ?, likes = ?, is_pinned = ? WHERE id = ?',
      [content, parseInt(req.body.likes) || 0, req.body.is_pinned ? 1 : 0, req.params.id]
    );
    yangzihan_success(res, null, '修改微博成功');
  } catch (err) {
    yangzihan_fail(res, '修改微博失败: ' + err.message);
  }
});

router.delete('/posts/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    await pool.query('DELETE FROM yangzihan_post WHERE id = ?', [req.params.id]);
    yangzihan_success(res, null, '删除微博成功');
  } catch (err) {
    yangzihan_fail(res, '删除微博失败: ' + err.message);
  }
});

/* ========== 用户管理 ========== */
router.get('/users', async (req, res) => {
  try {
    const { page, size, offset } = yangzihan_pageParams(req);
    const keyword = (req.query.keyword || '').trim();
    let where = '';
    const params = [];
    if (keyword) {
      where = 'WHERE username LIKE ? OR nickname LIKE ?';
      params.push('%' + keyword + '%', '%' + keyword + '%');
    }
    const pool = yangzihan_getPool();
    const [[totalRow]] = await pool.query(`SELECT COUNT(*) AS c FROM yangzihan_user ${where}`, params);
    const [rows] = await pool.query(
      `SELECT id, username, nickname, bio, followers, following, role, created_at
       FROM yangzihan_user ${where} ORDER BY id LIMIT ? OFFSET ?`,
      [...params, size, offset]
    );
    yangzihan_success(res, { list: rows, total: totalRow.c, page, size });
  } catch (err) {
    yangzihan_fail(res, '获取用户列表失败: ' + err.message);
  }
});

router.post('/users', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    const nickname = String(req.body.nickname || '').trim() || username;
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) return yangzihan_fail(res, '用户名需为 3-20 位字母、数字或下划线');
    if (password.length < 6) return yangzihan_fail(res, '密码长度不能少于 6 位');
    const pool = yangzihan_getPool();
    const [exist] = await pool.query('SELECT id FROM yangzihan_user WHERE username = ?', [username]);
    if (exist.length) return yangzihan_fail(res, '该用户名已存在');
    const [result] = await pool.query(
      'INSERT INTO yangzihan_user (username, nickname, password_hash, bio, followers, following, role) VALUES (?, ?, ?, ?, 0, 0, ?)',
      [username, nickname, yangzihan_hashPassword(password), String(req.body.bio || '这个人很懒，什么都没留下'), req.body.role === 'admin' ? 'admin' : 'user']
    );
    yangzihan_success(res, { id: result.insertId }, '新增用户成功');
  } catch (err) {
    yangzihan_fail(res, '新增用户失败: ' + err.message);
  }
});

router.put('/users/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    const nickname = String(req.body.nickname || '').trim();
    const bio = String(req.body.bio || '').trim();
    const role = req.body.role === 'admin' ? 'admin' : 'user';
    if (!nickname) return yangzihan_fail(res, '昵称不能为空');
    await pool.query('UPDATE yangzihan_user SET nickname = ?, bio = ?, role = ? WHERE id = ?', [
      nickname, bio, role, req.params.id
    ]);
    yangzihan_success(res, null, '修改用户成功');
  } catch (err) {
    yangzihan_fail(res, '修改用户失败: ' + err.message);
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    if (String(req.yangzihan_user.id) === String(req.params.id)) {
      return yangzihan_fail(res, '不能删除当前登录账号');
    }
    const pool = yangzihan_getPool();
    await pool.query('DELETE FROM yangzihan_user WHERE id = ?', [req.params.id]);
    yangzihan_success(res, null, '删除用户成功');
  } catch (err) {
    yangzihan_fail(res, '删除用户失败: ' + err.message);
  }
});

/* ========== 热搜管理 ========== */
router.get('/hot', async (req, res) => {
  try {
    const { page, size, offset } = yangzihan_pageParams(req);
    const keyword = (req.query.keyword || '').trim();
    let where = '';
    const params = [];
    if (keyword) {
      where = 'WHERE title LIKE ? OR category LIKE ?';
      params.push('%' + keyword + '%', '%' + keyword + '%');
    }
    const pool = yangzihan_getPool();
    const [[totalRow]] = await pool.query(`SELECT COUNT(*) AS c FROM yangzihan_hot ${where}`, params);
    const [rows] = await pool.query(
      `SELECT id, rank_num, title, hot_value, category FROM yangzihan_hot ${where}
       ORDER BY rank_num ASC, id ASC LIMIT ? OFFSET ?`,
      [...params, size, offset]
    );
    yangzihan_success(res, { list: rows, total: totalRow.c, page, size });
  } catch (err) {
    yangzihan_fail(res, '获取热搜列表失败: ' + err.message);
  }
});

router.post('/hot', async (req, res) => {
  try {
    const title = String(req.body.title || '').trim();
    if (!title) return yangzihan_fail(res, '热搜标题不能为空');
    const pool = yangzihan_getPool();
    const [result] = await pool.query(
      'INSERT INTO yangzihan_hot (rank_num, title, hot_value, category) VALUES (?, ?, ?, ?)',
      [parseInt(req.body.rank_num) || 99, title, parseInt(req.body.hot_value) || 0, String(req.body.category || '科技')]
    );
    yangzihan_success(res, { id: result.insertId }, '新增热搜成功');
  } catch (err) {
    yangzihan_fail(res, '新增热搜失败: ' + err.message);
  }
});

router.put('/hot/:id', async (req, res) => {
  try {
    const title = String(req.body.title || '').trim();
    if (!title) return yangzihan_fail(res, '热搜标题不能为空');
    const pool = yangzihan_getPool();
    await pool.query(
      'UPDATE yangzihan_hot SET rank_num = ?, title = ?, hot_value = ?, category = ? WHERE id = ?',
      [parseInt(req.body.rank_num) || 99, title, parseInt(req.body.hot_value) || 0, String(req.body.category || '科技'), req.params.id]
    );
    yangzihan_success(res, null, '修改热搜成功');
  } catch (err) {
    yangzihan_fail(res, '修改热搜失败: ' + err.message);
  }
});

router.delete('/hot/:id', async (req, res) => {
  try {
    const pool = yangzihan_getPool();
    await pool.query('DELETE FROM yangzihan_hot WHERE id = ?', [req.params.id]);
    yangzihan_success(res, null, '删除热搜成功');
  } catch (err) {
    yangzihan_fail(res, '删除热搜失败: ' + err.message);
  }
});

module.exports = router;
