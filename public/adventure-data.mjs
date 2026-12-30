import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
export const PLACE_GAMES={
  garden:{game:'memory',name:'翻牌找伙伴',description:'翻开八张卡片，找齐四对小伙伴。'},
  grove:{game:'route',name:'海风连路',description:'转动石路，连通两岸和三个蓝点。'},
  observatory:{game:'hunt',name:'雾汐追星星',description:'从小岛起点出发，沿路找到八颗星星。结束后回到挑战前的位置。'}
};
export const GARDEN_NOTES=[
 {id:'blank',title:'每天留十分钟的空白',text:'看看窗外，散一会儿步。不安排任务，让思绪慢慢落下来。'},
 {id:'on-the-way',title:'灵感常常藏在路上',text:'一片落叶、一块招牌、一朵云。随手记下来，也许下次就有了新故事。'},
 {id:'start',title:'先开始，再慢慢变好',text:'就像这座小岛。一个小想法，也值得认真搭建。'}
];
export const STAMPS=[
 {id:'about',name:'门廊的留白',place:'蓝白小屋',note:'看一看屋檐、窗边和门前的留白。一个小小的入口，也在邀请你慢下来。',icon:'M3 11L12 4L21 11M5 10V21H19V10M9 21V14H15V21'},
 {id:'work',name:'展窗里的想法',place:'作品展厅',note:'从入口望向展墙。空间里的作品和阅读页中的案例，是同一个想法的两种打开方式。',icon:'M4 5H20V21H4ZM8 5V2H16V5M8 10H16M8 14H16M8 18H16'},
 {id:'garden',name:'拱架下的蓝',place:'灵感花园',note:'注意一下拱架下的花和两侧留出的通路。灵感可以生长，脚步也要有自己的空间。',icon:'M5 21V10C5 0 19 0 19 10V21M2 21H22M12 21V12M8 15L12 18L16 14'},
 {id:'lighthouse',name:'海岸的方向',place:'灯塔海岸',note:'顺着灯塔望向远处的水面。今天先记住海岸的方向，把下一次散步留给未来。',icon:'M7 21L9 9H15L17 21M7 9H17V4H7ZM6 4H18M3 21H21M10 14H14'},
 {id:'grove',name:'让风带路',place:'风车林地',note:'停下来看看风车。它一直在缓慢转动，有时最好的路线，是再多绕一点点。',icon:'M8 21L10 12H14L16 21M12 11V2L17 5ZM12 11H22L19 16ZM12 11V21L7 18ZM12 11H2L5 6Z'},
 {id:'observatory',name:'抬高一点目光',place:'海风观星台',note:'白天的观星台也能看云。换个角度，熟悉的小岛会出现另一种轮廓。',icon:'M4 10L17 3L21 10L8 17ZM12 15V21M6 21H18M18 5L21 3'}
].map((stamp,index)=>({...stamp,number:index+1,target:{...ARCHITECTURE[stamp.id].entry}}));
const task=(id,title,text,extra={})=>({id,title,text,...extra});
export const CHAPTERS=[
 {id:'first-steps',number:'01',title:'初见小岛',description:'从介绍、作品与一张便笺开始，最后去海边坐一会儿。',reward:'小岛新朋友',tasks:[
  task('about','认识这座小岛','走到蓝白小屋，打开介绍。',{target:{...ARCHITECTURE.about.entry},place:'about'}),
  task('work','看一件作品','到展厅看看作品与创作过程。',{target:{...ARCHITECTURE.work.entry},place:'work'}),
  task('note','收好一条灵感','在花园挑一张便笺，收进漫游册。',{target:{...ARCHITECTURE.garden.entry},place:'garden'}),
  task('rest','坐下，看看海','走近海边长椅，点击“坐下看海”。',{target:{x:19.7,z:2.8}}),
  task('photo','留一张风景明信片','选择喜欢的镜头，保存当前风景。',{action:'photo'})
 ]},
 {id:'coast-stamps',number:'02',title:'六枚海风印记',description:'亲自走近六处建筑，观察它们并收下印记。集齐后，可以保存自己的漫游护照。',reward:'海风收藏家',tasks:STAMPS.map(s=>task('stamp:'+s.id,s.name,'走到'+s.place+'入口附近，观察并收下印记。',{stamp:s.id,place:s.id,target:s.target}))},
 {id:'island-games',number:'03',title:'海风游乐场',description:'追一圈星星，翻开小伙伴，再为小岛连出一条路。没有倒计时，可以慢慢想。',reward:'小岛游乐家',tasks:[
  task('game:hunt','收齐八颗星星','带雾汐散步，靠近星星即可收集。',{game:'hunt'}),
  task('game:memory','找齐四对伙伴','翻开卡片，记住它们的位置。',{game:'memory'}),
  task('game:route','连起一条海岸路','转动地块，连通起点、终点与三个蓝点。',{game:'route'})
 ]}
];
export const TASK_IDS=CHAPTERS.flatMap(c=>c.tasks.map(t=>t.id));
