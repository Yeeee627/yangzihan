// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-23 | 大模型：Claude
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { yangzihan_ensureDatabase } = require('./config/db');
const { yangzihan_requestLogger, yangzihan_errorHandler, yangzihan_notFoundHandler } = require('./middleware/yangzihan_logger');
const { yangzihan_success } = require('./utils/yangzihan_response');

const yangzihan_dbRouter = require('./routes/yangzihan_db');

const app = express();
const PORT = 8129;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(yangzihan_requestLogger);
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('/api/health', (req, res) => {
  yangzihan_success(res, { uptime: process.uptime(), timestamp: Date.now() }, '服务正常');
});

app.use('/api/db', yangzihan_dbRouter);

app.use(yangzihan_notFoundHandler);
app.use(yangzihan_errorHandler);

async function yangzihan_start() {
  try {
    await yangzihan_ensureDatabase();
    app.listen(PORT, () => {
      console.log('\n====================================');
      console.log('  微博模仿项目后端已启动');
      console.log('  端口: ' + PORT);
      console.log('  前端: http://localhost:' + PORT + '/');
      console.log('  API:  http://localhost:' + PORT + '/api/health');
      console.log('====================================\n');
    });
  } catch (err) {
    console.error('[Startup] 启动失败:', err);
    process.exit(1);
  }
}

yangzihan_start();
