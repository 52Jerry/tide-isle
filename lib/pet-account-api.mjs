import { normalizePetSave } from '../explorer/dist/pet-life.mjs';
import { HallError, HALL_UUID, hallBody, hallHash, hallJson, hallRejected } from './hall-http.mjs';

const PET_ARCHIVE_QUERY = `SELECT a.public_id, a.display_name, p.revision, p.archive_json,
  p.last_operation_id, p.updated_at FROM account_profiles a
  LEFT JOIN pet_archives p ON p.owner_id = a.user_id WHERE a.user_id = ?`;

function snapshot(row, identity, paths) {
  return {
    signedIn: true,
    displayName: row?.display_name ?? identity.fullName ?? '小岛居民',
    account: row ? { id: row.public_id } : null,
    archive: row?.archive_json ? normalizePetSave(JSON.parse(row.archive_json)) : null,
    revision: row?.revision ?? 0,
    lastOperationId: row?.last_operation_id ?? null,
    updatedAt: row?.updated_at ?? null,
    ...paths,
  };
}

function validateArchive(value) {
  try {
    if (typeof value?.pet?.name !== 'string' || typeof value?.homeName !== 'string') {
      throw new Error('请检查宠物和小屋的名字。');
    }
    return JSON.stringify(normalizePetSave(value));
  } catch (error) {
    throw new HallError(400, 'archive', error.message);
  }
}

function resolveWrite(row, body, desiredRevision, archiveJson, identity, paths, status) {
  if (row?.last_operation_id === body.operationId) {
    if (row.revision === desiredRevision && row.archive_json === archiveJson) {
      return hallJson(snapshot(row, identity, paths), status);
    }
    return hallJson({ error: 'operation_reused', message: '这次保存编号已被其他内容使用，请重新保存。' }, 409);
  }
  return hallJson({
    ...snapshot(row, identity, paths),
    error: 'conflict',
    message: '云端档案已变化，请选择要使用的版本。',
  }, 409);
}

export async function handlePetAccount(request, { database, identity, signInPath, signOutPath }) {
  const paths = { signInPath, signOutPath };
  if (!['GET', 'POST', 'PUT'].includes(request.method)) {
    return hallRejected(request, { error: 'method', message: '此操作暂不支持。' }, 405);
  }
  if (!identity?.userId || !identity?.email) {
    return request.method === 'GET'
      ? hallJson({ signedIn: false, account: null, archive: null, revision: 0, ...paths })
      : hallRejected(request, { error: 'sign_in', message: '登录后才能保存到云端。', ...paths }, 401);
  }
  if (!database) {
    return hallRejected(request, { error: 'unavailable', message: '云端档案暂时无法读取。' }, 503);
  }
  const owner = identity.userId;
  const readAccount = () => database.prepare(PET_ARCHIVE_QUERY).bind(owner).first();
  try {
    paths.sessionKey = await hallHash('pet-island-session:' + owner);
    if (request.method === 'GET') return hallJson(snapshot(await readAccount(), identity, paths));

    const body = await hallBody(request);
    if (body.sessionKey !== paths.sessionKey) {
      return hallJson({ error: 'account_changed', message: '登录账号已改变，请重新读取账号。' }, 409);
    }
    if (typeof body.operationId !== 'string' || !HALL_UUID.test(body.operationId)) {
      throw new HallError(400, 'operation_id', '请重新保存这次修改。');
    }
    const archiveJson = validateArchive(body.archive), now = Date.now();
    if (request.method === 'POST') {
      if (body.revision !== 0) throw new HallError(400, 'revision', '请先查看当前云端档案。');
      const displayName = [...(identity.fullName?.trim() || '小岛居民')].slice(0, 30).join('');
      await database.batch([
        database.prepare(`INSERT INTO account_profiles (user_id, public_id, display_name, created_at)
          VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO NOTHING`).bind(owner, crypto.randomUUID(), displayName, now),
        database.prepare(`INSERT INTO pet_archives (owner_id, revision, archive_json, last_operation_id, updated_at)
          VALUES (?, 1, ?, ?, ?) ON CONFLICT(owner_id) DO NOTHING`).bind(owner, archiveJson, body.operationId, now),
      ]);
      return resolveWrite(await readAccount(), body, 1, archiveJson, identity, paths, 201);
    }
    if (!Number.isSafeInteger(body.revision) || body.revision < 1 || body.revision >= 2147483647) {
      throw new HallError(400, 'revision', '请先读取云端档案，再保存修改。');
    }

    const current = await readAccount();
    if (!current?.archive_json) return hallJson({ error: 'not_created', message: '请先将宠物档案保存到云端。' }, 404);
    if (current.last_operation_id === body.operationId) {
      return resolveWrite(current, body, body.revision + 1, archiveJson, identity, paths, 200);
    }
    const changed = await database.prepare(`UPDATE pet_archives
      SET archive_json = ?, revision = revision + 1, last_operation_id = ?, updated_at = ?
      WHERE owner_id = ? AND revision = ?
      RETURNING revision, archive_json, last_operation_id, updated_at`)
      .bind(archiveJson, body.operationId, now, owner, body.revision).first();
    if (changed) return hallJson(snapshot({ ...current, ...changed }, identity, paths));
    return resolveWrite(await readAccount(), body, body.revision + 1, archiveJson, identity, paths, 200);
  } catch (error) {
    if (error instanceof HallError) return hallRejected(request, { error: error.code, message: error.message }, error.status);
    console.error('Pet account storage operation failed.');
    return hallJson({ error: 'unavailable', message: '云端保存暂时失败，请保留当前档案。' }, 503);
  }
}
