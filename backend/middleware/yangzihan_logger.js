// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-23 | 大模型：Claude
function yangzihan_requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`);
  });
  next();
}

function yangzihan_notFoundHandler(req, res) {
  res.json({ code: 404, msg: '接口不存在: ' + req.originalUrl, data: null });
}

function yangzihan_errorHandler(err, req, res, next) {
  console.error('[Error]', err);
  res.json({ code: 500, msg: err.message || '服务器内部错误', data: null });
}

module.exports = {
  yangzihan_requestLogger,
  yangzihan_notFoundHandler,
  yangzihan_errorHandler
};
