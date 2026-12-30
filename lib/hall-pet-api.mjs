import { HALL_ACCESS } from './hall-access.mjs';
import { HallError, HALL_UUID, hallBody, hallHash, hallJson, hallRejected } from './hall-http.mjs';
import { hallPetProfile } from '../explorer/dist/hall-pet-profile.mjs';

const DISPLAY = `SELECT h.owner_id=? AS is_owner, s.revision, s.profile_json, p.revision AS archive_revision,
  p.archive_json FROM halls h LEFT JOIN hall_pet_showcases s ON s.hall_id=h.id
  LEFT JOIN pet_archives p ON p.owner_id=h.owner_id AND h.owner_id=?
  WHERE h.id=? AND ${HALL_ACCESS}`;
const STILL_CURRENT = `(? IS NULL OR EXISTS (SELECT 1 FROM pet_archives a
  WHERE a.owner_id=h.owner_id AND a.revision=?))`;

async function snapshot(row, userId) {
  if (!row) throw new HallError(403, 'locked', '这个大厅暂时无法访问。');
  const pet = row.profile_json ? hallPetProfile(JSON.parse(row.profile_json)) : null;
  if (!row.is_owner) return { role: 'member', pet };
  return {
    role: 'owner', pet, revision: row.revision ?? 0,
    archiveRevision: row.archive_revision ?? 0,
    current: row.archive_json ? hallPetProfile(JSON.parse(row.archive_json).pet) : null,
    sessionKey: await hallHash('hall-pet-session:' + userId),
  };
}

export async function handleHallPet(request, { database, identity, hallId }) {
  if (!['GET', 'PUT'].includes(request.method)) {
    return hallRejected(request, { error: 'method', message: '此操作暂不支持。' }, 405);
  }
  if (!identity?.userId || !identity?.email) {
    return hallRejected(request, { error: 'sign_in', message: '登录后可以看望大厅宠物。' }, 401);
  }
  if (!HALL_UUID.test(hallId)) return hallRejected(request, { error: 'not_found', message: '请从大厅打开宠物岛。' }, 404);
  if (!database) return hallRejected(request, { error: 'unavailable', message: '宠物展示暂时无法连接。' }, 503);
  const user = identity.userId;
  const read = async () => snapshot(await database.prepare(DISPLAY).bind(user, user, hallId, user, user).first(), user);
  try {
    const current = await read();
    if (request.method === 'GET') return hallJson(current);
    if (current.role !== 'owner') throw new HallError(403, 'owner', '大厅主人可以设置宠物展示。');
    const body = await hallBody(request);
    if (body.sessionKey !== current.sessionKey) throw new HallError(409, 'account_changed', '账号已变化，请刷新大厅。');
    if (typeof body.enabled !== 'boolean' || !Number.isSafeInteger(body.revision)
        || body.revision < 0 || body.revision >= 2147483647) {
      throw new HallError(400, 'revision', '请先读取当前展示设置。');
    }
    if (body.enabled && !current.current) throw new HallError(409, 'no_pet', '在小屋把宠物存入账号后，就可以展示。');
    const conflict = data => hallJson({ ...data, error: 'conflict', message: '展示或云端宠物已更新，请核对后再确认。' }, 409);
    if (body.revision !== current.revision || (body.enabled && body.archiveRevision !== current.archiveRevision)) {
      return conflict(current);
    }
    if (!body.enabled && !current.pet) return hallJson(current);
    const profile = body.enabled ? JSON.stringify(current.current) : null;
    const archiveRevision = body.enabled ? body.archiveRevision : null;
    const changed = body.revision === 0
      ? await database.prepare(`INSERT INTO hall_pet_showcases (hall_id,revision,profile_json)
        SELECT h.id,1,? FROM halls h WHERE h.id=? AND h.owner_id=? AND ${STILL_CURRENT}
        ON CONFLICT(hall_id) DO NOTHING RETURNING revision`)
        .bind(profile, hallId, user, archiveRevision, archiveRevision).first()
      : await database.prepare(`UPDATE hall_pet_showcases SET profile_json=?,revision=revision+1
        WHERE hall_id=? AND revision=? AND EXISTS (
          SELECT 1 FROM halls h WHERE h.id=hall_pet_showcases.hall_id AND h.owner_id=? AND ${STILL_CURRENT}
        ) RETURNING revision`).bind(profile, hallId, body.revision, user, archiveRevision, archiveRevision).first();
    const next = await read();
    return changed ? hallJson(next) : conflict(next);
  } catch (error) {
    if (error instanceof HallError) return hallRejected(request, { error: error.code, message: error.message }, error.status);
    console.error('Hall pet showcase read or write failed.');
    return hallJson({ error: 'unavailable', message: '宠物展示暂时无法连接。' }, 503);
  }
}
