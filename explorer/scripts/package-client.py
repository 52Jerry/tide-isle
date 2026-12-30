"""Create a verified, unbound customer starter without copying the original Site identity."""
from pathlib import Path
from shutil import copy2, which
import argparse, json, re, subprocess, zipfile, os

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--output', required=True)
args = parser.parse_args()
target = Path(args.output).resolve()
archive = Path(str(target) + '.zip')
if target == ROOT or ROOT in target.parents:
    raise SystemExit('交付目录必须位于源码目录之外。')
if target.exists() or archive.exists():
    raise SystemExit('交付目录或 ZIP 已存在，请选择新的路径。')
node = which('node')
if not node: raise SystemExit('需要 Node.js。')
result = subprocess.run(['git', 'ls-files', '--cached', '--others', '--exclude-standard', '-z'], cwd=ROOT, capture_output=True, check=True)
paths = [p.decode('utf-8') for p in result.stdout.split(b'\0') if p]
target.mkdir(parents=True)
excluded = {'README.md', 'content/site.json', 'docs/commercial-readiness.json', 'docs/release.md'}
for relative in sorted(set(paths)):
    path = Path(relative)
    if relative in excluded or path.parts[0] in {'.git', '.openai', 'node_modules', 'outputs', 'output'} or any(part == '__pycache__' for part in path.parts): continue
    if relative.startswith('content/backups/') or relative.startswith('docs/verification-'): continue
    source = (ROOT / path).resolve()
    if not source.is_relative_to(ROOT): raise SystemExit('源码路径超出项目目录。')
    if not source.is_file(): continue
    destination = target / path
    destination.parent.mkdir(parents=True, exist_ok=True)
    copy2(source, destination)
    if path.parts[0] == 'docs' and path.suffix == '.md':
        # Prototype browser/release evidence is intentionally excluded from the starter.
        # Keep its implementation guidance without dangling evidence-file links.
        text = destination.read_text(encoding='utf-8')
        evidence = r'(?:docs/)?verification-\d+\.\d+\.\d+\.json'
        text = re.sub(r'\[[^\]]*\]\([^)]*verification-\d+\.\d+\.\d+\.json\)', '原型专有验收记录（未随客户包分发）', text)
        text = re.sub(r'`?' + evidence + r'`?', '原型专有验收记录（未随客户包分发）', text)
        destination.write_text('> 本文包含原型的设计与开发参考，不代表客户项目已通过设备或商业验收。原型专有运行与发布证据不随包分发；本包实际构建检查见 `../handoff-verification.json`。\n\n' + text, encoding='utf-8')
(target / '.openai').mkdir(exist_ok=True)
(target / '.openai/hosting.json').write_text(json.dumps({'static': {'directory': 'dist'}}, indent=2) + '\n', encoding='utf-8')
copy2(ROOT / 'content/example.client.json', target / 'content/site.json')
copy2(ROOT / 'templates/client-README.md', target / 'README.md')
copy2(ROOT / 'templates/client-release.md', target / 'docs/release.md')
commands = [[node, 'scripts/generate-content.mjs'], [node, '--test', '--test-reporter=tap', *[p.relative_to(target).as_posix() for p in sorted((target / 'tests').glob('*.test.mjs'))]], [node, 'scripts/check-site.mjs']]
checks = []
test_count = 0
runtime_env = dict(os.environ, NODE_PATH=str(ROOT / 'node_modules'))
for command in commands:
    done = subprocess.run(command, cwd=target, env=runtime_env, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if done.returncode:
        print(done.stdout)
        print(done.stderr)
        raise SystemExit('交付目录检查失败，未生成 ZIP；保留目录供排查。')
    match = re.search(r'^# tests (\d+)', done.stdout, re.M)
    if match: test_count = int(match.group(1))
    checks.append({'command': 'node ' + ' '.join(command[1:]), 'status': 'passed'})
# Verify the copied text cannot contain an actual original Sites project/version/deployment ID.
identity = re.compile(rb'appg(?:prj|dep|ver)_[0-9a-f]{20,}')
text_extensions = {'.json', '.js', '.mjs', '.html', '.md', '.txt', '.py', '.css', '.svg', '.xml'}
for path in target.rglob('*'):
    if path.is_file() and path.suffix in text_extensions and identity.search(path.read_bytes()):
        raise SystemExit('交付内容仍含原站点身份：' + str(path.relative_to(target)))
manifest = json.loads((target / '.openai/hosting.json').read_text(encoding='utf-8'))
if 'project_id' in manifest or test_count < 1: raise SystemExit('交付身份或测试证据检查失败。')
(target / 'handoff-verification.json').write_text(json.dumps({'release': json.loads((target / 'package.json').read_text(encoding='utf-8'))['version'], 'kind': 'unbound-customer-starter', 'originalSiteIdentityIncluded': False, 'content': 'placeholder example; replace before publication', 'testsPassed': test_count, 'checks': checks, 'remaining': ['real client content', 'character reference commercial rights', 'target devices and acceptance', 'bind client-owned hosting project']}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
with zipfile.ZipFile(archive, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as bundle:
    for path in sorted(target.rglob('*')):
        if path.is_file(): bundle.write(path, path.relative_to(target).as_posix())
print(json.dumps({'directory': str(target), 'archive': str(archive), 'testsPassed': test_count, 'originalSiteIdentityIncluded': False}, ensure_ascii=False))
