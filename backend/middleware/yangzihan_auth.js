// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
const { yangzihan_verifyToken } = require('../utils/yangzihan_auth');
const { yangzihan_fail } = require('../utils/yangzihan_response');

function yangzihan_authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.indexOf('Bearer ') === 0 ? header.slice(7) : '';
  const payload = yangzihan_verifyToken(token);
  if (!payload) return yangzihan_fail(res, '未登录或登录已过期，请先登录');
  req.yangzihan_user = payload;
  next();
}

module.exports = { yangzihan_authRequired };
