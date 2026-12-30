import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const explorer = join(root, 'explorer');
const source = join(explorer, 'dist');
const target = join(root, 'dist', 'cloudflare-guest');
const origin = 'https://play.alipaycat.cc.cd';
const site = JSON.parse(readFileSync(join(explorer, 'content', 'site.json'), 'utf8'));
const sitesOrigin = site.content.meta.origin;

const generated = spawnSync(process.execPath, ['scripts/generate-content.mjs'], { cwd: explorer, stdio: 'inherit' });
if (generated.status !== 0) process.exit(generated.status ?? 1);

// Replace only this build's own output, never the explorer source or a link.
if (existsSync(target)) {
  if (!lstatSync(target).isDirectory() || lstatSync(dirname(target)).isSymbolicLink()) {
    throw new Error('The Cloudflare build output must be a regular directory.');
  }
  rmSync(target, { recursive: true });
}
const serverBackedPages = new Set(['pet-visit.html', 'pet-visit.js', 'pet-visit.css']);
cpSync(source, target, {
  recursive: true,
  filter: file => !serverBackedPages.has(relative(source, file)),
});

function edit(path, transform) {
  const before = readFileSync(path, 'utf8');
  const after = transform(before);
  if (after !== before) writeFileSync(path, after);
}

const accountControls = /<(?:a|section)\b[^>]*\bid="(?:pet-hall-entry|pet-cloud)"[^>]*>/g;
function updatePages(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      updatePages(path);
      continue;
    }
    if (!/\.(?:html|xml|txt|js)$/.test(entry.name)) continue;
    edit(path, text => {
      const migrated = text.replaceAll(sitesOrigin, origin);
      if (!entry.name.endsWith('.html')) return migrated;
      return migrated
        .replace(accountControls, tag => tag.replace(/^(<\w+)/, '$1 hidden inert'))
        .replaceAll('体验小游戏、漫游存档与个人大厅。', '体验小游戏并在本机保存漫游记录。')
        .replace('；启用账号存档后，探索记录可通过账号同步。', '。')
        .replace('；启用账号存档后会同步探索记录。', '。')
        .replace('</head>', '<link rel="stylesheet" href="/guest-deployment.css"></head>');
    });
  }
}
updatePages(target);

for (const [file, endpoint] of [
  ['pet-account.mjs', '/api/pet-account'],
  ['account/visitor-account-sync.mjs', './api/visitor-account'],
  ['runtime/app.js', './api/visitor-account'],
]) {
  edit(join(target, file), text => {
    if (!text.includes(endpoint)) throw new Error(`Guest session endpoint changed in ${file}.`);
    return text.replace(endpoint, '/guest-session.json');
  });
}

writeFileSync(join(target, 'guest-session.json'), JSON.stringify({
  signedIn: false, account: null, archive: null, revision: 0,
}));
writeFileSync(join(target, 'guest-deployment.css'), [
  '#pet-hall-entry, #pet-cloud, #pet-journey-login, #pet-journey-save,',
  '[data-open-hall], [data-open-account], .account-hall-link { display: none !important; }',
].join('\n'));
cpSync(join(target, 'index.html'), join(target, 'pet-island.html'));
console.log('Prepared Cloudflare guest site in dist/cloudflare-guest.');
