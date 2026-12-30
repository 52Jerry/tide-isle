import {getSiteContent,saveContentDraft,downloadContent,SITE_CONTENT,CONTENT_KEY} from './site-content.js?v=assets-v4312';
import {THEMES,MAX_WORKS,MAX_CONTENT_BYTES,contentURL,parseContentFile,validateContent} from './content-model.mjs?v=assets-v4312';
const $=id=>document.getElementById(id);
let working=validateContent(getSiteContent({draft:true})).content;
let autoTitle=working.meta.title.includes(working.brand.name)?working.meta.title.replaceAll(working.brand.name,'{{brand}}'):null;
const caseMemory=new WeakMap();
const get=path=>path.split('.').reduce((object,key)=>object?.[key],working);
function set(path,value){const keys=path.split('.'),last=keys.pop();keys.reduce((object,key)=>object[key],working)[last]=value;}

function field(parent,path,label,{max=2000,area=false,type='text',help='',options,join=false}={}){
  const wrap=document.createElement('div'),id='field-'+path.replaceAll('.','-'),caption=document.createElement('label');caption.htmlFor=id;caption.textContent=label;
  const input=document.createElement(options?'select':area?'textarea':'input');input.id=id;input.dataset.path=path;if(join)input.dataset.join='true';
  if(options)for(const [value,text]of Object.entries(options)){const option=document.createElement('option');option.value=value;option.textContent=text;input.append(option);}
  else if(area){input.rows=4;input.maxLength=max;}else{input.type=type;input.maxLength=max;}
  input.value=join?(get(path)||[]).join('，'):get(path)||'';wrap.append(caption,input);
  if(help){const hint=document.createElement('p');hint.className='field-help';hint.id=id+'-help';hint.textContent=help;input.setAttribute('aria-describedby',hint.id);wrap.append(hint);}
  parent.append(wrap);return input;
}
function section(parent,title){const node=document.createElement('section'),heading=document.createElement('h2');heading.textContent=title;node.append(heading);parent.append(node);return node;}
function button(text,action,className='secondary'){const node=document.createElement('button');node.type='button';node.className=className;node.textContent=text;node.addEventListener('click',action);return node;}
function focusField(input){if(!input)return;let parent=input.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}input.focus();}
function announce(message){$('editor-status').textContent=message;}
function renderBase(){
  $('brand-fields').replaceChildren();$('profile-fields').replaceChildren();
  const brand=section($('brand-fields'),'01 品牌与界面');
  field(brand,'brand.name','品牌名称',{max:24});field(brand,'brand.tagline','品牌短句',{max:60});field(brand,'brand.headline','首页主标题',{max:70});field(brand,'brand.intro','首页引言',{max:300,area:true});field(brand,'brand.theme','界面配色',{options:THEMES,help:'用于文字、按钮、弹窗和阅读页面的冷色配色。'});
  const metadata=document.createElement('details'),summary=document.createElement('summary');summary.textContent='搜索与分享信息';metadata.append(summary);
  field(metadata,'meta.title','网页标题',{max:100});field(metadata,'meta.description','网页说明',{max:300,area:true});field(metadata,'meta.origin','公开网站根地址',{max:300,type:'url',help:'例如 https://example.com。用于生成公开页面地址；托管项目仍由发布流程管理。'});brand.append(metadata);
  const profile=section($('profile-fields'),'02 关于与联系');field(profile,'profile.name','公开称呼',{max:30});field(profile,'profile.bio','介绍正文',{max:2000,area:true});field(profile,'contact.email','联系邮箱（可选）',{max:254,type:'email'});field(profile,'contact.url','联系页面（可选）',{max:2000,type:'url',help:'未填写时，访客界面不会显示联系入口。'});
}
function renderWorks(focusIndex=null){
  showErrors([]);
  const open=new Set([...document.querySelectorAll('.work-editor[open]')].map(e=>Number(e.dataset.workIndex)));
  $('work-fields').replaceChildren();$('work-count').textContent=`${working.works.length} / ${MAX_WORKS}`;$('add-work').disabled=working.works.length>=MAX_WORKS;
  working.works.forEach((work,i)=>{
    const p=`works.${i}`,card=document.createElement('details'),summary=document.createElement('summary');card.className='work-editor';card.dataset.workIndex=i;card.open=focusIndex===i||open.has(i)||i===0;summary.textContent=`${String(i+1).padStart(2,'0')} · ${work.title||'未命名作品'}`;card.append(summary);
    const tools=document.createElement('div');tools.className='work-tools';
    const workName=work.title||`作品 ${i+1}`;
    tools.append(button('上移',()=>{[working.works[i-1],working.works[i]]=[working.works[i],working.works[i-1]];renderWorks(i-1);preview();announce(`${workName}已移到第 ${i} 项。`);}),button('下移',()=>{[working.works[i+1],working.works[i]]=[working.works[i],working.works[i+1]];renderWorks(i+1);preview();announce(`${workName}已移到第 ${i+2} 项。`);}),button('移除作品',()=>{working.works.splice(i,1);renderWorks();preview();const next=document.querySelectorAll('.work-editor>summary')[Math.min(i,working.works.length-1)];(next||$('add-work')).focus();announce(`已移除${workName}，还剩 ${working.works.length} 件作品。`);},'remove-work'));
    [...tools.children].forEach(node=>node.setAttribute('aria-label',`${node.textContent}：${workName}`));
    tools.children[0].disabled=i===0;tools.children[1].disabled=i===working.works.length-1;card.append(tools);
    field(card,p+'.title','作品名称',{max:100});field(card,p+'.id','作品标识',{max:48,help:'用于独立案例的网址。使用小写字母、数字和短横线；发布后建议保持稳定。'});field(card,p+'.summary','作品简介',{max:800,area:true});field(card,p+'.type','类型 / 标签',{max:50});field(card,p+'.cover','封面图片链接（可选）',{max:2000,help:'可使用 https 图片网址，或 ./assets/ 下的站内图片。'});field(card,p+'.url','作品体验链接（可选）',{max:2000});field(card,p+'.linkLabel','体验链接按钮文字（可选）',{max:50});
    const toggleLabel=document.createElement('label'),toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=!!work.caseStudy;toggleLabel.className='case-toggle';toggleLabel.append(toggle,document.createTextNode('为这件作品生成独立案例页'));card.append(toggleLabel);
    toggle.addEventListener('change',()=>{if(toggle.checked)work.caseStudy=caseMemory.get(work)||{overview:'',role:'',stack:[],sections:[]};else{caseMemory.set(work,work.caseStudy);work.caseStudy=null;}renderWorks(i);preview();document.querySelector(toggle.checked?`[data-path="${p}.caseStudy.overview"]`:`.work-editor[data-work-index="${i}"] .case-toggle input`)?.focus();});
    if(work.caseStudy){
      const body=document.createElement('div');body.className='case-editor';field(body,p+'.caseStudy.overview','案例概述',{max:2000,area:true});field(body,p+'.caseStudy.role','参与范围（可选）',{max:120});field(body,p+'.caseStudy.stack','工具与技术（可选）',{max:500,join:true,help:'用逗号分隔，最多 12 项。'});
      work.caseStudy.sections.forEach((part,j)=>{const block=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=`案例第 ${j+1} 节`;block.append(legend);const base=p+`.caseStudy.sections.${j}`;field(block,base+'.title','小节标题',{max:100});field(block,base+'.text','小节正文',{max:4000,area:true});field(block,base+'.image','配图链接（可选）',{max:2000});field(block,base+'.alt','图片描述',{max:200,help:'配图时请填写，方便无法看图的访客。'});const remove=button('移除这一节',()=>{work.caseStudy.sections.splice(j,1);renderWorks(i);preview();const next=Math.min(j,work.caseStudy.sections.length-1);focusField(document.querySelector(next>=0?`[data-path="${p}.caseStudy.sections.${next}.title"]`:`.work-editor[data-work-index="${i}"] .add-case-section`));announce(`已移除${workName}的第 ${j+1} 节，还剩 ${work.caseStudy.sections.length} 节。`);});remove.setAttribute('aria-label',`移除${workName}的案例第 ${j+1} 节`);block.append(remove);body.append(block);});
      const addSection=button('＋ 添加案例小节',()=>{work.caseStudy.sections.push({title:'',text:'',image:'',alt:''});renderWorks(i);preview();focusField(document.querySelector(`[data-path="${p}.caseStudy.sections.${work.caseStudy.sections.length-1}.title"]`));announce(`已为${workName}添加第 ${work.caseStudy.sections.length} 节。`);},'secondary add-case-section');addSection.disabled=work.caseStudy.sections.length>=8;body.append(addSection);card.append(body);
    }
    $('work-fields').append(card);
  });
  if(focusIndex!==null)document.querySelector(`[data-path="works.${focusIndex}.title"]`)?.focus();
}
function preview(){
  document.documentElement.dataset.theme=Object.hasOwn(THEMES,working.brand.theme)?working.brand.theme:'ocean';$('preview-brand').textContent=working.brand.name;$('preview-tagline').textContent=working.brand.tagline;$('preview-name').textContent=working.profile.name+'的介绍';$('preview-bio').textContent=working.profile.bio;
  $('preview-works').replaceChildren(...working.works.map(work=>{
    const article=document.createElement('article');article.className='preview-work';
    const cover=contentURL(work.cover,{image:true});if(cover){const img=new Image();img.src=cover;img.alt=work.title;img.loading='lazy';img.referrerPolicy='no-referrer';article.append(img);}
    const heading=document.createElement('h3'),p=document.createElement('p');heading.textContent=work.title||'未命名作品';p.textContent=work.summary;article.append(heading,p);
    if(work.caseStudy){const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='展开案例预览';details.append(summary);const overview=document.createElement('p');overview.textContent=work.caseStudy.overview;details.append(overview);for(const part of work.caseStudy.sections){const h=document.createElement('h4'),body=document.createElement('p');h.textContent=part.title;body.textContent=part.text;details.append(h,body);}article.append(details,button('保存并预览案例 ↗',()=>{if(save())window.open('./project-preview.html?id='+encodeURIComponent(work.id),'_blank','noopener');}));}
    return article;
  }));
}
function showErrors(issues){
  document.querySelectorAll('[data-error-ids]').forEach(e=>{const owned=new Set(e.dataset.errorIds.split(' ')),remaining=(e.getAttribute('aria-describedby')||'').split(' ').filter(id=>id&&!owned.has(id));if(remaining.length)e.setAttribute('aria-describedby',remaining.join(' '));else e.removeAttribute('aria-describedby');e.removeAttribute('aria-invalid');delete e.dataset.errorIds;});$('editor-errors').replaceChildren();$('editor-errors').hidden=!issues.length;
  if(!issues.length)return;
  const lead=document.createElement('p');lead.textContent=`有 ${issues.length} 项需要完善，选择错误说明可跳到对应字段：`;const list=document.createElement('ul');let first=null;
  for(const [index,issue]of issues.entries()){let path=issue.path.replace(/\[(\d+)\]/g,'.$1'),field;while(path&&!field){field=document.querySelector(`[data-path="${path}"]`);path=path.includes('.')?path.slice(0,path.lastIndexOf('.')):'';}const li=document.createElement('li'),work=issue.path.match(/^works\[(\d+)\]/);li.id=`editor-error-${index}`;const text=(work?`作品 ${Number(work[1])+1} · `:'')+(field?.labels?.[0]?.textContent||'内容配置')+'：'+issue.message;if(field){field.setAttribute('aria-invalid','true');field.dataset.errorIds=[field.dataset.errorIds,li.id].filter(Boolean).join(' ');field.setAttribute('aria-describedby',[field.getAttribute('aria-describedby'),li.id].filter(Boolean).join(' '));first??=field;const link=document.createElement('a');link.href='#'+field.id;link.textContent=text;link.addEventListener('click',event=>{event.preventDefault();focusField(field);});li.append(link);}else li.textContent=text;list.append(li);}
  $('editor-errors').append(lead,list);
  if(first)focusField(first);else{$('editor-errors').tabIndex=-1;$('editor-errors').focus();}
}
function validated(){const result=validateContent(working);showErrors(result.errors);return result.valid?result.content:null;}
function save(){const value=validated();if(!value)return false;try{saveContentDraft(value);$('editor-status').textContent='已保存到当前浏览器。可打开小岛或案例预览；公开网站需重新生成并发布。';return true;}catch{$('editor-status').textContent='当前浏览器无法保存。你仍然可以导出内容配置。';return false;}}
function exportFile(){const value=validated();if(!value)return;try{downloadContent(value);$('editor-status').textContent='内容配置已导出，包含品牌、介绍、全部作品和案例正文。';}catch(error){$('editor-status').textContent=error.message;}}
$('content-form').addEventListener('input',event=>{const input=event.target;if(!input.dataset.path)return;if(input.dataset.path==='meta.title')autoTitle=null;set(input.dataset.path,input.dataset.join?input.value.split(/[,，\n]/).map(v=>v.trim()).filter(Boolean):input.value);if(input.dataset.path==='brand.name'&&autoTitle){working.meta.title=autoTitle.replaceAll('{{brand}}',input.value);document.querySelector('[data-path="meta.title"]').value=working.meta.title;}if(input.dataset.path.match(/^works\.\d+\.title$/)){const card=input.closest('.work-editor');card.querySelector('summary').textContent=`${String(Number(card.dataset.workIndex)+1).padStart(2,'0')} · ${input.value||'未命名作品'}`;}preview();});
$('content-form').addEventListener('submit',event=>{event.preventDefault();save();});
$('add-work').addEventListener('click',()=>{if(working.works.length>=MAX_WORKS)return;let number=working.works.length+1;while(working.works.some(w=>w.id==='project-'+number))number++;working.works.push({id:'project-'+number,title:'',summary:'',type:'',cover:'',url:'',linkLabel:'',caseStudy:null});renderWorks(working.works.length-1);preview();});
for(const id of ['export-content','export-content-bottom'])$(id).addEventListener('click',exportFile);
$('reset-content').textContent='恢复公开内容';
$('reset-content').addEventListener('click',()=>{working=structuredClone(SITE_CONTENT);autoTitle=working.meta.title.includes(working.brand.name)?working.meta.title.replaceAll(working.brand.name,'{{brand}}'):null;try{localStorage.removeItem(CONTENT_KEY)}catch{}renderBase();renderWorks();preview();showErrors([]);$('editor-status').textContent='已载入公开内容，并清除当前浏览器的内容草稿。';});
$('import-content').addEventListener('change',async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{if(file.size>MAX_CONTENT_BYTES)throw new Error('文件不能超过 1 MiB。图片请使用链接，单独交付原图。');const parsed=parseContentFile(JSON.parse(await file.text()),{defaults:SITE_CONTENT});working=parsed.content;autoTitle=working.meta.title.includes(working.brand.name)?working.meta.title.replaceAll(working.brand.name,'{{brand}}'):null;renderBase();renderWorks();preview();showErrors([]);$('editor-status').textContent=parsed.legacy?'已导入旧版内容，保存或导出时会升级为第 2 版配置。':'已载入内容配置。请检查预览；保存到本机后才会替换当前浏览器的草稿。';}
  catch(error){$('editor-status').textContent='导入未改变当前内容：'+(error instanceof SyntaxError?'JSON 格式不正确。':error.message);}
  finally{event.target.value='';}
});
renderBase();renderWorks();preview();
