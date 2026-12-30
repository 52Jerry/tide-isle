// Account handler called by the server-only Sites identity route.
import { validateVisitorArchive } from '../explorer/dist/account/visitor-archive.mjs';

const MAX_BODY_BYTES = 131072;
const OPERATION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ARCHIVE_QUERY = `SELECT a.public_id, a.display_name, p.revision, p.archive_json,
  p.last_operation_id, p.updated_at FROM account_profiles a
  LEFT JOIN visitor_archives p ON p.owner_id = a.user_id WHERE a.user_id = ?`;

class RequestError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function json(body, status = 200) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'private, no-store', Vary: 'Cookie', 'X-Content-Type-Options': 'nosniff' },
  });
}

async function rejected(request, body, status) {
  // Drain a bounded normal upload before an early response so a reused HTTP
  // connection remains usable. Never wait indefinitely or consume an oversized
  // rejected upload just to finish the transport.
  if (request.body && !request.body.locked) {
    const reader = request.body.getReader();
    const timer = setTimeout(() => { void reader.cancel().catch(() => {}); }, 1000);
    try {
      let size = 0;
      for (;;) {
        const chunk = await reader.read();
        if (chunk.done) break;
        size += chunk.value.byteLength;
        if (size > MAX_BODY_BYTES) { await reader.cancel(); break; }
      }
    } catch { /* The peer may already be gone. */ }
    finally { clearTimeout(timer); reader.releaseLock(); }
  }
  return json(body, status);
}

async function readBody(request) {
  const origin = new URL(request.url).origin;
  if (request.headers.get('Origin') !== origin || request.headers.get('Sec-Fetch-Site') === 'cross-site') {
    throw new RequestError(403, 'origin', '请从你的小岛页面提交修改。');
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new RequestError(415, 'content_type', '请使用小岛的探索存档格式。');
  }
  if (!request.body || Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) {
    throw new RequestError(413, 'body_size', '这份档案超过了大小限制。');
  }
  const reader = request.body.getReader(), chunks = [];
  let size = 0;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    size += chunk.value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RequestError(413, 'body_size', '这份档案超过了大小限制。');
    }
    chunks.push(chunk.value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  let body;
  try { body = JSON.parse(new TextDecoder().decode(bytes)); }
  catch { throw new RequestError(400, 'json', '这份档案暂时无法读取。'); }
  if (!body || !OPERATION_ID.test(body.operationId)) {
    throw new RequestError(400, 'operation_id', '请重新保存这次修改。');
  }
  try { body.archive = validateVisitorArchive(body.archive); }
  catch (error) { throw new RequestError(400, 'archive', error.message); }
  return body;
}

function accountSnapshot(row, identity, paths) {
  return {
    signedIn: true,
    displayName: row?.display_name ?? identity.fullName ?? '小岛居民',
    account: row ? { id: row.public_id } : null,
    archive: row?.archive_json ? validateVisitorArchive(JSON.parse(row.archive_json)) : null,
    revision: row?.revision ?? 0,
    lastOperationId: row?.last_operation_id ?? null,
    updatedAt: row?.updated_at ?? null,
    ...paths,
  };
}

export async function handleVisitorAccount(request, { database, identity, signInPath, signOutPath }) {
  const paths = { signInPath, signOutPath };
  if (!['GET', 'POST', 'PUT'].includes(request.method)) return rejected(request, { error: 'method', message: '此操作暂不支持。' }, 405);
  if (!identity?.userId || !identity?.email) {
    return request.method === 'GET'
      ? json({ signedIn: false, account: null, archive: null, revision: 0, ...paths })
      : rejected(request, { error: 'sign_in', message: '登录后才能保存到云端。', ...paths }, 401);
  }
  if (!database) return rejected(request, { error: 'unavailable', message: '云端小屋暂时没有准备好，请保留本机备份。' }, 503);
  const owner = identity.userId;
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('visitor-island-session:' + owner));
    paths.sessionKey = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    if (request.method === 'GET') {
      const row = await database.prepare(ARCHIVE_QUERY).bind(owner).first();
      return json(accountSnapshot(row, identity, paths));
    }
    const body = await readBody(request), now = Date.now();
    if (body.sessionKey !== paths.sessionKey) {
      return json({ error: 'account_changed', message: '登录账号已改变，请重新读取账号后再保存。' }, 409);
    }
    if (request.method === 'POST') {
      const displayName = [...(String(identity.fullName || '').trim() || '小岛居民')].slice(0, 30).join('');
      await database.batch([
        database.prepare(`INSERT INTO account_profiles (user_id, public_id, display_name, created_at)
          VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO NOTHING`).bind(owner, crypto.randomUUID(), displayName, now),
        database.prepare(`INSERT INTO visitor_archives (owner_id, revision, archive_json, last_operation_id, updated_at)
          VALUES (?, 1, ?, ?, ?) ON CONFLICT(owner_id) DO NOTHING`).bind(owner, JSON.stringify(body.archive), body.operationId, now),
      ]);
      const row = await database.prepare(ARCHIVE_QUERY).bind(owner).first();
      const result = accountSnapshot(row, identity, paths);
      return row.last_operation_id === body.operationId
        ? json(result, 201)
        : json({ ...result, error: 'conflict', message: '这个账号已经有云端探索存档，请选择要使用的档案。' }, 409);
    }
    if (!Number.isSafeInteger(body.revision) || body.revision < 1 || body.revision >= 2147483647) {
      throw new RequestError(400, 'revision', '请先读取云端档案，再保存修改。');
    }
    const account = await database.prepare(ARCHIVE_QUERY).bind(owner).first();
    if (!account?.archive_json) return json({ error: 'not_created', message: '请先确认将当前探索进度保存到账号。' }, 404);
    if (account.last_operation_id === body.operationId) return json(accountSnapshot(account, identity, paths));
    const changed = await database.prepare(`UPDATE visitor_archives SET archive_json = ?, revision = revision + 1,
      last_operation_id = ?, updated_at = ? WHERE owner_id = ? AND revision = ?
      RETURNING revision, archive_json, last_operation_id, updated_at`)
      .bind(JSON.stringify(body.archive), body.operationId, now, owner, body.revision).first();
    if (changed) return json(accountSnapshot({ ...account, ...changed }, identity, paths));
    const current = await database.prepare(ARCHIVE_QUERY).bind(owner).first();
    if (current?.last_operation_id === body.operationId) return json(accountSnapshot(current, identity, paths));
    return json({ ...accountSnapshot(current, identity, paths), error: 'conflict', message: '另一处小岛刚刚更新过档案，请选择保留哪一份。' }, 409);
  } catch (error) {
    if (error instanceof RequestError) return rejected(request, { error: error.code, message: error.message }, error.status);
    console.error('Visitor account storage operation failed.');
    return json({ error: 'unavailable', message: '云端保存暂时失败，当前档案仍可下载备份。' }, 503);
  }
}
