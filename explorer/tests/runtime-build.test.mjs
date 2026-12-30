import test from 'node:test';import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';import {join} from 'node:path';
import {prepareContent,ROOT} from '../scripts/content-build.mjs';
import {prepareRuntime} from '../scripts/runtime-build.mjs';

test('runtime bundles use approved content before it is written and the homepage has one stylesheet',async()=>{
 const raw=JSON.parse(await readFile(join(ROOT,'content/site.json'),'utf8'));const approvedOrigin=raw.content.meta.origin;raw.content.brand.name='BUNDLE_PREVIEW_BRAND';raw.content.meta.origin='https://bundle-preview.example';
 const prepared=await prepareContent(raw,{includeRuntime:true}),runtime=[...prepared.files].filter(([p])=>p.startsWith('runtime/')&&p.endsWith('.js')).map(([,body])=>body).join('\n');
 assert.ok(runtime.includes('BUNDLE_PREVIEW_BRAND'));assert.ok(runtime.includes('https://bundle-preview.example'));assert.ok(!runtime.includes(approvedOrigin));
 assert.equal((prepared.files.get('index.html').match(/rel="stylesheet"/g)||[]).length,1);assert.ok(prepared.files.has('site.css'));
 const manifest=JSON.parse(prepared.files.get('runtime/manifest.json'));for(const path of manifest.files)assert.ok(prepared.files.has(path),path);
 assert.deepEqual(manifest.entryImports['app.js'],[]);assert.deepEqual(manifest.entryImports['architecture-studio.js'],[]);
 assert.ok(prepared.files.has('pet-world-recovery.js'));
 assert.deepEqual(manifest.entryImports['pet-world-recovery.js'],[]);
 assert.ok(!prepared.files.get('index.html').includes('pet-world-recovery.js'));
 const entry=prepared.files.get('site-entry.js');assert.ok(entry.includes('BlueIsleSceneTransfer'));assert.ok(!entry.includes('WebGLRenderer'));assert.ok(!entry.includes('BUNDLE_PREVIEW_BRAND'));assert.deepEqual(manifest.entryImports['site-entry.js'],[]);assert.match(entry,/^\(\(\)=>\{/);
 // Reloaded HTML must not reuse a cached controller from an older release.
 const entryURL=prepared.files.get('explore.html').match(/src="([^"]*site-entry\.js[^"]*)"/)[1],namespace=new URL(entryURL,'https://example.test/').searchParams.get('v');assert.ok(namespace);
 for(const controller of ['app','architecture-studio'])assert.ok(entry.includes(`./runtime/${controller}.js?v=${namespace}`),`${controller} must share the HTML asset namespace`);
 for(const imports of Object.values(manifest.entryImports))for(const path of imports)assert.ok(prepared.files.has(path),path);
});
test('runtime preparation failure does not change any already approved bundle',async()=>{
 const file=join(ROOT,'dist/runtime/app.js'),before=await readFile(file,'utf8');await assert.rejects(prepareRuntime({root:ROOT,siteData:'const broken = ;'}));assert.equal(await readFile(file,'utf8'),before);
});
