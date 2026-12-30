同岛互动候选 · 2026-11-18
同岛同步恢复节奏已优化；四个隔离的本地身份完成准备和合作接力6/6，短暂故障自动恢复与服务重启持久性已验证。

478项测试、TypeScript和完整构建通过。四个隔离本地身份通过实际页面准备、WASD与E完成6/6，贡献2、2、1、1。第五位已获邀请的成员在满员时被拒绝；角色和结算未被挤掉。
短暂故障响应后自动恢复位置同步，角色未回起点；伙伴看到了恢复后的挥手。重启后接力结果和四份个人档案保持原样。

边界：受控本地身份不代表真实线上登录。四页面同机载入时第三页出现20秒着色器超时，暂停既有画面后成功；仍有短暂503记录，不能声称网络稳定性或性能验收完成。
原公开站和全部旧候选/体验包保留；本轮没有改动单人r3体验包。

源码：explorer/dist/presence-client.mjs、explorer/dist/hall-island-ui.mjs；新增测试explorer/tests/presence-pacing.test.mjs。
检查：npm test；node node_modules/typescript/bin/tsc --noEmit；npm run build。
本地服务：node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js dev --config dist/server/wrangler.json --local --persist-to .wrangler/state --ip 127.0.0.1 --port 8898 --inspector-port 0
数据库保留在本候选.wrangler/state。迁移账本已经应用0000–0004，不要手工重放SQL。node_modules为本工作区既有依赖的连接；依赖清单未改变。
详细证据：../../outputs/presence-flow-review-20261118.json
下一步：优先解决同机多页面在着色器准备时的资源争用，保留有界超时和现有回退；然后核对发布资源清单，验收真实平台登录、跨设备和四位真实玩家。暂不接入新宠物，原公开站保留。
