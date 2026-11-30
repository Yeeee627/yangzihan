USE yangzihan_weibo;
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE yangzihan_comment;
TRUNCATE TABLE yangzihan_post;
TRUNCATE TABLE yangzihan_user;
TRUNCATE TABLE yangzihan_hot;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO yangzihan_user (username, nickname, avatar_url, bio, followers, following) VALUES
('tech_zhang',  '张小科', '', '科技博主 | 每天分享 AI 前沿动态', 12800, 320),
('design_li',   '李设计', '', 'UI/UX 设计师 | 相信好设计改变生活', 8920, 156),
('food_wang',   '王美食', '', '探店达人 | 用镜头记录烟火气', 25600, 89),
('travel_chen', '陈远方', '', '旅行博主 | 已走过 23 个省份', 45100, 210),
('book_lin',    '林读书', '', '独立书评人 | 一年读 100 本书', 6780, 430),
('sport_zhao',  '赵运动', '', '健身教练 | 带你科学撸铁', 15300, 120),
('music_sun',   '孙音乐', '', '独立音乐人 | 词曲编唱一人包', 9450, 67),
('pet_xu',      '许喵星', '', '猫奴 | 家里三只主子的铲屎官', 32100, 45);

INSERT INTO yangzihan_post (user_id, content, image_urls, likes, reposts, comments_count, views, is_pinned, created_at) VALUES
(1, '刚刚试用了 DeepSeek-V4，推理速度比上一代快了 3 倍！而且中文理解能力真的绝，写代码、做数学题都不在话下。国产大模型这波真的站起来了', NULL, 3421, 512, 128, 25800, 1, NOW() - INTERVAL 2 HOUR),
(2, '做 UI 的第 8 年，越来越觉得少即是多。今天给客户改的第 17 版方案，终于把多余的装饰全砍了，只留下最核心的信息。设计不是堆砌，是取舍。', NULL, 1876, 234, 89, 12400, 0, NOW() - INTERVAL 5 HOUR),
(3, '巷子里藏了 20 年的苍蝇馆子，今天终于吃到了！老板是地道的老成都，一碗红油抄手端上来，辣得我眼泪直流但停不下来。地址就不告诉你们了，怕排队', NULL, 5632, 892, 312, 45600, 0, NOW() - INTERVAL 8 HOUR),
(4, '在香格里拉的第 3 天，清晨 6 点爬上松赞林寺的金顶，看着阳光一点点洒在草原上，远处的梅里雪山还顶着皑皑白雪。这一刻觉得，所有的奔波都值了。', NULL, 8921, 1203, 456, 67800, 0, NOW() - INTERVAL 1 DAY),
(5, '今年读完的第 87 本书《人类简史》，第四次重读了。每次读都有新的感悟——我们以为自己在创造历史，其实只是历史长河中的一粒尘埃。推荐给所有喜欢思考的朋友。', NULL, 654, 78, 45, 3400, 0, NOW() - INTERVAL 1 DAY),
(6, '新手健身最容易踩的 5 个坑：1.上来就大重量容易受伤 2.只练胸不练背体态会崩 3.忽视拉伸肌肉紧张 4.熬夜加不控制饮食练了白练 5.三天打鱼两天晒网没有效果。记住：健身是一辈子的事。', NULL, 2341, 678, 234, 18900, 0, NOW() - INTERVAL 2 DAY),
(7, '新歌写完了！历时 3 个月，改了 27 版歌词，终于录完了人声。先放个 demo 片段，完整版下周发布。感谢一直支持我的朋友们', NULL, 1432, 289, 167, 9800, 0, NOW() - INTERVAL 2 DAY),
(8, '我家大橘今天又胖了一圈...带它去称体重，18 斤！兽医说要减肥，可它看我的眼神好像在说你忍心吗。大家有没有给猫减肥的好办法？', NULL, 4521, 1023, 389, 38700, 0, NOW() - INTERVAL 3 DAY);

INSERT INTO yangzihan_comment (post_id, user_id, content, likes, created_at) VALUES
(1, 2, '同意！最近国产模型真的进步飞快，我也在用', 234, NOW() - INTERVAL 1 HOUR),
(1, 5, '写代码能力怎么样？能替代 Cursor 吗？', 156, NOW() - INTERVAL 1 HOUR),
(3, 4, '求地址！我下周要去成都', 892, NOW() - INTERVAL 7 HOUR),
(4, 1, '香格里拉真的太美了，我去年也去过', 445, NOW() - INTERVAL 20 HOUR),
(5, 2, '这本书我也读过，尤瓦尔赫拉利太牛了', 89, NOW() - INTERVAL 22 HOUR),
(6, 3, '作为健身小白，这条收藏了！', 567, NOW() - INTERVAL 1 DAY),
(7, 8, '期待！独立音乐加油', 234, NOW() - INTERVAL 1 DAY),
(8, 6, '减少零食加增加运动量，猫也得管住嘴迈开腿', 378, NOW() - INTERVAL 2 DAY);

INSERT INTO yangzihan_hot (rank_num, title, hot_value, category) VALUES
(1, 'DeepSeek-V4 模型正式开源', 985420, '科技'),
(2, '2nm 芯片工艺取得突破', 872340, '科技'),
(3, 'SpaceX 星舰第七次试飞成功', 765430, '国际'),
(4, '鸿蒙 6.0 全场景 AI 原生系统', 654320, '科技'),
(5, 'Rust 成最受欢迎编程语言', 543210, '科技'),
(6, 'AI 生成式内容监管新规出台', 432100, '政策'),
(7, '世界杯预选赛国足主场告捷', 321090, '体育'),
(8, '国产电影票房突破 50 亿', 210980, '娱乐'),
(9, '量子计算首次实现实用化', 198760, '科技'),
(10, 'WebGPU 全面支持浏览器', 187650, '科技');