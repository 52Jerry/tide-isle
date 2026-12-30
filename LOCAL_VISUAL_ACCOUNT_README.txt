人物与风景 + 账号大厅整合候选 · 2026-11-18
累计人物/场景精修已合并到新的账号大厅候选；本地受控身份双人实玩和服务重启持久性通过。单人体验包r2已加入坡面动作修复。

473项测试、TypeScript与完整Vinext构建通过。全新本地D1顺序应用0000–0004。两个受控身份通过原生界面保存各自存档；一份完整、一份空白。邀请后同岛实玩：互见走路/挥手，合作接力各3枚，6/6完成；服务重启后记录不变。

这是本地受控身份验证，不能代替真实线上登录或跨设备验证。公开站未改变。服务器、数据库结构和旧候选保持原样。
单人体验包（不含账号后台）：../../outputs/blue-isle-desktop-preview-20261118-r3.zip
验收报告：../../outputs/visual-account-integration-review-20261118.json

本地开发：npm test；node node_modules/typescript/bin/tsc --noEmit；npm run build。
已有本地数据库在.wrangler/state；不要重放已应用SQL。迁移辅助配置为.sites-runtime/local-migrations.json，Wrangler维护迁移账本。
生产形态本地预览：node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js dev --config dist/server/wrangler.json --local --persist-to .wrangler/state --ip 127.0.0.1 --port 8897 --inspector-port 0
访问/explore；受控测试身份仅用于回环测试，不对外部署。

先继续电脑端人物与场景的整体美术审阅；准备线上候选时核对生成资源清单，再验收真实平台登录、两个真实账号/跨设备和四人网络表现。宠物新接入暂缓，原公开站保留。

最终镜头补充：喷泉纳入避障，人物展示视角同时照顾身体上下范围，避免前景蓝球遮住衣服和腿。单人r3原生运行已复核；473/318项回归通过。
