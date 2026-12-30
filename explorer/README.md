# 潮汐岛 · Tide Isle

可以创建小动物、散步、抚摸和取球的三维宠物小岛，同时提供作品展示与探索小游戏。

当前版本 `0.43.12`。当前以电脑体验为主，优先完善原作品小岛 `/explore.html`，按用户要求暂缓新增宠物接入与账号发布。已上线的主页演示保留：可创建猫或狗、选择冷色毛色与性格，散步、呼唤、抚摸、坐下与取球；小屋保存本机档案并支持备份恢复。独立动物预览在 `/pet-studio.html`。

0.43.12修复关闭设置后立即前进时，延迟到达的弹窗关闭事件清空新按键的问题。打开弹窗、焦点离开场景与窗口失焦仍清空旧输入，关闭事件不再重复清空；保留上一版镜头取景修复。验证范围见 docs/verification-0.43.12.json。

0.43.11修复草坡侧面转身时第三人称镜头被遮挡挤近、裁掉人物头顶的问题：按镜头实际距离补偿视野，离开遮挡后恢复请求的取景。保留避障位置与原人物动作；名义视野独立于补偿结果，避免反馈放大。验证范围见 docs/verification-0.43.11.json。

0.43.10让树干、枝条逐渐收细，减少整齐截面的拼装感；树冠内部增加轻微的明暗层次，流畅模式也保留体积感。既有树位、叶片布局、碰撞和冷色方向保留。验证范围见 docs/verification-0.43.10.json。

0.43.9修复六处建筑基础与道路共面产生的深度条纹，保留真实行走高度；三十个有限桌面视角的像素归属检查及公开交互验收见任务 outputs/release-0.43.9.json。

0.43.8将占用道路、休息平台和建筑基础的野花、地被与乔灌木移回邻近草地，并按真实地形锚定花茎和草叶；保留全部野花、乔灌木数量与既有冷色材质，预留小游戏目标和海边互动位置。验证范围见 docs/verification-0.43.8.json。

0.43.7改善街道设施与地面的接触：七张长椅以四根独立椅脚适配实际地面，十二盏路灯按可见低表面落地，两个休息平台的绘制与行走共用真实三角形。海边长椅座面高度和互动保留，验证范围见 docs/verification-0.43.7.json。

0.43.6改善靠墙转身和开始散步时的镜头连续性：镜头提前避让，平滑移动后再次校验实际视线；人物展示自动转为跟随时平滑绕到身后并过渡视野。验证范围见 docs/verification-0.43.6.json。

0.43.5改善原探索岛的草地色彩和根部接触层次：环境明暗直接着色于真实地形，避免水平阴影贴片在坡地埋没或悬空；草地改为较清晰的冷绿纹理与缓慢空间变化。地形网格、行走与建筑布局保持，验证范围见 docs/verification-0.43.5.json。

0.43.4统一主环路、十字通道与连接路的显示和行走高度，消除可见路面上的悬空或下陷；全部铺砖改用统一的世界XZ坐标。主路的水平顶点与三角形数量保持，验证范围见 docs/verification-0.43.4.json。

0.43.3修复原探索页连接路的反向面、坡地掩埋及铺砖拉伸，让可见石路与行走高度使用同一套三角网格。原平面中的宽度、端点和横向轮廓保留，验证范围见 docs/verification-0.43.3.json。

0.43.2修复原角色急停、重新起步及倒退时的抬脚衔接，并让地面支撑采样复用真实鞋底轮廓。鞋子顶点、法线与UV保持相同，原有静态结构、本机存档和小游戏保留；验证范围见 docs/verification-0.43.2.json。

0.43.1单独修复原探索页的脚部接触阴影和慢速转身，保留公开版静态结构与本机存档。未发布的账号试验源码保存在原开发目录与Git历史中，本次不部署；发布依据见 docs/verification-0.43.1.json 和当前任务的发布记录。

完整路线见 [宠物小岛实施计划](docs/pet-island-plan.md)。账号、云端保存、每人的交友大厅和真实好友互访属于后续阶段。

## 本地运行

需要 Node.js 22 或更新版本，以及 Python 3（静态预览）。已生成的 dist 可直接静态预览或部署；修改源码、导入内容、运行构建与一致性检查前，先安装开发依赖。

```sh
npm ci
npm run build
npm run dev
npm test
npm run check
```

本地地址：`http://127.0.0.1:8766`。`dist/` 是可部署目录，`.openai/hosting.json` 保留已有 Sites 项目身份。

## 内容与素材

- `content/site.json`：个人品牌、介绍与作品的公开内容源文件（格式 `blue-isle-site-content` / schemaVersion 2）。修改后运行 `npm run content:build`，同步三维首页数据、阅读页、独立案例、搜索分享信息与站点地图。
- `templates/pet-island.html`、`templates/index.html`、`templates/architecture.html`、`scripts/content-build.mjs`：公开页面的模板与生成器。生成物不应手工改写；`npm run check` 会拒绝不同步的版本。
- `dist/content-model.mjs`：浏览器和发布工具共用的字段、网址与案例结构校验。
- `dist/content.html`：浏览器内的内容草稿编辑器；支持导入、导出、三套冷色品牌、作品排序和案例正文编辑。保存只影响本机草稿；`/explore.html?content=draft` 显式预览草稿，`/` 默认展示公开内容。
- `dist/architecture-spec.mjs`：六栋建筑的尺寸、入口与碰撞定义；设计顺序沿用平面图、建筑草图、独立模型、回到岛上检验。
- `source-assets/delivery/`：21 张材质图、天空图和 HDR 的独立交付源文件；`npm run build` 将它们生成到 `dist/assets/scene-pack.bin`，索引与 SHA256 记录在同目录 `scene-pack.json`。不要手改生成包；原有逻辑素材路径由加载器解析，并非独立的公开文件。
- `source-assets/`：未压缩来源，供重新生成交付资源；不在静态发布目录中。
- `scripts/optimize-assets.py`：使用 `authoring-requirements.txt` 中的 Pillow 从原图生成 512 像素材质与 WebP 封面。
- `scripts/optimize-hdr.mjs`：从原始 HDR 生成 256 × 128 的交付副本。它会解析生成结果，避免发布损坏文件。

## 内容交接

```sh
npm run content:import -- --dry-run 内容.json
npm run content:import -- 内容.json
npm test
npm run check
```

导入前验证整份配置和本地素材，并在 `content/backups/` 保留原配置。旧版介绍与作品 JSON 可以迁移；游戏存档与内容文件相互独立。内容示例见 `content/example.client.json`，操作说明见 [docs/client-guide.md](docs/client-guide.md)。

`python scripts/package-client.py --output ../../outputs/client-starter-0.42.0-release` 会生成新的客户起始目录和 ZIP，去除原 Sites 项目绑定与 Git 元数据，换成占位内容，在该目录重新生成并执行测试、检查。输出路径应在源码目录之外且尚未存在。它不会替客户创建或发布新的站点。

## 存档与故障处理

章节、风景印记、便笺、游戏纪录、已发现地点与画质偏好保存在浏览器。重玩不会清空已有收藏与徽章。设置中可导出存档、恢复存档和下载运行报告。存档格式为 `blue-isle-visitor-save` / schemaVersion 2（兼容第 1 版导出）；完整快照在原生数据库事务中提交，事务失败保留原快照，个人内容草稿不在游戏存档中。并发、迁移、通知与旧版本回退规则见 [docs/visitor-state.md](docs/visitor-state.md)。

三维启动对素材请求设置 7 秒截止时间；素材不可用时使用程序材质。整体启动超过 20 秒会显示重试与阅读入口。场景销毁会停止渲染并注销所拥有的 DOM 控制事件，重试使用新的画布。浏览器页面从往返缓存恢复时会重新启动场景。

## 探索游戏

章节、任务和六处印记的数据位于 `dist/adventure-data.mjs`。完成判定、重玩与存档转换由独立模型处理；场景层还会校验印记领取距离。新连路拼图支持确定编号地图、键盘操作与分享同图，三维加载失败时也能使用。维护与升级约定见 [docs/game-content.md](docs/game-content.md)。

## 验证与交付

`npm test` 验证存档兼容性、事务失败与取消、资产取消与超时、路线避障、落脚约束、追星终态和自动画质。`npm run check` 验证 JS 语法、本地链接与 5 MiB 场景资源预算。浏览器验证仍需覆盖真实路线、游戏、故障恢复、存档导入、键盘及不同屏幕尺寸；Node 测试不能证明这些界面全部正常。

商业验收范围见 [docs/commercial-readiness.json](docs/commercial-readiness.json)，发布步骤见 [docs/release.md](docs/release.md)，本阶段证据见 [docs/verification-0.14.0.json](docs/verification-0.14.0.json)，前两阶段证据保留在 `docs/verification-0.3.0.json` 和 `docs/verification-0.4.0.json`。

本轮界面与操作验收边界见 [docs/accessibility-review.md](docs/accessibility-review.md)，美术原则见 [docs/art-direction.md](docs/art-direction.md)。

启动、往返缓存与设计台恢复机制见 [docs/runtime-recovery.md](docs/runtime-recovery.md)。客户起始包的发布说明会替换为不含本站身份的版本。

本轮动作、衣料、镜头及性能采样范围见 [docs/motion-review.md](docs/motion-review.md)。

光影准备、旋转构件和本版测试边界见 [docs/shader-review.md](docs/shader-review.md)。

经典入口的源文件为 src/site-entry.js，构建生成 dist/site-entry.js（IIFE，独立于控制器和 Three.js）。不要直接修改生成后的入口。
