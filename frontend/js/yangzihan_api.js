/* 姓名：杨紫涵 | 学号：24001010129 | 微博模仿 - API 封装与工具函数 */
var YZ_API_BASE = (location.port === '8129' || location.hostname === 'localhost') ? '' : 'http://localhost:8129';

/* ===== 登录态工具：token / 用户信息统一从这里取 ===== */
function yz_getToken() { return localStorage.getItem('yangzihan_token') || ''; }
function yz_getUser() {
  try { return JSON.parse(localStorage.getItem('yangzihan_user') || 'null'); }
  catch (e) { return null; }
}
function yz_clearAuth() {
  localStorage.removeItem('yangzihan_token');
  localStorage.removeItem('yangzihan_user');
}

function yz_api(url, options) {
  options = options || {};
  var headers = { 'Content-Type': 'application/json' };
  if (yz_getToken()) headers['Authorization'] = 'Bearer ' + yz_getToken();
  if (options.headers) { for (var k in options.headers) headers[k] = options.headers[k]; }
  return fetch(YZ_API_BASE + url, {
    method: options.method || 'GET',
    headers: headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  }).then(function(res) { return res.json(); }).then(function(data) {
    if (data.code !== 0) {
      console.error('[API ERR]', url, data);
      /* 登录失效：清除本地凭证并回到登录页 */
      if (data.msg && (data.msg.indexOf('未登录') !== -1 || data.msg.indexOf('登录已过期') !== -1)) {
        yz_clearAuth();
        var back = location.pathname.substring(location.pathname.lastIndexOf('/') + 1) + location.search;
        location.replace('login.html?redirect=' + encodeURIComponent(back));
      }
      throw new Error(data.msg || '请求失败');
    }
    return data.data;
  });
}

function yz_api_get(url) { return yz_api(url, { method: 'GET' }); }
function yz_api_post(url, body) { return yz_api(url, { method: 'POST', body: body }); }
function yz_api_del(url) { return yz_api(url, { method: 'DELETE' }); }

function yz_timeAgo(str) {
  if (!str) return '';
  var t = new Date(str).getTime();
  if (isNaN(t)) return str;
  var s = Math.floor((Date.now() - t) / 1000);
  if (s < 60) return s + '秒前';
  if (s < 3600) return Math.floor(s / 60) + '分钟前';
  if (s < 86400) return Math.floor(s / 3600) + '小时前';
  if (s < 604800) return Math.floor(s / 86400) + '天前';
  return str.substring(0, 10);
}

function yz_num(n) {
  if (n === null || n === undefined) return '0';
  n = Number(n);
  if (n >= 10000) return (n / 10000).toFixed(1) + '万';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return n + '';
}

function yz_avatarColor(name) {
  var colors = ['#ff8200', '#6ea9ff', '#5bb85b', '#c77dff', '#ff5a5f', '#ffd166', '#06d6a0', '#ef476f'];
  var h = 0;
  for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return colors[h % colors.length];
}

function yz_escape(str) {
  if (!str) return '';
  var d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function yz_getQuery(name) {
  var p = new URLSearchParams(location.search);
  return p.get(name) || '';
}

function yz_loading(text) {
  var mask = document.createElement('div');
  mask.id = 'yz_loading';
  mask.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:9999;display:flex;align-items:center;justify-content:center';
  mask.innerHTML = '<div style="background:#202024;padding:20px 30px;border-radius:10px;color:#dedee2">' + (text || '加载中...') + '</div>';
  document.body.appendChild(mask);
}
function yz_loaded() { var m = document.getElementById('yz_loading'); if (m) m.remove(); }

/* ===== 页面登录守卫 =====
   未登录可自由浏览公开页（首页 / 热搜 / 新闻 / 发现 / 搜索 / 详情等）；
   个人页（我的 / 个人中心）、消息、后台管理需登录后才能查看，
   未登录访问这些页面一律跳转登录页，登录后自动跳回原页面。 */
var YZ_AUTH_PAGES = ['me.html', 'profile.html', 'messages.html', 'admin.html'];

function yz_currentPage() {
  var name = location.pathname.substring(location.pathname.lastIndexOf('/') + 1);
  return name || 'index.html';
}

function yz_requireLogin() {
  var page = yz_currentPage();
  if (YZ_AUTH_PAGES.indexOf(page) === -1) return;
  if (!yz_getToken()) {
    console.warn('[守卫] 未登录，跳转登录页：', page);
    location.replace('login.html?redirect=' + encodeURIComponent(page + location.search));
    return;
  }
  /* 异步校验 token：无效则清除凭证并跳登录页 */
  fetch(YZ_API_BASE + '/api/auth/me', { headers: { 'Authorization': 'Bearer ' + yz_getToken() } })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      console.log('[登录校验]', d);
      if (d.code === 0 && d.data) {
        localStorage.setItem('yangzihan_user', JSON.stringify(d.data));
      } else {
        yz_clearAuth();
        location.replace('login.html?redirect=' + encodeURIComponent(page + location.search));
      }
    })
    .catch(function (err) { console.error('[登录校验请求失败]', err); });
}
yz_requireLogin();