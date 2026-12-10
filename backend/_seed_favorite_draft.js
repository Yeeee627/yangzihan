/* 姓名：杨紫涵 | 学号：24001010129 | 建表 + 测试数据 */
require('dotenv').config({ path: '.env' });
const mysql = require('mysql2/promise');

async function run() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'yangzihan_weibo',
    charset: 'utf8mb4'
  });

  console.log('[favorite] 创建收藏夹表...');
  await pool.query(`
    CREATE TABLE IF NOT EXISTS yangzihan_favorite (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      post_id INT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uk_user_post (user_id, post_id),
      KEY idx_post_id (post_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  console.log('[draft] 创建草稿箱表...');
  await pool.query(`
    CREATE TABLE IF NOT EXISTS yangzihan_draft (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      content VARCHAR(500) NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      KEY idx_user_id (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  /* ===== 收藏夹测试数据（用户 1 = yangzihan，收藏 post_id 1-8）===== */
  console.log('[favorite] 插入测试数据...');
  const favRows = [
    [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8],
    [2, 1], [2, 3], [2, 5], [2, 8]
  ];
  for (const [uid, pid] of favRows) {
    try {
      await pool.query('INSERT IGNORE INTO yangzihan_favorite (user_id, post_id) VALUES (?, ?)', [uid, pid]);
    } catch (e) { /* 唯一键冲突忽略 */ }
  }

  /* ===== 草稿箱测试数据（用户 1 = yangzihan，8 条，覆盖不同时段）===== */
  console.log('[draft] 插入测试数据...');
  const drafts = [
    { uid: 1, content: '今晚要去吃火锅！约了几个朋友，希望排队不要太恐怖 🥘', offset: -3600 },
    { uid: 1, content: '今天在学校图书馆偶然翻到一本旧书，扉页的笔记写得很用心，不知道前主人是谁。', offset: -7200 },
    { uid: 1, content: '写了一半的课程设计报告，明天要交了…今晚必须熬夜搞定', offset: -10800 },
    { uid: 1, content: '新买的键盘终于到了，茶轴手感比之前的薄膜键盘好太多，强烈推荐！', offset: -86400 },
    { uid: 1, content: '周末想去郊区露营，有没有朋友推荐一下北京周边的好地方？', offset: -172800 },
    { uid: 1, content: '在 B 站刷到了一个超棒的前端教程，分享给大家：讲 CSS Grid 讲得特别清楚', offset: -259200 },
    { uid: 1, content: '突然想起一个好点子，微博加个「每日一句话」的功能会不会很有意思？', offset: -345600 },
    { uid: 1, content: '期末复习中…数据结构 + 操作系统 + 计算机组成原理三连跪预警 💀', offset: -432000 }
  ];
  for (const d of drafts) {
    const created = new Date(Date.now() + d.offset * 1000).toISOString().replace('T', ' ').slice(0, 19);
    const updated = new Date(Date.now() + (d.offset - 300) * 1000).toISOString().replace('T', ' ').slice(0, 19);
    try {
      await pool.query(
        'INSERT INTO yangzihan_draft (user_id, content, created_at, updated_at) VALUES (?, ?, ?, ?)',
        [d.uid, d.content, created, updated]
      );
    } catch (e) {
      if (e.code !== 'ER_DUP_ENTRY') throw e;
    }
  }

  /* 统计一下 */
  const [[{ fc }]] = await pool.query('SELECT COUNT(*) AS fc FROM yangzihan_favorite');
  const [[{ dc }]] = await pool.query('SELECT COUNT(*) AS dc FROM yangzihan_draft');
  console.log(`✅ 完成：收藏 ${fc} 条 / 草稿 ${dc} 条`);
  await pool.end();
}
run().catch(e => { console.error(e); process.exit(1); });
