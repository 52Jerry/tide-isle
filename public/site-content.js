import {SITE_CONTENT} from './site-data.js?v=assets-v4312';
import {contentURL,caseURL,contentFile,parseContentFile,validateContent} from './content-model.mjs?v=assets-v4312';
export {SITE_CONTENT};
export const CONTENT_KEY='blue-isle-content-draft-v1';
export function safeURL(value,options){const url=contentURL(value,options);return url?new URL(url,import.meta.url).href:'';}
export function normalizeContent(value){return validateContent(value).content;}
export function getSiteContent({draft=false}={}){
 if(draft||new URLSearchParams(location.search).get('content')==='draft')try{const value=JSON.parse(localStorage.getItem(CONTENT_KEY));if(value){const parsed=parseContentFile(value,{defaults:SITE_CONTENT});return{...parsed.content,isDraft:true,legacy:parsed.legacy};}}catch{}
 return{...structuredClone(SITE_CONTENT),isDraft:false};
}
export function saveContentDraft(value){const {content}=parseContentFile(contentFile(value));localStorage.setItem(CONTENT_KEY,JSON.stringify(contentFile(content)));return content;}
export function downloadContent(value){const {content}=parseContentFile(contentFile(value)),blob=new Blob([JSON.stringify(contentFile(content),null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLUE-ISLE-内容配置.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
export function workHref(work,{isDraft=false}={}){return isDraft&&work.caseStudy?'./project-preview.html?id='+encodeURIComponent(work.id):caseURL(work);}
export function galleryExhibits(works){
 const exhibits=works.slice(0,3).map(work=>({workId:work.id,title:work.title,image:work.cover,alt:work.title}));
 for(const work of works)for(const [sectionIndex,section] of (work.caseStudy?.sections??[]).entries()){
  if(exhibits.length===3)return exhibits;
  if(section.image)exhibits.push({workId:work.id,sectionIndex,title:section.title,image:section.image,alt:section.alt});
 }
 return exhibits;
}
