import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import {pruneRuntimeChunks} from './prune-runtime.mjs';
const root=resolve(import.meta.dirname,'..'),source=resolve(root,'explorer');
// Copy only the retained frontend distribution, never its controlled-identity preview.
const build=spawnSync(process.execPath,['scripts/generate-content.mjs'],{cwd:source,stdio:'inherit',windowsHide:true});
if(build.status!==0)process.exit(build.status||1);
const check=spawnSync(process.execPath,['scripts/check-site.mjs'],{cwd:source,stdio:'inherit',windowsHide:true});
if(check.status!==0)process.exit(check.status||1);
await mkdir(resolve(root,'public'),{recursive:true});
for(const entry of await readdir(resolve(source,'dist')))await cp(resolve(source,'dist',entry),resolve(root,'public',entry),{recursive:true});
const runtimeManifest=JSON.parse(await readFile(resolve(source,'dist/runtime/manifest.json'),'utf8'));
const obsoleteChunks=await pruneRuntimeChunks(resolve(root,'public'),runtimeManifest);
if(obsoleteChunks.length)console.log(`Removed ${obsoleteChunks.length} obsolete generated runtime chunks.`);
// Keep a named asset for the application home route and the static entry point.
await cp(resolve(root,'public/index.html'),resolve(root,'public/pet-island.html'));
const privacy=resolve(root,'public/privacy.html');
const section='<section class="section"><h2>账号与云端漫游存档</h2><p>你可以保持访客身份，只在本机保存。选择登录后，网站通过 Sites 提供的 ChatGPT 登录确认身份；只有你同意保存或选择账号存档后，才会同步探索进度。</p><p>账号存档包含章节、印记、已发现地点、便笺、小游戏成绩与画质偏好，保存在网站的云端数据库中。网站保存平台分配的站内用户标识、随机公开标识和显示名称；不会保存 ChatGPT 密码或登录令牌，账号数据不会作为公开个人大厅展示。</p><p>本机访客记录与账号工作区分开。退出账号会回到访客记录，原账号的本机草稿仍可能保留在当前浏览器，供重新登录后恢复。公用电脑上使用完毕后，建议退出账号并通过浏览器设置清除本站数据。清除浏览器数据不会删除云端存档；可下载JSON文件备份。</p><p>遇到另一设备更新时，网站会暂停自动上传，让你选择使用哪份存档。当前版本没有账号存档自助删除入口。</p></section>';
const hallSection='<section class="section"><h2>个人大厅与邀请</h2><p>大厅默认仅对主人、已接受邀请的伙伴和主动串门的好友开放。创建大厅或接受邀请时，会保存大厅名称、简介、你专门填写的大厅称呼和访问资格；不会把你的探索存档或账号实名展示给其他访客。</p><p>大厅内的招呼和海风灯记录由已获准进入的伙伴共同查看。每份邀请7天内可用，最多接纳8位伙伴；撤销链接会阻止新访客加入，已加入的伙伴仍可访问。主人可以移出访客或重新允许访问；移出后，之前的招呼与已点亮的海风灯仍保留。</p><p>未启用大厅时，读取页面不会自动创建大厅。邀请链接由你自行选择复制和分享，网站不会代你向他人发送消息。</p></section>';
const friendSection='<section class="section"><h2>好友与串门</h2><p>只有在已获准进入的大厅，才能向这里的伙伴申请好友。双方都要先创建自己的大厅；好友列表只使用专门填写的大厅称呼，不展示账号实名、邮箱或探索存档。申请需由对方确认，网站不会自动同意，也不会向站外发送消息。</p><p>成为好友后，可以主动选择串门。站内数据库保存双方关系、申请状态、版本和更新时间，以及串门产生的大厅访问资格。解除好友后，凭好友身份获得的访问会结束；单独接受的邀请资格仍保留。主人重新允许来访时，会解除暂停并按原有资格恢复访问。原来仅凭好友身份来访的伙伴，在解除好友后可凭新邀请加入。主人移出的记录不会因重新加好友而清除。</p><p>每人最多32位好友，同时最多20份待处理申请；婉拒、撤回或解除后，24小时内不能再次申请。解除关系不会删除之前的招呼和点灯记录。</p></section>';
const strollSection='<section class="section"><h2>三维拾光点灯</h2><p>进入大厅的三维小岛后，碎光数量只保留在当前页面；重新载入会重新开始未完成的拾光。确认点亮的海风灯、点灯者的大厅称呼和挥手记录保存在大厅数据库中，由获准进入的伙伴共同查看。每天北京时间零点开始新一轮点灯，个人探索存档仍各自独立。</p></section>';
const presenceSection='<section class="section"><h2>同岛角色同步</h2><p>进入共享三维小岛后，网站会向同一大厅内获准访问的伙伴显示你的大厅称呼、角色位置、朝向、坐姿和挥手动作。每个小岛最多4位伙伴同时散步，位置约每0.5秒更新；同一账号在同一大厅仅保留一个可见角色。获准访问该大厅的伙伴在大厅页可以看到同岛人数和称呼。</p><p>离开场景会结束这次在线连接并清除位置。未继续更新的连接在12秒后不再向伙伴展示，过期位置会在后续入岛请求中清理。网站保留用于防止旧页面覆盖的连接版本；这些位置不会并入个人探索存档。主人暂停访问后，对方的在线角色会被移出。</p></section>';
const roundSection='<section class="section"><h2>海风接力</h2><p>已获准进入大厅的伙伴可以参加合作接力。网站保存每轮的开始与结束时间、结果、参与者的大厅称呼、准备状态和收集数量；同一大厅内有访问资格的伙伴可以查看。收取海风贝时，会根据最近同步的位置确认距离，不接收另行提交的位置作为收集依据。</p><p>每轮最多4位伙伴，开始后只允许已准备的参与者继续收集；掉线后可用原账号重新连接。结果保存在大厅数据库中，不写入个人漫游存档。等待准备超过5分钟或接力时间结束，会在下一次读取时确认结束。</p></section>';
const petSection='<section class="section"><h2>宠物账号档案</h2><p>访客宠物保存在当前浏览器。登录使用 Sites 的账号入口。点击「保存到账号」后，宠物名称、外观、性格、小屋名称、陪玩次数及首玩状态会保存在账号的独立云端档案里。账号本人可以在其他设备恢复它。</p><p>访客档案和账号档案分开。账号中的未同步修改保存在当前标签页，关闭标签页前可保存到账号或下载备份。遇到云端版本冲突时需要确认使用哪份。云端宠物档案目前没有自助删除入口。</p></section>';
const showcaseSection='<section class="section"><h2>大厅宠物展示</h2><p>主人确认发布后，系统在大厅记录宠物的名称、种类、毛色和性格。获准进入大厅的伙伴可以近看三维宠物，来访时的抚摸只在来访画面中播放。主人可以更新选择或取消展示。</p><p>宠物展示沿用大厅的访问资格。仅凭好友身份取得的访问在解除好友后结束，主人可管理已加入的访客。</p></section>';
await writeFile(privacy,(await readFile(privacy,'utf8')).replace('</main>',section+petSection+hallSection+showcaseSection+friendSection+strollSection+presenceSection+roundSection+'</main>'));
console.log('Prepared retained explorer assets for the account Worker.');
