# 微博模仿 - 杨紫涵课程作业

> 姓名：杨紫涵 | 学号：24001010129 | 高级网页设计案例

## 📋 项目介绍

本项目模仿微博社区平台的前端界面，实现了完整的信息展示、内容发布、互动评论等功能。前端使用 **原生 HTML/CSS/JavaScript**（零依赖），后端使用 **Node.js + Express** 框架，数据库使用本地 **MySQL**。

## 🛠 技术架构

| 层级 | 技术 | 说明 |
|------|------|------|
| 前端 | HTML5 / CSS3 / 原生 JavaScript | 零第三方库，暗色主题 UI |
| 后端 | Node.js + Express | RESTful API，统一响应格式 |
| 数据库 | MySQL 8 | `yangzihan_weibo` 数据库，utf8mb4 |
| 连接 | mysql2 驱动 | 连接池管理 |

## 📁 目录结构

```
杨紫涵微博模仿/
├── frontend/                  # 前端静态资源（Express 自动托管）
│   ├── css/
│   │   └── yangzihan_style.css       # 全局样式（暗色主题）
│   ├── js/
│   │   ├── yangzihan_api.js          # fetch API 封装 + 工具函数
│   │   └── yangzihan_main.js         # 通用交互效果（8 个）
│   ├── images/                       # 图片资源（本地化）
│   ├── fonts/                        # 字体资源
│   ├── index.html                    # 一级页面：首页
│   ├── hot.html                      # 自选：热搜榜
│   ├── news.html                     # 二级页面：新闻栏目首页
│   ├── news_detail.html              # 三级页面：新闻详情
│   ├── article.html                  # 二级页面：图文栏目首页
│   ├── article_detail.html           # 三级页面：图文详情
│   ├── profile.html                  # 个人设置（我的）
│   ├── admin.html                    # 后台管理
│   └── search.html                   # 自选：搜索结果页
├── backend/
│   ├── app.js                        # Express 入口
│   ├── seed_data.sql                 # 数据库初始化种子
│   └── routes/
│       ├── yangzihan_user.js         # 用户路由
│       ├── yangzihan_post.js         # 微博路由
│       ├── yangzihan_comment.js      # 评论路由
│       ├── yangzihan_hot.js          # 热搜路由
│       ├── yangzihan_news.js         # 新闻路由
│       └── yangzihan_article.js      # 图文路由
└── README.md
```

## 🚀 安装运行

### 1. 前置条件

- Node.js >= 14
- MySQL 8.x
- npm 或 pnpm

### 2. 数据库初始化

```bash
# 登录 MySQL
mysql -u root -p

# 执行种子脚本（创建表 + 插入模拟数据）
SOURCE /path/to/backend/seed_data.sql;
```

脚本会自动创建 `yangzihan_weibo` 数据库和以下 6 张表：

| 表名 | 说明 |
|------|------|
| `yangzihan_user` | 用户（8 条模拟数据） |
| `yangzihan_post` | 微博（8 条） |
| `yangzihan_comment` | 评论（8 条） |
| `yangzihan_hot` | 热搜榜（10 条） |
| `yangzihan_news` | 新闻（8 条） |
| `yangzihan_article` | 图文（8 条） |

### 3. 修改数据库配置

编辑 `backend/app.js` 中的连接参数：

```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '你的密码',
  database: 'yangzihan_weibo',
  waitForConnections: true,
  connectionLimit: 10,
});
```

### 4. 安装依赖并启动

```bash
cd backend
npm install
node app.js
```

启动成功后访问：**http://localhost:8129**

## 🔌 API 接口

所有接口统一返回格式：`{ code: 0, msg: "ok", data: {...} }`

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/user` | 用户列表 |
| GET | `/api/user/:id` | 用户详情 |
| GET | `/api/post?page=&size=&user_id=` | 微博列表（分页） |
| GET | `/api/post/:id` | 微博详情（自动更新浏览量） |
| POST | `/api/post` | 发布微博 |
| POST | `/api/post/:id/like` | 点赞微博 |
| DELETE | `/api/post/:id` | 删除微博 |
| GET | `/api/comment?post_id=` | 评论列表 |
| POST | `/api/comment` | 发布评论 |
| GET | `/api/hot?category=` | 热搜列表 |
| GET | `/api/news?page=&size=` | 新闻列表 |
| GET | `/api/news/:id` | 新闻详情 |
| GET | `/api/article?page=&size=` | 图文列表 |
| GET | `/api/article/:id` | 图文详情 |

## ✨ 交互效果（8 个）

1. **回到顶部按钮** — 滚动 300px 后显示，平滑滚动
2. **搜索防抖** — 输入 600ms 后自动跳转搜索页
3. **发布微博** — 模态框 + 接口调用 + 实时插入
4. **点赞动画** — 点击心跳缩放 + 数字更新
5. **微博展开收起** — 长微博点击展开完整内容
6. **平滑锚点滚动** — 内部链接平滑定位
7. **Tab 切换** — 关注/推荐/热门 三栏切换
8. **骨架屏加载** — 数据请求期间显示占位动画

## 📝 命名规范

所有 HTML 选择器（id/class）均以 `yangzihan_` 或简写 `yz_` 开头，符合课程作业要求。

## 📜 License

仅供课程作业使用。