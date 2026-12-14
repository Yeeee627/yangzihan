# 杨紫涵 微博模仿项目 · 接口文档

---

## 接口路径：/api/health
- HTTP 方法：GET
- 请求参数：无
- 响应格式：
```json
{
  "code": 0,
  "msg": "服务正常",
  "data": { "uptime": 12.34, "timestamp": 1732348800000 }
}
```
- 修改时间：2026-11-23

---

## 接口路径：/api/db/test
- HTTP 方法：POST
- Content-Type：application/json
- 请求参数：
```json
{
  "username": "root",
  "password": "root",
  "host": "localhost",
  "dbName": "yangzihan_weibo"
}
```
- 响应格式：
```json
{
  "code": 0,
  "msg": "数据库连接成功",
  "data": { "ok": true }
}
```
- 修改时间：2026-11-23

---

## 接口路径：/api/news
- HTTP 方法：GET
- 请求参数（query）：
  - page: 页码，默认 1
  - size: 每页条数，默认 10
  - keyword: 关键词（可选）
  - category: 分类（可选）
- 示例：GET /api/news?page=1&size=5&keyword=AI
- 响应格式：
```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "DeepSeek-V4 模型正式开源",
        "summary": "...",
        "source": "36氪",
        "category": "大模型",
        "views": 12580,
        "created_at": "2026-11-23T14:00:00.000Z"
      }
    ],
    "total": 8,
    "page": 1,
    "size": 5,
    "totalPages": 2
  }
}
```
- 修改时间：2026-11-23

---

## 接口路径：/api/news/categories
- HTTP 方法：GET
- 请求参数：无
- 响应格式：
```json
{ "code": 0, "msg": "ok", "data": ["大模型", "半导体", "前端"] }
```
- 修改时间：2026-11-23

---

## 接口路径：/api/news/:id
- HTTP 方法：GET
- 请求参数：无（通过路径传 id）
- 响应格式：
```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "id": 1,
    "title": "...",
    "summary": "...",
    "content": "...",
    "source": "36氪",
    "category": "大模型",
    "views": 12581,
    "created_at": "2026-11-23T14:00:00.000Z"
  }
}
```
- 修改时间：2026-11-23

---

## 接口路径：/api/article
- HTTP 方法：GET
- 请求参数（query）：
  - page: 页码，默认 1
  - size: 每页条数，默认 10
  - keyword: 关键词（可选）
- 响应格式：
```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "赛博朋克之夜：上海外滩光影秀回顾",
        "cover": "https://picsum.photos/seed/shanghai/600/400",
        "author": "夜行者",
        "likes": 328,
        "created_at": "2026-11-23T14:00:00.000Z"
      }
    ],
    "total": 8,
    "page": 1,
    "size": 10,
    "totalPages": 1
  }
}
```
- 修改时间：2026-11-23

---

## 接口路径：/api/article/:id
- HTTP 方法：GET
- 响应格式：同新闻详情
- 修改时间：2026-11-23

---

## 接口路径：/api/article/:id/like
- HTTP 方法：POST
- 请求参数：无
- 响应格式：
```json
{ "code": 0, "msg": "点赞成功", "data": { "likes": 329 } }
```
- 修改时间：2026-11-23

---

## 接口路径：/api/post
- HTTP 方法：GET
- 请求参数：
  - page（可选，默认 1）
  - size（可选，默认 10）
  - keyword（可选，按微博内容模糊搜索）
  - user_id（可选，按用户筛选，个人主页使用）
- 请求示例：`/api/post?user_id=1&page=1&size=10`
- 响应格式（示例）：
```json
{
  "code": 0,
  "msg": "success",
  "data": {
    "list": [
      { "id": 3, "user_id": 1, "nickname": "杨紫涵", "content": "今天也要元气满满", "likes": 78 }
    ],
    "total": 3,
    "page": 1,
    "size": 10
  }
}
```
- 修改时间：2026-12-03

---

## 接口路径：/api/auth/register
- HTTP 方法：POST
- 请求参数（JSON）：
```json
{ "username": "yangzihan", "nickname": "杨紫涵", "password": "123456" }
```
- 响应格式（示例）：
```json
{ "code": 0, "msg": "注册成功", "data": { "token": "xxx.yyy", "user": { "id": 6, "username": "yangzihan", "nickname": "杨紫涵", "role": "user" } } }
```
- 说明：密码使用 scrypt 加盐哈希后存储
- 修改时间：2026-12-03

---

## 接口路径：/api/auth/login
- HTTP 方法：POST
- 请求参数（JSON）：`{ "username": "yangzihan", "password": "123456" }`
- 响应格式（示例）：
```json
{ "code": 0, "msg": "登录成功", "data": { "token": "xxx.yyy", "user": { "id": 1, "nickname": "杨紫涵", "role": "user" } } }
```
- 修改时间：2026-12-03

---

## 接口路径：/api/auth/me
- HTTP 方法：GET
- 请求参数：请求头 `Authorization: Bearer <token>`
- 响应格式（示例）：`{ "code": 0, "msg": "success", "data": { "id": 1, "username": "yangzihan", "nickname": "杨紫涵", "role": "user" } }`
- 修改时间：2026-12-03

---

## 接口路径：/api/admin/stats
- HTTP 方法：GET
- 请求参数：请求头 `Authorization: Bearer <token>`
- 响应格式（示例）：
```json
{ "code": 0, "msg": "success", "data": { "counts": { "users": 5, "posts": 9, "comments": 10, "hot": 11, "news": 8 }, "postsByDay": [ { "date": "12-03", "count": 3 } ], "hotCategories": [ { "category": "文娱", "count": 2 } ] } }
```
- 修改时间：2026-12-03

---

## 接口路径：/api/admin/posts、/api/admin/users、/api/admin/hot
- HTTP 方法：GET（列表，支持 page、size、keyword 搜索与分页）、POST（新增）、PUT /:id（修改）、DELETE /:id（删除）
- 请求头：`Authorization: Bearer <token>`（未登录返回 code=1，提示“未登录或登录已过期”）
- 列表响应格式（示例）：`{ "code": 0, "msg": "success", "data": { "list": [], "total": 9, "page": 1, "size": 8 } }`
- 修改时间：2026-12-03

---

## 接口路径：/api/ai/generate
- HTTP 方法：POST
- 请求参数（JSON）：`{ "prompt": "写一条分享日常生活的微博" }`
- 响应格式（示例）：`{ "code": 0, "msg": "生成成功", "data": { "text": "今天也要元气满满呀～", "model": "deepseek-chat" } }`
- 说明：后端读取 backend/.env 中的 LLM_API_KEY、LLM_BASE_URL、LLM_MODEL，调用 OpenAI 兼容接口；未配置密钥时返回错误提示
- 修改时间：2026-12-03

---

## 接口路径：/api/post
- HTTP 方法：POST（修改：新增强制登录校验）
- 请求头：`Authorization: Bearer <token>`（必填，未登录返回 code=1，提示“未登录或登录已过期，请先登录”）
- 请求参数（JSON）：`{ "content": "今天也要元气满满呀～" }`（user_id 不再由前端传入，改为从 token 中解析）
- 响应格式（示例）：
```json
{ "code": 0, "msg": "发布成功", "data": { "id": 10 } }
```
未登录响应示例：`{ "code": 1, "msg": "未登录或登录已过期，请先登录", "data": null }`
- 修改时间：2026-12-10

---

## 接口路径：/api/comment
- HTTP 方法：POST（修改：新增强制登录校验）
- 请求头：`Authorization: Bearer <token>`（必填，未登录返回 code=1，提示“未登录或登录已过期，请先登录”）
- 请求参数（JSON）：`{ "post_id": 1, "content": "写得太好了！" }`（user_id 不再由前端传入，改为从 token 中解析）
- 响应格式（示例）：
```json
{ "code": 0, "msg": "评论成功", "data": { "id": 11 } }
```
未登录响应示例：`{ "code": 1, "msg": "未登录或登录已过期，请先登录", "data": null }`
- 修改时间：2026-12-10


---

## 接口路径：/api/favorite（新增：微博收藏夹）
- HTTP 方法：GET / POST / DELETE
- 请求头：所有方法均需 Authorization: Bearer <token>
- GET /api/favorite?page=1&size=10：获取当前用户收藏列表（带 JOIN 微博内容）
  响应：code=0, data={ list, total, page, size }，list 项包含 fav_id, fav_time, post_id, content, likes, comments_count, nickname
- GET /api/favorite/check/:postId：检查某条微博是否已收藏
  响应：code=0, data={ favorited: true/false }
- POST /api/favorite：收藏一条微博，body { post_id }，已收藏则幂等返回
  响应：code=0, msg=收藏成功, data={ id }
- DELETE /api/favorite/:postId：取消收藏
  响应：code=0, msg=已取消收藏, data=null
- 新增时间：2026-12-10

---

## 接口路径：/api/draft（新增：微博草稿箱）
- HTTP 方法：GET / POST / PUT / DELETE + 特殊 POST（publish）
- 请求头：所有方法均需 Authorization: Bearer <token>
- GET /api/draft：获取当前用户的草稿列表（最多 50 条，按更新时间倒序）
  响应：code=0, data=[ { id, content, created_at, updated_at } ]
- POST /api/draft：保存草稿，body { content（≤500字）}
  响应：code=0, msg=草稿已保存, data={ id }
- PUT /api/draft/:id：修改草稿，body { content }
  响应：code=0, msg=草稿已更新, data=null
- DELETE /api/draft/:id：删除草稿
  响应：code=0, msg=草稿已删除, data=null
- POST /api/draft/publish/:id：从草稿发布微博（事务：发布成功后自动删除草稿）
  响应：code=0, msg=发布成功, data={ post_id }
- 新增时间：2026-12-10

---

## 接口路径：/api/admin/*（修改：整体改为管理员守卫）
- 修改内容：后台路由组中间件由 yangzihan_authRequired 升级为 yangzihan_adminRequired
- 权限规则：
  未登录或 Token 无效 → HTTP 401 { "code": 401, "msg": "未登录或登录已过期，请先登录", "data": null }
  已登录但 role !== 'admin'（测试用户/普通用户）→ HTTP 403 { "code": 403, "msg": "无权限访问：仅管理员可进入后台", "data": null }
  仅 role = 'admin' 的管理员账号可正常访问
- 覆盖接口：/api/admin/stats、/api/admin/users、/api/admin/posts、/api/admin/comments、/api/admin/hot 及全部后台增删改接口
- 配套测试：backend/yangzihan_test_admin_guard.js（node yangzihan_test_admin_guard.js，11 项断言）
- 修改时间：2026-12-14
