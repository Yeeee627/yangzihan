// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-23 | 大模型：Claude
function yangzihan_success(res, data, msg) {
  res.json({ code: 0, msg: msg || 'ok', data: data || null });
}

function yangzihan_fail(res, msg, data) {
  res.json({ code: 1, msg: msg || 'fail', data: data || null });
}

module.exports = { yangzihan_success, yangzihan_fail };
