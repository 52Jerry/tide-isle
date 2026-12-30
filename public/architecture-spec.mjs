// First-pass design brief. Reference numbers are suggestions, not recorded user selections.
export const ARCHITECTURE=Object.freeze({
 about:{name:'关于我住宅',number:'01',x:-7,z:-3.25,width:5.2,depth:4.7,height:6.2,floor:{w:4.8,d:4.4,corner:.32},entry:{x:-6.35,z:-.1},doorWidth:1.65,doorHeight:3.6,labelY:6.8,refs:['04-02','04-03','11-04'],intent:'冷白墙面、蓝灰金属坡屋顶；门窗有凹进，檐口与排水构件可读。'},
 work:{name:'作品展厅',number:'02',x:5.25,z:-4.05,width:6.8,depth:5.4,height:4.9,floor:{w:6.8,d:5.4,corner:.7},entry:{x:5.25,z:-.45},doorWidth:2.5,doorHeight:3.6,labelY:5.8,refs:['05-01','05-02','11-04'],intent:'轻薄圆角屋檐、通透展窗和真正可走入的中央入口；展墙沿后侧布置。'},
 garden:{name:'灵感花园',number:'03',x:5.7,z:4.5,width:5.8,depth:4.8,height:5.6,floor:{w:6.0,d:5.6,corner:1.25},entry:{x:5.7,z:7.4},doorWidth:3.1,doorHeight:3.65,labelY:6.1,refs:['06-03','10-02','13-02'],intent:'白色双拱花架、蓝紫花境；中央留出连续通道，座椅与花箱在两侧。'},
 lighthouse:{name:'灯塔海岸',number:'04',x:20,z:-2.5,width:6.0,depth:6.0,height:9.4,floor:{w:6,d:6,segments:64},entry:{x:20,z:.65},doorWidth:1.65,doorHeight:3.5,labelY:10.1,refs:['07-03','11-04'],intent:'冷白渐收塔身、蓝灰灯室与顶盖；加入细栏杆、门洞和环形檐口。'},
 grove:{name:'风车林地',number:'05',x:-19,z:1.5,width:5.4,depth:5.4,height:7.5,floor:{w:5.4,d:5.4,segments:48},entry:{x:-18.65,z:4.3},doorWidth:1.6,doorHeight:3.5,labelY:8.0,refs:['08-02','11-03'],intent:'白色圆筒塔楼、蓝灰锥形屋顶；木帆骨架有连接和稳定转动的中心。'},
 observatory:{name:'海风观星台',number:'06',x:0,z:-15,width:7.2,depth:6.4,height:6.2,floor:{w:7.2,d:6.4,corner:1.3},entry:{x:0,z:-11.35},doorWidth:1.7,doorHeight:3.5,labelY:6.8,refs:['09-02','09-03','11-04'],intent:'圆润白色底座与蓝灰开缝穹顶；望远镜、接缝与门洞有真实的尺度关系。'}
});
export const APPROACHES=Object.freeze([
 {key:'about',x:-6.35,z:-.2,w:2.5,d:2.6}, {key:'work',x:5.25,z:-.65,w:2.5,d:3.1},
 {key:'garden',x:5.7,z:6.3,w:2.6,d:4.5}, {key:'lighthouse',x:20,z:.3,w:2.3,d:2.8},
 {key:'grove',x:-18.65,z:3.7,w:2.2,d:2.5}, {key:'observatory',x:0,z:-11.8,w:2.4,d:3.0}
]);
export function entranceAt({x,z}){
 return APPROACHES.find(approach=>Math.abs(x-approach.x)<=approach.w/2&&Math.abs(z-approach.z)<=approach.d/2)?.key??null;
}
export const COAST_ROADSIDE_LAMPS=Object.freeze([[12.5,2.65],[17.3,-2.17]].map(Object.freeze));
export const SOUTH_PLAZA_LAMP=Object.freeze([-2.45,9.15]);
export const PLAZA_ROADSIDE_LAMPS=Object.freeze([
 ...[[-11,3],[-8,-7.7],[1,-8.8]].map(Object.freeze),
 SOUTH_PLAZA_LAMP,
]);
export const CONNECTORS=Object.freeze([
 {key:'about',points:[[-6.35,-1.2],[-6.35,.4],[-8.4,1.0],[-10.7,.65]],width:1.9},
 {key:'work',points:[[5.25,-1.75],[5.25,-.55],[7.5,-.15],[10.8,.4]],width:2.0},
 {key:'garden',points:[[5.7,6.8],[5.7,7.5],[4.8,7.0]],width:2.0},
 {key:'lighthouse',points:[[20,-.98],[20,.18],[20.24,1.40],[21.28,2.65]],width:2.1},
 {key:'grove',points:[[-18.65,2.8],[-18.65,4.5],[-16.8,3.6],[-16.0,.0]],width:1.9}
]);
export function keepsApproachesClear(x,z,radius=0){return APPROACHES.every(e=>Math.abs(x-e.x)>e.w/2+radius||Math.abs(z-e.z)>e.d/2+radius);}
export function modelObstacles(key){
 const s=ARCHITECTURE[key],at=o=>({...o,x:s.x+o.x,z:s.z+o.z});
 if(key==='about')return[{x:s.x,z:s.z,w:4.4,d:3.8}];
 if(key==='work')return[{x:0,z:-2.05,w:6.2,d:.2},{x:-3.0,z:0,w:.2,d:4.2},{x:3.0,z:0,w:.2,d:4.2},{x:-2.18,z:2.05,w:1.85,d:.12},{x:2.18,z:2.05,w:1.85,d:.12}].map(at);
 if(key==='garden')return[{x:-2.25,z:0,w:.7,d:2.6},{x:2.25,z:0,w:.7,d:2.6},...[-1.65,1.65].flatMap(x=>[-.95,.95].map(z=>({x,z,r:.10})))].map(at);
 if(key==='observatory')return[{x:0,z:-.3,r:2.05},{x:2.9,z:1.05,r:.58}].map(at);
 return[{x:s.x,z:s.z+(key==='observatory'?-.3:0),r:key==='observatory'?2.05:key==='lighthouse'?1.42:1.42}];
}
