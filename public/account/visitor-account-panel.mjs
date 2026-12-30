import { CHAPTERS } from './shared/adventure-data.mjs';
import { chapterStatus, taskComplete } from './shared/journey-model.mjs';

export function summarizeVisitorArchive(archive) {
  if (!archive) return '还没有存档';
  return `${CHAPTERS.filter(chapter => chapterStatus(archive.journey, chapter.id).complete).length} / 3 章节完成 · ${archive.journey.stamps.length} / 6 印记 · ${archive.journey.notes.length} 条便笺`;
}
function details(archive, other) {
  if (!archive) return '';
  const records = archive.records;
  const settings = [`画质：${{ auto: '自动', lite: '流畅', standard: '标准' }[archive.quality]}`,
    records.hunt ? `收星 ${records.hunt.toFixed(1)} 秒` : null,
    records.memory ? `配对 ${records.memory} 回合` : null,
    records.route ? `连路 ${records.route} / 3` : null].filter(Boolean).join(' · ');
  const unique = other && CHAPTERS.flatMap(chapter => chapter.tasks)
    .filter(task => taskComplete(archive.journey, task) && !taskComplete(other.journey, task))
    .map(task => task.title);
  return unique?.length ? settings + '\n这份独有的进度：' + unique.join('、') : settings;
}
function platformPath(value) {
  if (typeof value !== 'string' || !value.startsWith('/')) return null;
  try {
    const url = new URL(value, location.origin);
    return url.origin === location.origin ? url.pathname + url.search + url.hash : null;
  } catch { return null; }
}

// Reusable DOM view. No identity mock, storage access, or network transport lives here.
export function createVisitorAccountPanel({ container, actions, getArchive, onBackup }) {
  container.innerHTML = `
    <section class="account-panel" aria-labelledby="account-title">
      <header class="panel-header"><div><p class="eyebrow">探索存档</p><h2 id="account-title">把这段旅程收好。</h2></div><span class="state-pill" data-state></span></header>
      <p class="account-status" role="status" aria-live="polite" data-message></p>
      <div class="archive-grid">
        <section class="archive-card" aria-labelledby="local-title">
          <h3 id="local-title">本机当前进度</h3><p data-local-summary></p><p class="card-note" data-local-details></p>
          <p class="card-note" id="account-import-note">恢复备份会替换当前显示的本机进度。可以先下载备份。</p>
          <div class="save-actions">
            <button class="quiet" data-action="backup">下载当前备份</button>
            <label class="import-save">恢复本机备份<input type="file" id="account-import-save" data-import-save accept="application/json,.json" aria-describedby="account-import-note"></label>
          </div>
          <p class="action-error" data-import-message role="alert" hidden></p>
        </section>
        <section class="archive-card cloud-card" aria-labelledby="cloud-title"><h3 id="cloud-title">账号里的旅程</h3><p data-cloud-summary></p><p class="card-note" data-cloud-details></p><p class="card-note" data-owner></p><p class="revision" data-revision></p><button class="quiet" data-action="backup-cloud" hidden>下载账号备份</button></section>
      </div>
      <p class="account-warning" data-warning hidden></p>
      <div class="account-actions"><button class="primary" data-action="adopt" hidden>把本机存档保存到账号</button><button class="primary" data-action="cloud" hidden>使用账号存档</button><button data-action="local" hidden>保留当前并上传…</button><button data-action="retry" hidden>重新连接</button><a class="button-link primary" data-signin target="_top" hidden>登录后保存</a><a class="button-link" data-signout target="_top" hidden>退出账号</a></div>
      <p class="action-error" role="alert" data-error hidden></p>
      <p class="account-footnote">本机访客存档与账号草稿分开保留。退出账号后，可继续原来的访客旅程。</p>
    </section>
    <dialog class="archive-confirm" aria-labelledby="confirm-title"><h2 id="confirm-title">用当前存档更新账号？</h2><p>账号将使用当前这份进度。确认前可下载账号备份。</p><p data-confirm-summary></p><div class="account-actions"><button data-action="cancel">再想一下</button><button class="primary" data-action="confirm">确认更新账号</button></div></dialog>`;
  const find = selector => container.querySelector(selector);
  const button = name => find(`[data-action="${name}"]`);
  const dialog = find('dialog');
  let current = null, busy = false, disposed = false;
  const copy = {
    loading: ['正在读取', '正在读取账号状态，本机存档仍然保留。'],
    guest: ['本机访客', '这段旅程保存在本机。登录后，可以选择将它保存到账号。'],
    unadopted: ['等待确认', '这个账号还没有探索存档。确认后，才会上传当前这份。'],
    choose: ['选择存档', '账号里已有一段旅程。先选要继续的那份，再开始同步。'],
    conflict: ['需要选择', '另一处小岛更新过存档。自动上传已暂停，请比较后再选择。'],
    saving: ['正在保存', '正在保存新的探索进度。'],
    synced: ['已保存', '当前旅程已保存到账号，可以安心继续探索。'],
    offline: ['连接中断', '暂时无法连接。当前修改保留在本机，连接恢复后可重试。'],
    unavailable: ['暂时不可用', '账号存档暂时无法读取。可先下载当前备份，稍后重新连接。'],
    account_changed: ['账号已变化', '登录状态发生了变化。旧账号的草稿会保留，重新连接后再选择。'],
  };
  function render(state = current) {
    if (disposed || !state) return;
    current = state;
    const [label, message] = copy[state.status] ?? copy.unavailable;
    find('[data-state]').textContent = label;
    find('[data-message]').textContent = state.unverifiedDraft
      ? '已恢复这个标签页的离线草稿。重新连接并确认账号后，才会继续上传。' : message;
    const local = getArchive(), cloud = state.cloudArchive || (state.mode === 'cloud' && !state.pending ? local : null);
    find('[data-local-summary]').textContent = summarizeVisitorArchive(local);
    find('[data-local-details]').textContent = details(local, state.needsChoice && cloud);
    find('[data-cloud-details]').textContent = details(cloud, state.needsChoice && local);
    find('[data-cloud-summary]').textContent = cloud ? summarizeVisitorArchive(cloud)
      : state.unverifiedDraft || ['loading', 'unknown', 'expired'].includes(state.mode) ? '重新连接后查看'
      : state.cloudRevision ? '已保存的账号存档' : '还没有探索存档';
    button('backup-cloud').hidden = !state.needsChoice || !cloud;
    find('[data-owner]').textContent = state.signedIn ? `${state.displayName || '小岛居民'}的探索存档` : '登录后查看你的账号存档。';
    find('[data-revision]').textContent = state.cloudRevision ? `账号存档版本 ${state.cloudRevision}` : '';
    const warning = find('[data-warning]');
    warning.hidden = !state.recoveryBlocked && !(state.pending && !state.pendingCached);
    warning.textContent = state.pending && !state.pendingCached
      ? '浏览器暂时无法备份这份草稿。关闭页面前，请下载当前备份。'
      : '本机有一份暂时无法读取的草稿，已保留原内容。选择账号存档前，请确认本机备份。';
    button('adopt').hidden = state.mode !== 'unadopted';
    button('cloud').hidden = !state.needsChoice;
    button('local').hidden = !state.needsChoice;
    button('retry').hidden = state.needsChoice || !['offline', 'unavailable', 'account_changed'].includes(state.status);
    const signIn = find('[data-signin]');
    // Only same-origin paths supplied by the trusted platform route are links.
    const signInPath = platformPath(state.signInPath);
    signIn.hidden = state.mode !== 'guest' || !signInPath;
    if (signInPath) signIn.href = signInPath;
    const signOut = find('[data-signout]'), signOutPath = platformPath(state.signOutPath);
    signOut.hidden = !state.signedIn || !signOutPath;
    if (signOutPath) signOut.href = signOutPath;
    for (const name of ['adopt', 'cloud', 'local', 'retry', 'confirm']) button(name).disabled = busy || state.mode === 'loading';
    if (dialog.open && (!state.needsChoice || dialog.dataset.account !== (state.accountId ?? '')
      || dialog.dataset.revision !== String(state.cloudRevision))) dialog.close();
  }
  async function act(action) {
    if (busy || disposed) return;
    busy = true; find('[data-error]').hidden = true; render();
    try { await action(); }
    catch {
      if (!disposed) { find('[data-error]').textContent = '这次操作未完成，请先保留备份，再试一次。'; find('[data-error]').hidden = false; }
    } finally { busy = false; render(); }
  }
  button('backup').onclick = () => { void act(() => onBackup(getArchive())); };
  button('backup-cloud').onclick = () => {
    const archive = current?.cloudArchive;
    if (archive) void act(() => onBackup(archive, '账号'));
  };
  button('adopt').onclick = () => { void act(actions.adopt); };
  button('cloud').onclick = () => { void act(actions.useCloud); };
  button('retry').onclick = () => { void act(actions.retry); };
  button('local').onclick = () => {
    dialog.dataset.account = current.accountId ?? '';
    dialog.dataset.revision = String(current.cloudRevision);
    find('[data-confirm-summary]').textContent = summarizeVisitorArchive(getArchive());
    dialog.showModal(); button('cancel').focus();
  };
  button('cancel').onclick = () => dialog.close();
  button('confirm').onclick = () => { dialog.close(); void act(actions.keepCurrent); };
  return { render, dispose() { disposed = true; dialog.close(); container.replaceChildren(); } };
}
