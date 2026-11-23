// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-23 | 大模型：Claude
const express = require('express');
const { yangzihan_testConnection } = require('../config/db');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');

const router = express.Router();

router.post('/test', async (req, res) => {
  const { username, password, host, dbName } = req.body;
  const result = await yangzihan_testConnection(username, password, host, dbName);
  if (result.ok) {
    yangzihan_success(res, result, '数据库连接成功');
  } else {
    yangzihan_fail(res, '数据库连接失败: ' + result.message, result);
  }
});

module.exports = router;
