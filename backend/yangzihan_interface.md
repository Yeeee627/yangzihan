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
