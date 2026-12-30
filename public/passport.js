import {STAMPS,CHAPTERS} from './adventure-data.mjs?v=assets-v4312';
import {chapterStatus} from './journey-model.mjs?v=assets-v4312';
export async function createPassport({name,brand,state}){
 if(!STAMPS.every(stamp=>state.stamps.includes(stamp.id)))throw new Error('请先收齐六处风景印记。');
 await document.fonts.ready;
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=1720;const c=canvas.getContext('2d'),ink='#244d72',blue='#477fae',muted='#557b98';
 function label(text,x,y,size=28,color=ink,max=1120){c.font=`${size}px "Microsoft YaHei",system-ui,sans-serif`;c.fillStyle=color;let value=String(text);while(c.measureText(value).width>max&&value.length>1)value=Array.from(value).slice(0,-2).join('')+'…';c.fillText(value,x,y);}
 c.fillStyle='#edf5fb';c.fillRect(0,0,1280,1720);c.fillStyle='#fcfeff';c.beginPath();c.roundRect(55,55,1170,1610,34);c.fill();c.strokeStyle='#c4d9e9';c.lineWidth=2;c.stroke();
 label(brand,110,145,28,blue,1040);label('小岛漫游护照',110,255,66);label('六处风景，慢慢走完。',110,325,30,muted);label('旅行者 · '+name,110,403,26,ink,1020);
 c.strokeStyle='#d2e2ee';c.beginPath();c.moveTo(110,451);c.lineTo(1170,451);c.stroke();
 for(const [index,stamp]of STAMPS.entries()){
  const x=260+(index%3)*380,y=640+Math.floor(index/3)*350;c.strokeStyle='#81a8c8';c.fillStyle='#edf6fc';c.lineWidth=3;c.beginPath();c.arc(x,y,104,0,Math.PI*2);c.fill();c.stroke();c.save();c.translate(x-72,y-72);c.scale(6,6);c.strokeStyle=blue;c.lineWidth=1.35;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(stamp.icon));c.restore();
  c.textAlign='center';label(stamp.name,x,y+155,26,ink,330);label(String(stamp.number).padStart(2,'0')+' · '+stamp.place,x,y+198,21,muted,330);c.textAlign='left';
 }
 label('这趟漫游的徽章',110,1320,30);let offset=110;for(const chapter of CHAPTERS){const earned=chapterStatus(state,chapter.id).complete;label((earned?'✓ ':'○ ')+chapter.reward,offset,1385,25,earned?ink:muted,325);offset+=360;}
 label('风景已收藏，新的故事还会继续。',110,1505,27,ink);label('保存在你的设备里 · '+new Date().toLocaleDateString('zh-CN'),110,1570,22,muted);
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('护照生成失败')),'image/png'));
}
