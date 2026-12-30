import {prepareRuntime} from './runtime-build.mjs';
import {prepareSceneAssets} from './scene-assets-build.mjs';
import {renderPetIslandPlan} from './pet-island-plan.mjs';
import {ARCHITECTURE} from '../dist/architecture-spec.mjs';
import {RELEASE} from '../dist/release-info.js';
import {readFile,writeFile,mkdir,rename,unlink} from 'node:fs/promises';
import {resolve,dirname,relative,sep} from 'node:path';
import {parseContentFile,caseURL,contentFile} from '../dist/content-model.mjs';
export const ROOT=resolve(import.meta.dirname,'..');
const DIST=resolve(ROOT,'dist'),VERSION='assets-v4312';
export const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const local=(url,prefix='./')=>url.startsWith('./')?prefix+url.slice(2):url;
const paragraphs=value=>escape(value).split(/\n\s*\n/).map(p=>'<p>'+p.replaceAll('\n','<br>')+'</p>').join('');
const contactHTML=(content,prefix)=>content.contact.email||content.contact.url?`<section class="section contact-section" id="contact"><p class="eyebrow">保持联系</p><h2>一起聊聊新的想法。</h2><div class="link-row">${content.contact.email?`<a class="primary" href="mailto:${encodeURIComponent(content.contact.email)}">写封邮件 ↗</a>`:''}${content.contact.url?`<a href="${escape(local(content.contact.url,prefix))}" rel="noopener noreferrer" target="_blank">更多联系方式 ↗</a>`:''}</div></section>`:'';

export function renderPage(content,{title,description,body,file,cover='',noindex=false}){
  const prefix=file.includes('/')?'../':'./',url=content.meta.origin+'/'+file;
  const exhibition=prefix+'explore.html';
  const image=cover?new URL(cover,content.meta.origin+'/').href:'';
  return `<!doctype html><html lang="zh-CN" data-theme="${escape(content.brand.theme)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${escape(description)}">${noindex?'<meta name="robots" content="noindex,nofollow">':''}<meta name="theme-color" content="#f3f7fa"><title>${escape(title.includes(content.brand.name)?title:title+' · '+content.brand.name)}</title><link rel="canonical" href="${escape(url)}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${escape(url)}">${image?`<meta property="og:image" content="${escape(image)}"><meta name="twitter:card" content="summary_large_image">`:''}<link rel="icon" href="${prefix}favicon.svg"><link rel="stylesheet" href="${prefix}publication.css?v=${VERSION}"><link rel="stylesheet" href="${prefix}brand-theme.css?v=${VERSION}"></head><body><a class="skip" tabindex="0" href="#content">跳到内容</a><header><a class="publication-brand" href="${exhibition}"><b>${escape(content.brand.name)}</b><small>${escape(content.brand.tagline)}</small></a><nav aria-label="网站导航"><a href="${exhibition}">进入三维展览</a><a href="${prefix}read.html">阅读内容</a><a href="${prefix}architecture.html">建筑设计</a><a href="${prefix}">宠物小岛</a></nav></header><main id="content">${body}</main><footer><span>${escape(content.brand.name)} · 慢慢探索，认真创作。</span><nav><a href="${prefix}privacy.html">本机数据说明</a> · <a href="${prefix}credits.html">素材来源</a></nav></footer></body></html>\n`;
}

export function renderCase(content,work){
  const study=work.caseStudy;
  const body=`<a class="back-link" href="../read.html#works">← 返回作品展厅</a><div class="case-hero"><p class="eyebrow">${escape(work.type||'创作案例')}</p><h1>${escape(work.title)}</h1><p class="case-summary">${escape(work.summary)}</p><div class="case-actions">${work.url?`<a class="primary" href="${escape(local(work.url,'../'))}">${escape(work.linkLabel||'打开作品 ↗')}</a>`:''}<a href="#case-story">了解创作过程 ↓</a></div></div>${work.cover?`<figure class="case-cover"><img src="${escape(local(work.cover,'../'))}" alt="${escape(work.title)}的项目预览" width="1280" height="800" fetchpriority="high"></figure>`:''}<section id="case-story" class="section case-overview"><div><p class="eyebrow">项目概述</p><h2>从想法到体验。</h2>${paragraphs(study.overview)}</div><aside aria-label="项目参与范围与技术">${study.role?`<h3>参与范围</h3><p>${escape(study.role)}</p>`:''}${study.stack.length?`<h3>工具与技术</h3><div class="tags">${study.stack.map(t=>'<span>'+escape(t)+'</span>').join('')}</div>`:''}</aside></section><nav class="case-toc" aria-label="案例内容目录">${study.sections.map((s,i)=>`<a href="#section-${i+1}">${String(i+1).padStart(2,'0')} ${escape(s.title)}</a>`).join('')}</nav>${study.sections.map((s,i)=>`<section class="case-section" id="section-${i+1}"><div class="case-section-copy"><p class="eyebrow">${String(i+1).padStart(2,'0')} / 创作过程</p><h2>${escape(s.title)}</h2>${paragraphs(s.text)}</div>${s.image?`<figure><a href="${escape(local(s.image,'../'))}" target="_blank" rel="noopener"><img src="${escape(local(s.image,'../'))}" alt="${escape(s.alt)}" loading="lazy"></a><figcaption>${escape(s.alt)} · <a href="${escape(local(s.image,'../'))}" target="_blank" rel="noopener">打开原图 ↗</a></figcaption></figure>`:''}</section>`).join('')}<div class="case-ending"><h2>走进作品，亲自感受。</h2><div class="link-row">${work.url?`<a class="primary" href="${escape(local(work.url,'../'))}">${escape(work.linkLabel||'打开作品 ↗')}</a>`:''}<a href="../read.html#works">返回作品展厅</a></div></div>${contactHTML(content,'../')}`;
  return renderPage(content,{title:work.title,description:work.summary,body,file:`projects/${work.id}.html`,cover:work.cover});
}

export async function prepareContent(raw,{root=ROOT,includeRuntime=false}={}) {
  const {content}=parseContentFile(raw,{allowLegacy:false});
  const dist=resolve(root,'dist'),files=new Map();
  const layout=await readFile(resolve(dist,'design','island-plan.svg'),'utf-8');
  files.set('design/landmark-map.svg',layout
    .replace('width="1200" height="850" viewBox="0 0 1200 850"','width="780" height="650" viewBox="35 110 780 650"')
    .replace(/<text\b[^>]*>[^<]*<\/text>/g,'')
    .replace(/<circle\b[^>]*fill="#2876ca"[^>]*\/>/g,''));
  const works=content.works.map(work=>`<article class="work-card">${work.cover?`<a href="${escape(caseURL(work)||'#works')}"><img class="work-cover" src="${escape(work.cover)}" width="1280" height="800" loading="lazy" alt="${escape(work.title)}的项目预览"></a>`:''}<p class="eyebrow">${escape(work.type||'创作')}</p><h3>${escape(work.title)}</h3><p>${escape(work.summary)}</p><div class="link-row">${caseURL(work)?`<a class="primary" href="${escape(caseURL(work))}">${escape(work.caseStudy?'阅读完整案例 ↗':work.linkLabel||'打开作品 ↗')}</a>`:''}${work.caseStudy&&work.url?`<a href="${escape(work.url)}">${escape(work.linkLabel||'打开作品 ↗')}</a>`:''}</div></article>`).join('');
  const read=`<div class="hero"><p class="eyebrow">${escape(content.brand.tagline)}</p><h1>${escape(content.brand.headline)}</h1><p class="lead">${escape(content.brand.intro).replaceAll('\n','<br>')}</p><div class="link-row"><a class="primary" href="./explore.html">和雾汐一起出发 ↗</a><a href="#works">先看看作品</a></div></div><nav class="link-row" aria-label="内容目录"><a href="#about">关于小岛</a><a href="#works">作品展厅</a><a href="#garden">灵感花园</a>${content.contact.email||content.contact.url?'<a href="#contact">保持联系</a>':''}</nav><section class="section" id="about"><p class="eyebrow">01 关于小岛</p><h2>欢迎来到我的小岛。</h2><p class="bio">${escape(content.profile.bio)}</p></section><section class="section" id="works"><p class="eyebrow">02 作品展厅</p><h2>从一个想法，搭成可以体验的作品。</h2>${works||'<p>新的作品正在整理中。</p>'}</section><section class="section" id="garden"><p class="eyebrow">03 灵感花园</p><h2>给思绪留一点空白。</h2><div class="notes"><article class="note"><h3>每天留十分钟的空白</h3><p>看看窗外，散一会儿步。不安排任务，让思绪慢慢落下来。</p></article><article class="note"><h3>灵感常常藏在路上</h3><p>一片落叶、一块招牌、一朵云。随手记下来，也许下次就有了新故事。</p></article><article class="note"><h3>先开始，再慢慢变好</h3><p>就像这座小岛。一个小想法，也值得认真搭建。</p></article></div></section>${contactHTML(content,'./')}`;
  files.set('read.html',renderPage(content,{title:'小岛、作品与灵感',description:content.meta.description,body:read,file:'read.html',cover:content.works[0]?.cover}));
  for(const type of ['privacy','credits'])files.set(type+'.html',renderPage(content,{title:type==='privacy'?'本机数据说明':'素材与项目说明',description:type==='privacy'?'了解本机存档、内容草稿与风景下载的数据处理方式。':'了解材质、天空与渲染库的来源。',body:await readFile(resolve(root,'templates',type+'-body.html'),'utf-8'),file:type+'.html'}));
  for(const work of content.works)if(work.caseStudy)files.set('projects/'+work.id+'.html',renderCase(content,work));
  const headline=content.brand.headline,indexOfComma=headline.indexOf('，');
  const tokens={APP_RELEASE:RELEASE,TITLE:content.meta.title,DESCRIPTION:content.meta.description,ORIGIN:content.meta.origin,OG_IMAGE:content.works[0]?.cover?new URL(content.works[0].cover,content.meta.origin+'/').href:'',THEME:content.brand.theme,BRAND_NAME:content.brand.name,TAGLINE:content.brand.tagline,PROFILE_NAME:content.profile.name,HEADLINE_HTML:indexOfComma>=0?escape(headline.slice(0,indexOfComma+1))+'<br><span>'+escape(headline.slice(indexOfComma+1))+'</span>':escape(headline),INTRO_HTML:escape(content.brand.intro).replaceAll('\n','<br>')};
  for(const [file,template] of [['index.html','pet-island.html'],['explore.html','index.html']]){
    let page=await readFile(resolve(root,'templates',template),'utf-8');
    page=page.replace(/\{\{([A-Z_]+)\}\}/g,(_,key)=>{if(!Object.hasOwn(tokens,key))throw new Error('Unknown index template token: '+key);return key.endsWith('_HTML')?tokens[key]:escape(tokens[key]);});
    if(!tokens.OG_IMAGE)page=page.replace('<meta property="og:image" content="">','');
    if(file==='explore.html')page=page.replaceAll('href="'+content.meta.origin+'/"','href="'+content.meta.origin+'/explore.html"').replaceAll('content="'+content.meta.origin+'/"','content="'+content.meta.origin+'/explore.html"');
    files.set(file,page);
  }
  const descriptions=Object.entries(ARCHITECTURE).map(([id,s])=>`<details id="description-${escape(id)}"><summary>${escape(s.number+' '+s.name)}</summary><p>${escape(s.intent)}</p><dl><dt>外廓宽 × 深</dt><dd>${s.width} × ${s.depth} 场景单位</dd><dt>总高</dt><dd>${s.height} 场景单位</dd><dt>入口净宽</dt><dd>${s.doorWidth} 场景单位</dd><dt>通过净高</dt><dd>${s.doorHeight} 场景单位</dd><dt>中心位置（x, z）</dt><dd>${s.x}, ${s.z}</dd><dt>入口位置（x, z）</dt><dd>${s.entry.x}, ${s.entry.z}</dd></dl><a href="./design/${escape(id)}-sketch.svg">打开这栋建筑的图纸 ↗</a></details>`).join('');
  const studioTokens={BRAND_NAME:content.brand.name,THEME:content.brand.theme,APP_RELEASE:RELEASE,BUILDING_DESCRIPTIONS_HTML:descriptions};
  const studio=(await readFile(resolve(root,'templates/architecture.html'),'utf-8')).replace(/\{\{([A-Z_]+)\}\}/g,(_,key)=>{if(!Object.hasOwn(studioTokens,key))throw new Error('Unknown studio template token: '+key);return key.endsWith('_HTML')?studioTokens[key]:escape(studioTokens[key]);});
  files.set('architecture.html',studio);
  const styles=JSON.parse(await readFile(resolve(root,'templates/site-css.json'),'utf-8'));
  const sheets=await Promise.all(styles.map(file=>{if(!/^[a-z-]+\.css$/.test(file))throw new Error('Invalid CSS source');return readFile(resolve(dist,file),'utf-8')}));
  files.set('site.css','/* Generated from templates/site-css.json. */\n'+sheets.map(s=>s.replaceAll('\r\n','\n').replace(/@charset[^;]+;/g,'')).join('\n'));
  files.set('site-data.js','// Generated from content/site.json. Do not edit this file directly.\nexport const SITE_CONTENT = '+JSON.stringify(content,null,2)+';\n');
  const pages=['','explore.html','read.html','architecture.html','privacy.html','credits.html',...content.works.filter(w=>w.caseStudy).map(w=>'projects/'+w.id+'.html')];
  files.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+escape(content.meta.origin+'/'+p)+'</loc></url>').join('')+'</urlset>\n');
  files.set('robots.txt',`User-agent: *\nAllow: /\nDisallow: /content.html\nDisallow: /project-preview.html\nSitemap: ${content.meta.origin}/sitemap.xml\n`);
  for(const [file,body]of await prepareSceneAssets(root))files.set(file,body);
  files.set('design/pet-island-current-plan.svg',renderPetIslandPlan());
  if(includeRuntime)for(const [file,body]of await prepareRuntime({root,siteData:files.get('site-data.js')}))files.set(file,body);
  files.set('generated-content.json',JSON.stringify({schemaVersion:1,files:[...files.keys(),'generated-content.json'].sort()},null,2)+'\n');
  // Check all local author-supplied links before writing any generated artifact.
  const links=[content.contact.url,...content.works.flatMap(w=>[w.cover,w.url,...(w.caseStudy?.sections.map(s=>s.image)||[])])].filter(v=>v.startsWith('./'));
  for(const url of links){const path=decodeURIComponent(url.split(/[?#]/)[0].slice(2));if(!path||files.has(path))continue;const resolved=resolve(dist,path);if(!resolved.startsWith(dist+sep))throw new Error('Local content link escapes dist: '+url);try{await readFile(resolved)}catch(error){if(error.code==='EISDIR'){try{await readFile(resolve(resolved,'index.html'));continue;}catch{}}throw new Error('内容引用了不存在的本地文件：'+url);}}
  return {content,files};
}

export async function writePrepared({files},{root=ROOT}={}){
  const dist=resolve(root,'dist');let previous=[];try{previous=JSON.parse(await readFile(resolve(dist,'generated-content.json'),'utf-8')).files||[];}catch{}
  for(const [file,body]of files){const path=resolve(dist,file);if(!path.startsWith(dist+sep))throw new Error('Invalid generated path');await mkdir(dirname(path),{recursive:true});await writeFile(path+'.tmp',body);await rename(path+'.tmp',path);}
  // Remove only case pages owned by the previous generator manifest.
  for(const file of previous)if(!files.has(file)&&(/^projects\/[a-z0-9-]+\.html$/.test(file)||/^runtime\/[a-zA-Z0-9_-]+\.js$/.test(file)))try{await unlink(resolve(dist,file));}catch(error){if(error.code!=='ENOENT')throw error;}
}

export async function checkGenerated(){
  const prepared=await prepareContent(JSON.parse(await readFile(resolve(ROOT,'content/site.json'),'utf-8')),{includeRuntime:true});
  const stale=[];for(const [file,expected]of prepared.files){let actual;try{actual=await readFile(resolve(DIST,file))}catch{}const matches=Buffer.isBuffer(expected)?actual?.equals(expected):actual?.toString('utf8').replaceAll('\r\n','\n')===expected.replaceAll('\r\n','\n');if(!matches)stale.push(file);}
  if(stale.length)throw new Error('公开内容生成物不同步，请运行 npm run content:build：\n'+stale.join('\n'));
  return prepared;
}

export async function buildContent(){const raw=JSON.parse(await readFile(resolve(ROOT,'content/site.json'),'utf-8'));const prepared=await prepareContent(raw,{includeRuntime:true});await writePrepared(prepared);return prepared;}
