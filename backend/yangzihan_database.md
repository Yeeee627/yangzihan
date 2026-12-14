-- 杨紫涵微博模仿项目 · 数据库重建脚本
-- 执行顺序：先 CREATE DATABASE → 建表 → 插入数据
-- 仅凭此文件即可在新机器上完整重建数据库

CREATE DATABASE IF NOT EXISTS `yangzihan_weibo`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `yangzihan_weibo`;

-- ============================================================
-- 表 1：yangzihan_news 科技新闻
-- ============================================================
CREATE TABLE IF NOT EXISTS yangzihan_news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  summary VARCHAR(500),
  content TEXT,
  source VARCHAR(100),
  category VARCHAR(50) DEFAULT '科技',
  views INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DELETE FROM yangzihan_news;
INSERT INTO yangzihan_news (title, summary, content, source, category, views) VALUES
('DeepSeek-V4 模型正式开源，性能挑战 GPT-5',
 '国产大模型 DeepSeek-V4 今日宣布开源，在多项基准测试中追平 GPT-5 水平。',
 '2026 年 11 月 20 日，DeepSeek 团队正式发布 DeepSeek-V4 开源版本。该模型在 MMLU、HumanEval、MATH 等主流基准测试中，多项指标追平或超越 GPT-5。',
 '36 氪', '大模型', 12580),
('2nm 芯片工艺取得突破，Intel 公布全新架构路线图',
 'Intel 展示了 2nm 工艺制程的最新进展，功耗较 3nm 降低 30%。',
 'Intel 在 2026 年制程技术峰会上公布了 2nm 工艺的最新突破。官方数据显示，相比目前量产的 3nm，2nm 工艺在同等性能下功耗降低 30%。',
 'CSDN', '半导体', 8930),
('WebGPU 全面支持：浏览器进入原生 GPU 加速时代',
 'Chrome、Edge、Safari 最新版本均已默认开启 WebGPU。',
 '随着三大浏览器相继在稳定版中默认开启 WebGPU 支持，Web 前端正式迈入原生 GPU 加速时代。WebGPU 允许 JavaScript 直接与 GPU 交互。',
 '掘金', '前端', 15620),
('量子计算首次实现实用化：1000 量子比特原型机亮相',
 'IBM 公布 1000 量子比特原型机，成功完成分子模拟任务。',
 'IBM 今日在年度量子计算大会上展示了 1000 量子比特的 Condor 原型机，并公布了首个实用化成果——成功模拟了一种抗癌候选药物分子的结构。',
 'InfoQ', '量子计算', 6540),
('鸿蒙 6.0 发布：全场景 AI 原生操作系统上线',
 '华为发布鸿蒙 6.0，内置全场景 AI 智能体。',
 '2026 年 11 月 18 日，华为开发者大会正式发布 HarmonyOS NEXT 6.0。新系统以 AI 原生为核心设计，内置智能体框架。',
 '澎湃新闻', '操作系统', 23450),
('Rust 成为最受欢迎编程语言，Python 蝉联第一',
 'Stack Overflow 2026 开发者调查公布。',
 'Rust 连续 11 年蝉联"最受喜爱编程语言"榜首；Python 以 48.7% 的使用率保持第一；TypeScript 首次超越 Java 进入前三。',
 'SegmentFault', '编程语言', 18230),
('SpaceX 星舰完成第七次试飞，回收技术再升级',
 '一级助推器实现精准海上回收。',
 'SpaceX 成功完成星舰第七次综合试飞。本次试飞亮点：一级助推器精准海上回收，误差 5 米以内；二级飞船首次完成轨道加油测试。',
 '科技日报', '航天', 9870),
('AI 生成式内容监管新规出台：2027 年 1 月正式实施',
 '国家网信办发布生成式 AI 内容管理新规。',
 '国家互联网信息办公室正式发布《生成式人工智能服务管理规定（修订版）》，自 2027 年 1 月 1 日起实施。新规要求 AI 生成内容必须添加可识别水印。',
 '新华网', '政策法规', 11200);

-- ============================================================
-- 表 2：yangzihan_article 图文内容
-- ============================================================
CREATE TABLE IF NOT EXISTS yangzihan_article (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  cover VARCHAR(500),
  author VARCHAR(100),
  content TEXT,
  likes INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DELETE FROM yangzihan_article;
INSERT INTO yangzihan_article (title, cover, author, content, likes) VALUES
('赛博朋克之夜：上海外滩光影秀回顾',
 'https://picsum.photos/seed/shanghai/600/400',
 '夜行者',
 '11 月的上海外滩迎来年度光影秀，赛博朋克主题的灯光效果让黄浦江畔焕然一新。\n\n从南京路到北外滩，3 公里的江岸上布设了超过 5000 盏智能灯具。',
 328),
('从 0 到 1 搭建个人博客：我的全栈之路',
 'https://picsum.photos/seed/blog/600/400',
 '代码诗人',
 '技术栈选择：\n- 前端：Next.js 15 + TailwindCSS\n- 后端：Node.js + Express\n- 数据库：PostgreSQL',
 256),
('深秋秘境：徒步香格里拉三天两夜',
 'https://picsum.photos/seed/shangri/600/400',
 '山野探路人',
 '海拔 3300 米，温度 2°C，金黄色的高山草甸延伸到雪山脚下。\n\nDay 1: 独克宗古城 → 纳帕海\nDay 2: 普达措国家公园徒步 18km',
 412),
('一碗好咖啡的秘密：手冲参数全解析',
 'https://picsum.photos/seed/coffee/600/400',
 '豆子观察员',
 '推荐参数：\n- 水温：92°C\n- 粉水比：1:16\n- 研磨：中细（细砂糖）\n- 总时长：2 分 30 秒',
 189),
('城市里的森林：探访 5 个超棒的城市公园',
 'https://picsum.photos/seed/park/600/400',
 '散步爱好者',
 '值得专程到访的 5 个城市公园：\n1. 纽约中央公园\n2. 东京上野公园\n3. 伦敦海德公园\n4. 北京奥森公园\n5. 上海世纪公园',
 145),
('读完 50 本书后，我的书单推荐',
 'https://picsum.photos/seed/book/600/400',
 '文字收集者',
 '今年读了 50 本书，精选 8 本：\n《深度工作》—— Cal Newport\n《蛤蟆先生去看心理医生》—— Robert de Board\n《置身事内》—— 兰小欢',
 520),
('在家也能拍大片：手机摄影技巧 20 条',
 'https://picsum.photos/seed/photo/600/400',
 '光影记录者',
 '好照片不一定要好相机。用好这 20 条技巧：\n1. 善用自然光\n2. 构图遵循三分法\n3. 学会利用前景',
 367),
('极简主义生活：我扔掉了 1000 件物品',
 'https://picsum.photos/seed/minimal/600/400',
 '减法实践者',
 '三个月前，我决定开始极简生活。从衣柜到厨房，从电子文件到社交关系。\n\n极简不是贫瘠，而是把空间留给真正重要的东西。',
 298);

## 2026-12-03 登录注册：扩展密码字段以存储 scrypt 哈希
```sql
ALTER TABLE yangzihan_user MODIFY password_hash VARCHAR(255) NOT NULL;
```

## 2026-12-07 补充用户测试数据至 8 条
```sql
INSERT INTO yangzihan_user (username, nickname, bio, followers, following, password_hash, role) VALUES
('music_lover', '音乐旅人', '听歌、旅行，记录生活里的小确幸', 3200, 180,
 'scrypt$d5df66d8e7d29792a084470be02a9e11$a43a5f67d2256963cacf2e4abf0f3ac0e7be55da73ce606fe97505df1c7548864c6c199ddef366a18555b9c66e13b97d9f800d72ffe699d5c7b7a8d9351d8bb4', 'user'),
('movie_fan', '光影收藏家', '电影与摄影爱好者，每周一部好片', 7600, 95,
 'scrypt$d5df66d8e7d29792a084470be02a9e11$a43a5f67d2256963cacf2e4abf0f3ac0e7be55da73ce606fe97505df1c7548864c6c199ddef366a18555b9c66e13b97d9f800d72ffe699d5c7b7a8d9351d8bb4', 'user'),
('city_foodie', '城市觅食记', '探店、做饭，分享城市里的烟火气', 12800, 230,
 'scrypt$d5df66d8e7d29792a084470be02a9e11$a43a5f67d2256963cacf2e4abf0f3ac0e7be55da73ce606fe97505df1c7548864c6c199ddef366a18555b9c66e13b97d9f800d72ffe699d5c7b7a8d9351d8bb4', 'user');
```

## 2026-12-10 补充热搜「科技」「娱乐」分类测试数据，修复前端对应页签为空
```sql
INSERT INTO yangzihan_hot (rank_num, title, hot_value, category, tag) VALUES
(12, 'DeepSeek-V4 正式开源', 158234, '科技', 'AI'),
(13, '2nm 芯片工艺取得突破', 134521, '科技', '半导体'),
(14, 'SpaceX 星舰完成第七次试飞', 128905, '科技', '航天'),
(15, 'WebGPU 全面支持浏览器原生 GPU 加速', 115678, '科技', '前端'),
(16, '量子计算首次实现实用化', 98432, '科技', '量子'),
(17, '鸿蒙 6.0 正式发布', 92145, '科技', '操作系统'),
(18, 'Rust 连续 11 年成最受欢迎编程语言', 87234, '科技', '编程'),
(19, 'AI 生成式内容监管新规出台', 76543, '科技', '政策'),
(20, '周杰伦演唱会加场', 326540, '娱乐', '音乐'),
(21, '肖战安全带下车这段', 239806, '娱乐', '影视'),
(22, '厉娜明显不高兴了', 239706, '娱乐', '综艺'),
(23, '当校门开卖纸质短剧', 237461, '娱乐', '短剧'),
(24, '东北老丈人大坑全村围观', 237540, '娱乐', '搞笑'),
(25, '徐璐身材', 234454, '娱乐', '明星'),
(26, '暑期档电影票房破百亿', 215430, '娱乐', '影视'),
(27, '《乘风破浪》新一季阵容官宣', 208765, '娱乐', '综艺');
```



## 2026-12-10 新增收藏夹表 yangzihan_favorite
CREATE TABLE IF NOT EXISTS yangzihan_favorite (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  post_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_user_post (user_id, post_id),
  KEY idx_post_id (post_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

## 2026-12-10 新增草稿箱表 yangzihan_draft
CREATE TABLE IF NOT EXISTS yangzihan_draft (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  content VARCHAR(500) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

## 2026-12-10 收藏夹测试数据（用户 1 收藏 post_id 1-8，用户 2 收藏 1/3/5/8）
INSERT IGNORE INTO yangzihan_favorite (user_id, post_id) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7), (1, 8),
(2, 1), (2, 3), (2, 5), (2, 8);

## 2026-12-10 草稿箱测试数据（用户 1 的 8 条草稿）
INSERT INTO yangzihan_draft (user_id, content, created_at, updated_at) VALUES
(1, '今晚要去吃火锅！约了几个朋友，希望排队不要太恐怖 🥘', DATE_SUB(NOW(), INTERVAL 1 HOUR), DATE_SUB(NOW(), INTERVAL 65 MINUTE)),
(1, '今天在学校图书馆偶然翻到一本旧书，扉页的笔记写得很用心，不知道前主人是谁。', DATE_SUB(NOW(), INTERVAL 2 HOUR), DATE_SUB(NOW(), INTERVAL 115 MINUTE)),
(1, '写了一半的课程设计报告，明天要交了……今晚必须熬夜搞定', DATE_SUB(NOW(), INTERVAL 3 HOUR), DATE_SUB(NOW(), INTERVAL 170 MINUTE)),
(1, '新买的键盘终于到了，茶轴手感比之前的薄膜键盘好太多，强烈推荐！', DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1445 MINUTE)),
(1, '周末想去郊区露营，有没有朋友推荐一下北京周边的好地方？', DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2885 MINUTE)),
(1, '在 B 站刷到了一个超棒的前端教程，分享给大家：讲 CSS Grid 讲得特别清楚', DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 4325 MINUTE)),
(1, '突然想起一个好点子，微博加个「每日一句话」的功能会不会很有意思？', DATE_SUB(NOW(), INTERVAL 4 DAY), DATE_SUB(NOW(), INTERVAL 5765 MINUTE)),
(1, '期末复习中……数据结构 + 操作系统 + 计算机组成原理三连跪预警 💀', DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 7205 MINUTE));

## 2026-12-14 补齐热搜「生活」「ACG」「同城」分类测试数据（各 8 条，配合前端分类栏目）
INSERT INTO yangzihan_hot (rank_num, title, hot_value, category, tag) VALUES
(28, '周末去哪儿：城郊露营地图更新', 210340, '生活', '攻略'),
(29, '秋冬换季护肤指南', 198220, '生活', '健康'),
(30, '一线城市租房新规落地', 187650, '生活', '政策'),
(31, '家庭收纳的 10 个小技巧', 176900, '生活', '家居'),
(32, '早餐店老板的十年坚持', 165430, '生活', '人物'),
(33, '城市夜跑路线推荐', 154320, '生活', '运动'),
(34, '旧衣改造走红网络', 143210, '生活', '环保'),
(35, '打工人午休神器测评', 132100, '生活', '职场'),
(36, '国创动画《山海行》定档', 268450, 'ACG', '动画'),
(37, '原神新版本前瞻直播', 255320, 'ACG', '游戏'),
(38, '漫展现场人气爆棚', 241200, 'ACG', '漫展'),
(39, '年度最佳游戏提名公布', 228760, 'ACG', '游戏'),
(40, '经典番剧重置版开播', 215430, 'ACG', '番剧'),
(41, '国漫电影票房破十亿', 204320, 'ACG', '电影'),
(42, '配音演员见面会门票秒空', 192310, 'ACG', '活动'),
(43, '独立游戏开发者大会召开', 181200, 'ACG', '游戏'),
(44, '本地马拉松报名开启', 189760, '同城', '赛事'),
(45, '地铁新线路今日开通', 178640, '同城', '交通'),
(46, '老城区改造焕新颜', 167530, '同城', '城市'),
(47, '周末市集人气火爆', 156420, '同城', '活动'),
(48, '社区食堂开业受好评', 145310, '同城', '民生'),
(49, '城市音乐节点亮夜空', 134200, '同城', '演出'),
(50, '新开的图书馆成打卡地', 123090, '同城', '文化'),
(51, '共享单车停放新规实施', 111980, '同城', '交通');
