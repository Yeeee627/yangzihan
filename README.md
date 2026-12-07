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

编辑 `backend/.env`（该文件已加入 .gitignore，不会提交到仓库）：

```env
DB_USER=root
DB_PASSWORD=你的密码
DB_HOST=localhost
DB_NAME=yangzihan_weibo
```

### 4. 安装依赖并启动

```bash
cd backend
npm install
npm start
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

## 🤖 LLM 能力接入：AI 文案助手

### 调用目的
用户在发布微博时，经常不知道怎么写文案。本项目接入大模型，根据用户输入的主题或一句话，生成一条 120 字以内、口语化、适合微博发布的文案，降低创作门槛。

### 实现方式
1. 前端入口：
   - 独立功能页 `frontend/ai.html`（AI 文案助手，支持示例提示词、生成、复制）
   - 首页发布弹窗中的「AI 生成文案」按钮
2. 前端只请求自己的后端：`POST /api/ai/generate`，请求体 `{ "prompt": "..." }`
3. 后端 `backend/routes/yangzihan_ai.js` 从 `backend/.env` 读取 `LLM_API_KEY`、`LLM_BASE_URL`、`LLM_MODEL`，再调用 OpenAI 兼容的 `/chat/completions` 接口。
4. **密钥只存在于后端 .env，前端代码和网络请求中均不出现 API Key。**
5. 未配置密钥时，页面仍可正常打开并给出提示，便于只做界面展示。

### 配置方法
编辑 `backend/.env`：

```env
LLM_API_KEY=你的密钥
LLM_BASE_URL=https://api.siliconflow.cn/v1
LLM_MODEL=deepseek-ai/DeepSeek-V4.1-Flash
```

也支持替换为阿里云百炼、火山引擎方舟、七牛云等 OpenAI 兼容地址与模型名。

### 效果
- 输入「写一条周末去公园露营的微博，语气轻松治愈」，可生成对应文案；
- 生成结果可直接复制，或回到首页发布；
- 请求失败、超时、未配置密钥时均有明确提示。

### LLM 功能页面与运行截图
- 页面：`frontend/ai.html`、首页发布弹窗
- 运行截图：

![AI 文案助手页面](docs/screenshots/yangzihan_ai_page_final.jpg)

![AI 生成交互与未配置密钥提示](docs/screenshots/yangzihan_ai_page.jpg)

![AI 实际生成结果（SiliconFlow / DeepSeek-V4.1-Flash）](docs/screenshots/yangzihan_ai_generation_result.jpg)

- 请求截图：配置密钥后，可在浏览器开发者工具 Network 中查看 `POST /api/ai/generate` 的请求体与 JSON 响应
- 配置截图：`backend/.env` 中 `LLM_API_KEY`（打码后）

## 🔐 登录与后台管理

- 登录页 `frontend/login.html`、注册页 `frontend/register.html`
- 密码使用 Node.js `crypto.scrypt` 加盐哈希存储，登录状态通过 Token + localStorage 保持
- 图形验证码由 Canvas 绘制，登录/注册表单均含前端校验
- 后台 `frontend/admin.html`：微博、用户、热搜三个实体的增删改查、搜索、分页
- 后台接口统一挂载 `Authorization: Bearer <token>` 鉴权，未登录访问会被拦截
- 仪表盘统计卡片、近 7 天发布量柱状图、热搜分类环形图均由 `/api/admin/stats` 真实数据驱动

## 📜 License

仅供课程作业使用。