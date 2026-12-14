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

/* 管理员守卫：未登录返回 401，普通用户（role !== 'admin'）返回 403，
   保证测试用户无法读取后台任何接口数据。 */
function yangzihan_adminRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.indexOf('Bearer ') === 0 ? header.slice(7) : '';
  const payload = yangzihan_verifyToken(token);
  if (!payload) {
    return res.status(401).json({ code: 401, msg: '未登录或登录已过期，请先登录', data: null });
  }
  if (payload.role !== 'admin') {
    return res.status(403).json({ code: 403, msg: '无权限访问：仅管理员可进入后台', data: null });
  }
  req.yangzihan_user = payload;
  next();
}

module.exports = { yangzihan_authRequired, yangzihan_adminRequired };
