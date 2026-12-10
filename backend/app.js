﻿﻿﻿// 姓名：杨紫涵 | 学号：24001010129
if (process.platform === 'win32') {
  if (typeof process.stdout.setEncoding === 'function') process.stdout.setEncoding('utf8');
  if (typeof process.stderr.setEncoding === 'function') process.stderr.setEncoding('utf8');
  try { process.stdout._handle && process.stdout._handle.setEncoding && process.stdout._handle.setEncoding('utf8'); } catch(e) {}
}
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { yangzihan_ensureDatabase } = require('./config/db');
const { yangzihan_initTables } = require('./config/yangzihan_db_init');
const { yangzihan_requestLogger, yangzihan_errorHandler, yangzihan_notFoundHandler } = require('./middleware/yangzihan_logger');
const { yangzihan_success } = require('./utils/yangzihan_response');

const yangzihan_dbRouter = require('./routes/yangzihan_db');
const yangzihan_newsRouter = require('./routes/yangzihan_news');
const yangzihan_articleRouter = require('./routes/yangzihan_article');
const yangzihan_userRouter = require('./routes/yangzihan_user');
const yangzihan_postRouter = require('./routes/yangzihan_post');
const yangzihan_commentRouter = require('./routes/yangzihan_comment');
const yangzihan_hotRouter = require('./routes/yangzihan_hot');
const yangzihan_authRouter = require('./routes/yangzihan_auth');
const yangzihan_adminRouter = require('./routes/yangzihan_admin');
const yangzihan_aiRouter = require('./routes/yangzihan_ai');
const yangzihan_favoriteRouter = require('./routes/yangzihan_favorite');
const yangzihan_draftRouter = require('./routes/yangzihan_draft');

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
app.use('/api/news', yangzihan_newsRouter);
app.use('/api/article', yangzihan_articleRouter);
app.use('/api/user', yangzihan_userRouter);
app.use('/api/post', yangzihan_postRouter);
app.use('/api/comment', yangzihan_commentRouter);
app.use('/api/hot', yangzihan_hotRouter);
app.use('/api/auth', yangzihan_authRouter);
app.use('/api/admin', yangzihan_adminRouter);
app.use('/api/ai', yangzihan_aiRouter);
app.use('/api/favorite', yangzihan_favoriteRouter);
app.use('/api/draft', yangzihan_draftRouter);

app.use(yangzihan_notFoundHandler);
app.use(yangzihan_errorHandler);

async function yangzihan_start() {
  try {
    await yangzihan_ensureDatabase();
    await yangzihan_initTables();
    app.listen(PORT, () => {
      console.log('\n====================================');
      console.log('  Weibo Mock Backend Running');
      console.log('  Port : ' + PORT);
      console.log('  Web  : http://localhost:' + PORT + '/');
      console.log('  API:  http://localhost:' + PORT + '/api/health');
      console.log('====================================\n');
    });
  } catch (err) {
    console.error('[Startup] Failed:', err);
    process.exit(1);
  }
}

yangzihan_start();
