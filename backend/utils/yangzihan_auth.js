// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
const crypto = require('crypto');

const yangzihan_secret = process.env.AUTH_SECRET || 'yangzihan_weibo_secret_2026';

function yangzihan_hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return 'scrypt$' + salt + '$' + hash;
}

function yangzihan_verifyPassword(password, stored) {
  if (!stored) return { ok: false, legacy: false };
  if (String(stored).indexOf('scrypt$') === 0) {
    const parts = String(stored).split('$');
    const salt = parts[1];
    const hash = parts[2];
    const calc = crypto.scryptSync(String(password), salt, 64).toString('hex');
    return { ok: calc === hash, legacy: false };
  }
  return { ok: String(password) === String(stored), legacy: true };
}

function yangzihan_signToken(payload) {
  const body = Buffer.from(JSON.stringify({
    ...payload,
    exp: Date.now() + 7 * 24 * 3600 * 1000
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', yangzihan_secret).update(body).digest('base64url');
  return body + '.' + sig;
}

function yangzihan_verifyToken(token) {
  if (!token) return null;
  const parts = String(token).split('.');
  if (parts.length !== 2) return null;
  const body = parts[0];
  const sig = parts[1];
  const expect = crypto.createHmac('sha256', yangzihan_secret).update(body).digest('base64url');
  if (sig !== expect) return null;
  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch (err) {
    return null;
  }
}

module.exports = {
  yangzihan_hashPassword,
  yangzihan_verifyPassword,
  yangzihan_signToken,
  yangzihan_verifyToken
};
