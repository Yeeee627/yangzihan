// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-14 | 大模型：DeepSeek-V4.1-Flash
/* 后台权限测试：验证「测试用户（普通用户）无法打开进入后台」
   运行：在 backend 目录执行  node yangzihan_test_admin_guard.js
   前提：后端已启动（http://localhost:8129） */
const BASE = 'http://127.0.0.1:8129';

let yangzihan_pass = 0;
let yangzihan_fail = 0;

function yangzihan_check(name, ok, detail) {
  if (ok) {
    yangzihan_pass++;
    console.log('  ✅ PASS  ' + name + (detail ? '  → ' + detail : ''));
  } else {
    yangzihan_fail++;
    console.log('  ❌ FAIL  ' + name + (detail ? '  → ' + detail : ''));
  }
}

async function yangzihan_request(path, options) {
  const resp = await fetch(BASE + path, options || {});
  let body = null;
  try { body = await resp.json(); } catch (e) { body = null; }
  return { status: resp.status, body };
}

async function yangzihan_login(username, password) {
  return yangzihan_request('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
}

(async function yangzihan_run() {
  console.log('\n===== 后台权限守卫测试 =====\n');

  /* ---------- 用例 1：未登录直接访问后台接口 ---------- */
  console.log('[1] 未登录用户');
  const anonymous = await yangzihan_request('/api/admin/stats');
  yangzihan_check('未登录访问 /api/admin/stats 被拒绝（HTTP 401）',
    anonymous.status === 401 && anonymous.body && anonymous.body.code !== 0,
    'HTTP ' + anonymous.status);

  /* ---------- 用例 2：普通用户登录 ---------- */
  console.log('\n[2] 普通用户登录');
  const login = await yangzihan_login('yangzihan', '123456');
  yangzihan_check('普通用户 yangzihan 登录成功',
    login.body && login.body.code === 0 && login.body.data && login.body.data.token,
    login.body ? login.body.msg : '无响应');
  const token = login.body && login.body.data ? login.body.data.token : '';
  const role = login.body && login.body.data && login.body.data.user ? login.body.data.user.role : '';
  yangzihan_check('该账号角色是普通用户（role=user）', role === 'user', 'role=' + role);

  /* ---------- 用例 3：普通用户访问后台各接口 ---------- */
  console.log('\n[3] 普通用户带 Token 访问后台接口');
  const adminApis = [
    ['/api/admin/stats', 'GET', '后台统计'],
    ['/api/admin/users', 'GET', '用户管理'],
    ['/api/admin/posts', 'GET', '微博管理'],
    ['/api/admin/comments', 'GET', '评论管理']
  ];
  for (const [path, method, label] of adminApis) {
    const r = await yangzihan_request(path, {
      method,
      headers: { Authorization: 'Bearer ' + token }
    });
    yangzihan_check('普通用户访问' + label + ' ' + path + ' 被拒绝（HTTP 403）',
      r.status === 403 && r.body && r.body.code === 403,
      'HTTP ' + r.status + (r.body ? ' / ' + r.body.msg : ''));
  }

  /* ---------- 用例 4：普通用户尝试删除数据（写操作同样拦截） ---------- */
  console.log('\n[4] 普通用户尝试执行后台写操作');
  const del = await yangzihan_request('/api/admin/posts/1', {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + token }
  });
  yangzihan_check('普通用户删除微博被拒绝（HTTP 403）',
    del.status === 403, 'HTTP ' + del.status);

  /* ---------- 用例 5：伪造 / 篡改 Token ---------- */
  console.log('\n[5] 伪造 Token');
  const forged = await yangzihan_request('/api/admin/stats', {
    headers: { Authorization: 'Bearer ' + token + 'x' }
  });
  yangzihan_check('签名被篡改的 Token 被拒绝（HTTP 401）',
    forged.status === 401, 'HTTP ' + forged.status);

  /* ---------- 用例 6：后台页面本身包含权限守卫 ---------- */
  console.log('\n[6] 后台页面守卫（前端）');
  const pageResp = await fetch(BASE + '/admin.html');
  const pageHtml = await pageResp.text();
  yangzihan_check('admin.html 内含 role !== "admin" 的拦截逻辑',
    pageHtml.indexOf("role !== 'admin'") !== -1 || pageHtml.indexOf('role !== "admin"') !== -1);
  yangzihan_check('admin.html 内含 403 无权限提示块',
    pageHtml.indexOf('yangzihan_forbidden') !== -1);

  /* ---------- 汇总 ---------- */
  console.log('\n===== 测试结果：通过 ' + yangzihan_pass + ' 项，失败 ' + yangzihan_fail + ' 项 =====');
  if (yangzihan_fail === 0) {
    console.log('🎉 全部通过：测试用户（普通用户）无法进入后台。\n');
    process.exit(0);
  } else {
    console.log('⚠️ 存在失败用例，请检查后台权限守卫。\n');
    process.exit(1);
  }
})().catch(function (err) {
  console.error('测试执行出错（请确认后端已启动）：' + err.message);
  process.exit(2);
});
