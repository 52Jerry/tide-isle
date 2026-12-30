import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,unlink} from 'node:fs/promises';
import {tmpdir} from 'node:os';import {join} from 'node:path';import {randomUUID} from 'node:crypto';import {spawnSync} from 'node:child_process';
import {contentURL,validateContent,parseContentFile,contentFile} from '../dist/content-model.mjs';
import {prepareContent,ROOT} from '../scripts/content-build.mjs';
import {ARCHITECTURE} from '../dist/architecture-spec.mjs';
import {galleryExhibits,SITE_CONTENT} from '../dist/site-content.js';
const fixture=JSON.parse(await readFile(new URL('./fixtures/site-content.json',import.meta.url),'utf-8'));
const copy=()=>structuredClone(fixture.content);

test('the gallery shows configured works and the illustrated sections of their real cases',()=>{
 const [work]=SITE_CONTENT.works,exhibits=galleryExhibits([work]);
 assert.deepEqual(exhibits.map(item=>item.workId),Array(3).fill(work.id));
 assert.equal(exhibits[0].image,work.cover);
 for(const exhibit of exhibits.slice(1)){
  const section=work.caseStudy.sections[exhibit.sectionIndex];
  assert.equal(exhibit.title,section.title);
  assert.equal(exhibit.image,section.image);
  assert.equal(exhibit.alt,section.alt);
 }
 const others=['second','third','fourth'].map(id=>({...work,id}));
 assert.deepEqual(galleryExhibits([work,...others]).map(item=>item.workId),[work.id,'second','third']);
 assert.deepEqual(galleryExhibits([]),[]);
 assert.equal(galleryExhibits([{...work,cover:'',caseStudy:null}]).length,1);
});

test('studio text alternatives and branding are generated from approved data before JavaScript runs',async()=>{
 const data=copy();data.brand.name='冷色 <工作室>';data.brand.theme='slate';const prepared=await prepareContent(contentFile(data)),html=prepared.files.get('architecture.html');
 assert.ok(html.includes('<title>冷色 &lt;工作室&gt; · 小岛设计台</title>'));assert.ok(html.includes('data-theme="slate"'));assert.ok(!html.includes('{{'));assert.ok(html.includes('图纸文字说明'));
 for(const [id,spec]of Object.entries(ARCHITECTURE)){assert.ok(html.includes('id="description-'+id+'"'));assert.ok(html.includes(spec.intent));assert.ok(html.includes(spec.width+' × '+spec.depth+' 场景单位'));assert.ok(html.includes(spec.doorWidth+' 场景单位'));assert.ok(html.includes(spec.entry.x+', '+spec.entry.z));}
});
test('portable URLs preserve the site root and reject executable, credential and traversal forms',()=>{assert.equal(contentURL('./'),'./');assert.equal(contentURL('/assets/photo.webp',{image:true}),'./assets/photo.webp');for(const url of ['javascript:alert(1)','data:text/html,a','//evil.test/a','../secret.txt','./a/../../secret','./%2e%2e/secret','https://user:pass@example.com'])assert.equal(contentURL(url),'');assert.equal(contentURL('https://example.com/a'),'https://example.com/a');});
test('content validation rejects duplicate slugs, malformed arrays, inaccessible images and unsupported themes',()=>{const value=copy();value.works.push(structuredClone(value.works[0]));value.brand.theme='warm';value.works[0].caseStudy.sections[1].alt='';const result=validateContent(value);assert.equal(result.valid,false);assert.ok(result.errors.some(e=>e.path==='works[1].id'));assert.ok(result.errors.some(e=>e.path==='brand.theme'));assert.ok(result.errors.some(e=>e.path.endsWith('.alt')));value.works={title:'bad'};assert.equal(validateContent(value).valid,false);});
test('legacy content imports retain descriptions and convert former localhost links into portable local links',()=>{const old={profile:{name:'旧称呼',bio:'旧的介绍'},works:[{title:'作品',summary:'介绍',url:'http://127.0.0.1:8766/architecture.html',cover:'http://localhost:8766/assets/portfolio/blue-isle-overview.webp'}]};const result=parseContentFile(old,{defaults:copy()});assert.equal(result.legacy,true);assert.equal(result.content.works[0].url,'./architecture.html');assert.equal(result.content.works[0].cover,'./assets/portfolio/blue-isle-overview.webp');assert.equal(result.content.profile.bio,'旧的介绍');assert.equal(result.content.brand.theme,'ocean');});
test('export and import preserve all twelve works and complete case sections',()=>{const value=copy();value.works=Array.from({length:12},(_,i)=>({...structuredClone(value.works[0]),id:'project-'+i}));const roundtrip=parseContentFile(JSON.parse(JSON.stringify(contentFile(value))));assert.equal(roundtrip.content.works.length,12);assert.deepEqual(roundtrip.content.works[11].caseStudy,value.works[11].caseStudy);value.works.push({...value.works[0],id:'extra'});assert.equal(validateContent(value).valid,false);});
test('future content versions and game saves are rejected rather than losing fields',()=>{assert.throws(()=>parseContentFile({...fixture,schemaVersion:99}));assert.throws(()=>parseContentFile({format:'blue-isle-visitor-save',schemaVersion:1}));});
test('one source produces matching brand, reading content and independent case pages without executing HTML-like text',async()=>{const value=copy();value.brand.name='测试品牌';value.profile.bio='<img src=x onerror=alert(1)>';value.works[0].title='A <script>alert(1)</script>';const result=await prepareContent(contentFile(value));const index=result.files.get('index.html'),reader=result.files.get('read.html'),study=result.files.get('projects/blue-isle.html');assert.ok(index.includes('测试品牌'));assert.ok(reader.includes('&lt;img src=x'));assert.ok(study.includes('A &lt;script&gt;'));assert.ok(!study.includes('<script>alert(1)</script>'));assert.ok(reader.includes('./projects/blue-isle.html'));assert.ok(study.includes('../design/island-plan.svg'));assert.ok(study.includes('https://example.com/projects/blue-isle.html'));});
test('publication pages offer distinct exhibition and pet island entrances',async()=>{
 const {files}=await prepareContent(contentFile(copy()));
 for(const file of ['read.html','credits.html','privacy.html','projects/blue-isle.html']){
  const prefix=file.includes('/')?'../':'./',page=files.get(file);
  assert.ok(page.includes(`class="publication-brand" href="${prefix}explore.html"`),file);
  assert.ok(page.includes(`href="${prefix}explore.html">进入三维展览</a>`),file);
  assert.ok(page.includes(`href="${prefix}">宠物小岛</a>`),file);
 }
 const architecture=files.get('architecture.html');
 assert.ok(architecture.includes('class="return" href="./explore.html"'));
 assert.ok(architecture.includes('href="./explore.html"><span>04</span>回到三维展览验收'));
 assert.ok(files.get('privacy.html').includes('href="./">返回宠物小岛</a>'));
 assert.ok(files.get('explore.html').includes('class="brand" href="./explore.html"'));
 assert.ok(files.get('explore.html').includes('href="./">宠物小岛 ↗</a>'));
 assert.ok(files.get('index.html').includes('href="./explore.html">作品与灵感</a>'));
});
test('broken local images fail before any public files can be replaced',async()=>{const value=copy();value.works[0].cover='./assets/missing-photo.webp';await assert.rejects(prepareContent(contentFile(value)),/不存在/);});
test('command-line dry run and invalid import do not modify approved configuration or generated pages',async()=>{const input=join(tmpdir(),'blue-isle-content-'+randomUUID()+'.json'),source=join(ROOT,'content/site.json'),before=await readFile(source,'utf-8'),index=await readFile(join(ROOT,'dist/index.html'),'utf-8');try{await writeFile(input,JSON.stringify(fixture));let result=spawnSync(process.execPath,['scripts/import-content.mjs','--dry-run',input],{cwd:ROOT,encoding:'utf-8'});assert.equal(result.status,0,result.stderr);await writeFile(input,JSON.stringify({...fixture,schemaVersion:55}));result=spawnSync(process.execPath,['scripts/import-content.mjs',input],{cwd:ROOT,encoding:'utf-8'});assert.equal(result.status,1);assert.equal(await readFile(source,'utf-8'),before);assert.equal(await readFile(join(ROOT,'dist/index.html'),'utf-8'),index);}finally{await unlink(input);}});

test('misspelled or unsupported case fields are rejected instead of silently discarded',()=>{const value=copy();value.works[0].caseStudy.sections[0].body='这段正文不能被悄悄丢弃';assert.throws(()=>parseContentFile(contentFile(value)),/未知字段/);});
