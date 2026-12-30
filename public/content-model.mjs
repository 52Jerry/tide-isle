export const CONTENT_FORMAT = 'blue-isle-site-content';
export const CONTENT_VERSION = 2;
export const MAX_CONTENT_BYTES = 1048576;
export const THEMES = {ocean:'海蓝',slate:'岩灰蓝',glacier:'冰川蓝'};
export const MAX_WORKS = 12;
const plain = value => !!value && typeof value === 'object' && !Array.isArray(value);

// Keep local links portable between the authoring machine and the published site.
export function contentURL(value, {image=false}={}) {
  if (typeof value !== 'string') return '';
  const text=value.trim();
  if (!text || /[\u0000-\u001f\u007f\\]/.test(text) || /^\/\//.test(text)) return '';
  if (!image&&['.','./','/'].includes(text))return './';
  if (/^https?:\/\//i.test(text)) {
    try {const url=new URL(text);return url.username||url.password?'':url.href;} catch {return '';}
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(text) || /(?:^|\/)\.{2}(?:\/|$)/.test(text) || /%2e|%2f|%5c/i.test(text)) return '';
  const relative=text.replace(/^\.?\//,'');
  if (!relative || relative.startsWith('/')) return '';
  if (image && !/\.(?:png|jpe?g|webp|avif|gif|svg)(?:[?#].*)?$/i.test(relative)) return '';
  return './'+relative.replaceAll(' ','%20');
}

export function caseURL(work) {return work.caseStudy?'./projects/'+work.id+'.html':work.url;}
export function contentFile(content) {return {format:CONTENT_FORMAT,schemaVersion:CONTENT_VERSION,content};}

export function validateContent(value,{rejectUnknown=false}={}) {
  const errors=[];
  const error=(path,message)=>errors.push({path,message});
  function object(v,path){if(!plain(v)){error(path,'需要一个对象。');return {};}return v;}
  function known(v,fields,path){if(rejectUnknown)for(const key of Object.keys(v))if(!fields.includes(key))error(path+'.'+key,'未知字段，请检查名称或使用兼容的配置版本。');}
  function text(v,path,max,{required=false}={}) {
    if (v===undefined&&!required) return '';
    if (typeof v!=='string'){error(path,'需要填写文字。');return '';}
    const result=v.trim();
    if (required&&!result) error(path,'不能为空。');
    if (result.length>max) error(path,`不能超过 ${max} 个字符。`);
    return result;
  }
  function array(v,path,max){if(v===undefined)return [];if(!Array.isArray(v)){error(path,'需要一个列表。');return [];}if(v.length>max)error(path,`最多 ${max} 项。`);return v.slice(0,max);}
  function url(v,path,image=false){const raw=text(v,path,2000);if(!raw)return '';const result=contentURL(raw,{image});if(!result)error(path,image?'请使用图片网址或项目内的图片路径。':'请使用 http(s) 网址或项目内的相对路径。');return result;}
  const root=object(value,'content'),brand=object(root.brand,'brand'),profile=object(root.profile,'profile'),meta=object(root.meta,'meta');
  known(root,['brand','meta','profile','contact','works'],'content');known(brand,['name','tagline','headline','intro','theme'],'brand');known(profile,['name','bio'],'profile');known(meta,['title','description','origin'],'meta');
  const theme=text(brand.theme,'brand.theme',20,{required:true});
  if(!Object.hasOwn(THEMES,theme))error('brand.theme','请选择海蓝、岩灰蓝或冰川蓝。');
  const originText=text(meta.origin,'meta.origin',300,{required:true});let origin='';
  try {const parsed=new URL(originText);if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.search||parsed.hash||parsed.pathname!=='/')throw new Error();origin=parsed.origin;} catch {error('meta.origin','需要一个 https 网站根地址，不能包含路径、查询或密码。');}
  const contact=object(root.contact??{},'contact'),email=text(contact.email,'contact.email',254);
  known(contact,['email','url'],'contact');
  if(email&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email))error('contact.email','电子邮箱格式不正确。');
  const ids=new Set();
  if(!Array.isArray(root.works))error('works','需要提供作品列表，可以暂时为空列表。');
  const works=array(root.works,'works',MAX_WORKS).map((raw,index)=>{
    const path=`works[${index}]`,work=object(raw,path),id=text(work.id,path+'.id',48,{required:true});
    known(work,['id','title','summary','type','cover','url','linkLabel','caseStudy'],path);
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))error(path+'.id','使用小写字母、数字和短横线，例如 blue-isle。');
    if(ids.has(id))error(path+'.id','作品标识不能重复。');ids.add(id);
    let caseStudy=null;
    if(work.caseStudy!==undefined&&work.caseStudy!==null){
      const study=object(work.caseStudy,path+'.caseStudy');
      known(study,['overview','role','stack','sections'],path+'.caseStudy');
      caseStudy={overview:text(study.overview,path+'.caseStudy.overview',2000,{required:true}),role:text(study.role,path+'.caseStudy.role',120),stack:array(study.stack,path+'.caseStudy.stack',12).map((v,i)=>text(v,`${path}.caseStudy.stack[${i}]`,40,{required:true})),sections:array(study.sections,path+'.caseStudy.sections',8).map((raw,i)=>{
        const p=`${path}.caseStudy.sections[${i}]`,section=object(raw,p),image=url(section.image,p+'.image',true),alt=text(section.alt,p+'.alt',200);
        known(section,['title','text','image','alt'],p);
        if(image&&!alt)error(p+'.alt','请描述这张图，方便无法看图的访客。');
        return {title:text(section.title,p+'.title',100,{required:true}),text:text(section.text,p+'.text',4000,{required:true}),image,alt};
      })};
    }
    const destination=url(work.url,path+'.url');
    if(!caseStudy&&!destination)error(path+'.url','请填写作品体验链接，或为它编写独立案例。');
    return {id,title:text(work.title,path+'.title',100,{required:true}),summary:text(work.summary,path+'.summary',800,{required:true}),type:text(work.type,path+'.type',50),cover:url(work.cover,path+'.cover',true),url:destination,linkLabel:text(work.linkLabel,path+'.linkLabel',50),caseStudy};
  });
  const content={brand:{name:text(brand.name,'brand.name',24,{required:true}),tagline:text(brand.tagline,'brand.tagline',60,{required:true}),headline:text(brand.headline,'brand.headline',70,{required:true}),intro:text(brand.intro,'brand.intro',300,{required:true}),theme},meta:{title:text(meta.title,'meta.title',100,{required:true}),description:text(meta.description,'meta.description',300,{required:true}),origin},profile:{name:text(profile.name,'profile.name',30,{required:true}),bio:text(profile.bio,'profile.bio',2000,{required:true})},contact:{email,url:url(contact.url,'contact.url')},works};
  return {content,errors,valid:errors.length===0};
}

export function parseContentFile(value,{defaults,allowLegacy=true}={}) {
  if(!plain(value))throw new Error('内容文件需要是一个 JSON 对象。');
  let content,legacy=false;
  if(value.format!==undefined||value.schemaVersion!==undefined){
    if(value.format!==CONTENT_FORMAT||value.schemaVersion!==CONTENT_VERSION)throw new Error('不支持这个内容格式或版本。请使用本编辑器导出的文件。');
    content=value.content;
  }else if(allowLegacy&&defaults&&plain(value.profile)&&Array.isArray(value.works)){
    const migrateURL=url=>{if(typeof url!=='string')return url;try{const parsed=new URL(url);if(['localhost','127.0.0.1','[::1]'].includes(parsed.hostname)||parsed.origin===defaults.meta.origin)return './'+parsed.pathname.slice(1)+parsed.search+parsed.hash;}catch{}return url;};
    legacy=true;content={...structuredClone(defaults),profile:value.profile,works:value.works.map((work,i)=>({...work,id:work.id||`project-${i+1}`,url:migrateURL(work.url),cover:migrateURL(work.cover),caseStudy:work.caseStudy||null}))};
  }else throw new Error('缺少内容格式标识。请导入内容文件，不要选择游戏存档。');
  const result=validateContent(content,{rejectUnknown:true});
  if(!result.valid){const err=new Error(result.errors.map(e=>`${e.path}：${e.message}`).join('\n'));err.issues=result.errors;throw err;}
  return {content:result.content,legacy};
}
