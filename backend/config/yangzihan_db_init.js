// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-11-23 | 大模型：Claude
async function yangzihan_initTables() {
  const pool = require('./db').yangzihan_getPool();

  const createNews = `
    CREATE TABLE IF NOT EXISTS yangzihan_news (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      summary VARCHAR(500),
      content TEXT,
      source VARCHAR(100),
      category VARCHAR(50) DEFAULT '科技',
      views INT DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`;

  const createArticle = `
    CREATE TABLE IF NOT EXISTS yangzihan_article (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      cover VARCHAR(500),
      author VARCHAR(100),
      content TEXT,
      likes INT DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`;

  await pool.query(createNews);
  await pool.query(createArticle);
  console.log('[DB] Tables ready');

  const [newsCount] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_news');
  if (newsCount[0].c === 0) {
    const seedNews = `
      INSERT INTO yangzihan_news (title, summary, content, source, category, views) VALUES
      ('DeepSeek-V4 模型正式开源，性能挑战 GPT-5',
       '国产大模型 DeepSeek-V4 今日宣布开源，在多项基准测试中追平 GPT-5 水平，引发全球 AI 社区热议。',
       '2026 年 11 月 20 日，DeepSeek 团队正式发布 DeepSeek-V4 开源版本。该模型在 MMLU、HumanEval、MATH 等主流基准测试中，多项指标追平或超越 GPT-5。DeepSeek 表示，此举旨在推动全球 AI 技术的普惠发展，加速创新落地。模型权重、训练方法及推理优化细节已全部公开在 GitHub。',
       '36 氪', '大模型', 12580),
      ('2nm 芯片工艺取得突破，Intel 公布全新架构路线图',
       'Intel 展示了 2nm 工艺制程的最新进展，功耗较 3nm 降低 30%，性能提升 20%。',
       'Intel 在 2026 年制程技术峰会上公布了 2nm 工艺的最新突破。官方数据显示，相比目前量产的 3nm，2nm 工艺在同等性能下功耗降低 30%，同功耗下性能提升 20%。Intel 预计 2027 年下半年启动量产，率先用于新一代酷睿 Ultra 处理器。',
       'CSDN', '半导体', 8930),
      ('WebGPU 全面支持：浏览器进入原生 GPU 加速时代',
       'Chrome、Edge、Safari 最新版本均已默认开启 WebGPU，前端开发者可以直接调用 GPU 进行计算。',
       '随着三大浏览器相继在稳定版中默认开启 WebGPU 支持，Web 前端正式迈入原生 GPU 加速时代。WebGPU 允许 JavaScript 直接与 GPU 交互，实现高性能图形渲染和通用 GPU 计算。Three.js、Babylon.js 等主流库已第一时间适配。',
       '掘金', '前端', 15620),
      ('量子计算首次实现实用化：1000 量子比特原型机亮相',
       'IBM 公布 1000 量子比特原型机，成功完成首个具有实用价值的分子模拟任务。',
       'IBM 今日在年度量子计算大会上展示了 1000 量子比特的 Condor 原型机，并公布了首个实用化成果——成功模拟了一种抗癌候选药物分子的结构。业内专家认为，这标志着量子计算从实验室研究走向实际应用的转折点。',
       'InfoQ', '量子计算', 6540),
      ('鸿蒙 6.0 发布：全场景 AI 原生操作系统上线',
       '华为发布鸿蒙 6.0，内置全场景 AI 智能体，覆盖手机、平板、汽车、穿戴等 200+ 设备形态。',
       '2026 年 11 月 18 日，华为开发者大会正式发布 HarmonyOS NEXT 6.0。新系统以 AI 原生为核心设计，内置智能体框架，可根据用户意图跨设备调度能力。截至目前，鸿蒙生态设备已突破 20 亿台。',
       '澎湃新闻', '操作系统', 23450),
      ('Rust 成为最受欢迎编程语言，Python 蝉联第一',
       'Stack Overflow 2026 开发者调查：Rust 连续 11 年最受喜爱，Python 使用率保持第一。',
       'Stack Overflow 公布 2026 年度开发者调查结果。Rust 连续 11 年蝉联"最受喜爱编程语言"榜首；Python 以 48.7% 的使用率保持第一；TypeScript 首次超越 Java 进入前三。调查覆盖了全球 12,000+ 名开发者。',
       'SegmentFault', '编程语言', 18230),
      ('SpaceX 星舰完成第七次试飞，回收技术再升级',
       '星舰第七次试飞成功，一级助推器实现精准海上回收，二级飞船首次完成轨道加油测试。',
       'SpaceX 于 11 月 22 日成功完成星舰第七次综合试飞。本次试飞亮点包括：一级助推器实现前所未有的精准海上回收，误差控制在 5 米以内；二级飞船首次在太空中完成与货运飞船的对接和轨道加油测试。',
       '科技日报', '航天', 9870),
      ('AI 生成式内容监管新规出台：2027 年 1 月正式实施',
       '国家网信办发布生成式 AI 内容管理新规，明确标注要求、责任主体及违规处罚细则。',
       '国家互联网信息办公室近日正式发布《生成式人工智能服务管理规定（修订版）》，自 2027 年 1 月 1 日起实施。新规要求 AI 生成内容必须添加可识别水印，明确了服务提供者、模型开发者、内容发布者三方责任。',
       '新华网', '政策法规', 11200)
    `;
    await pool.query(seedNews);
    console.log('[DB] Seed: 8 news rows inserted');
  }

  const [artCount] = await pool.query('SELECT COUNT(*) AS c FROM yangzihan_article');
  if (artCount[0].c === 0) {
    const seedArticle = `
      INSERT INTO yangzihan_article (title, cover, author, content, likes) VALUES
      ('赛博朋克之夜：上海外滩光影秀回顾',
       'https://picsum.photos/seed/shanghai/600/400',
       '夜行者',
       '11 月的上海外滩迎来年度光影秀，赛博朋克主题的灯光效果让黄浦江畔焕然一新。全息投影、激光光束与经典建筑的完美融合，吸引了数十万游客驻足观赏。本文带你回顾这场视觉盛宴的精彩瞬间。

从南京路到北外滩，3 公里的江岸上布设了超过 5000 盏智能灯具，配合实时动作捕捉系统，让整座建筑群仿佛活了起来。',
       328),
      ('从 0 到 1 搭建个人博客：我的全栈之路',
       'https://picsum.photos/seed/blog/600/400',
       '代码诗人',
       '作为一名前端工程师，我一直想拥有自己的博客。从选择技术栈到部署上线，花了整整一个月。本文记录了整个过程中的思考和踩坑。

技术栈选择：
- 前端：Next.js 15 + TailwindCSS
- 后端：Node.js + Express
- 数据库：PostgreSQL
- 部署：Vercel + Docker',
       256),
      ('深秋秘境：徒步香格里拉三天两夜',
       'https://picsum.photos/seed/shangri/600/400',
       '山野探路人',
       '海拔 3300 米，温度 2°C，金黄色的高山草甸延伸到雪山脚下。这是我第三次来到香格里拉，但每一次都被它的美震撼。

Day 1: 独克宗古城 → 纳帕海
Day 2: 普达措国家公园徒步 18km
Day 3: 松赞林寺 + 返回',
       412),
      ('一碗好咖啡的秘密：手冲参数全解析',
       'https://picsum.photos/seed/coffee/600/400',
       '豆子观察员',
       '水温、粉水比、研磨度、注水节奏——手冲咖啡的变量太多了。经过 100 多杯的练习，我终于找到了适合自己口味的参数组合。

推荐参数：
- 水温：92°C
- 粉水比：1:16
- 研磨：中细（细砂糖）
- 总时长：2 分 30 秒',
       189),
      ('城市里的森林：探访 5 个超棒的城市公园',
       'https://picsum.photos/seed/park/600/400',
       '散步爱好者',
       '钢筋水泥中的绿洲，这 5 个城市公园值得你专门跑一趟：
1. 纽约中央公园
2. 东京上野公园
3. 伦敦海德公园
4. 北京奥森公园
5. 上海世纪公园',
       145),
      ('读完 50 本书后，我的书单推荐',
       'https://picsum.photos/seed/book/600/400',
       '文字收集者',
       '今年读了 50 本书，从技术到哲学，从小说到传记。下面是我精选的 8 本，每一本都让我有所收获。

《深度工作》—— Cal Newport
《蛤蟆先生去看心理医生》—— Robert de Board
《置身事内》—— 兰小欢',
       520),
      ('在家也能拍大片：手机摄影技巧 20 条',
       'https://picsum.photos/seed/photo/600/400',
       '光影记录者',
       '好照片不一定要好相机。用好这 20 条技巧，手机也能拍出大片质感。

1. 善用自然光
2. 构图遵循三分法
3. 学会利用前景
4. 调低曝光让天空不过曝',
       367),
      ('极简主义生活：我扔掉了 1000 件物品',
       'https://picsum.photos/seed/minimal/600/400',
       '减法实践者',
       '三个月前，我决定开始极简生活。从衣柜到厨房，从电子文件到社交关系，逐一审视。扔掉了 1000 多件物品后，生活反而更充实了。

极简不是贫瘠，而是把空间和注意力留给真正重要的东西。',
       298)
    `;
    await pool.query(seedArticle);
    console.log('[DB] Seed: 8 articles rows inserted');
  }
}

module.exports = { yangzihan_initTables };
