import { sql } from 'drizzle-orm';
import { check, integer, real, sqliteTable, text, primaryKey, uniqueIndex } from 'drizzle-orm/sqlite-core';
export const accountProfiles = sqliteTable('account_profiles', {
  userId: text('user_id').primaryKey(),
  publicId: text('public_id').notNull().unique(),
  displayName: text('display_name').notNull(),
  createdAt: integer('created_at').notNull(),
});
export const visitorArchives = sqliteTable('visitor_archives', {
  ownerId: text('owner_id').primaryKey().references(() => accountProfiles.userId, { onDelete:'cascade' }),
  revision: integer('revision').notNull(),
  archiveJson: text('archive_json').notNull(),
  lastOperationId: text('last_operation_id').notNull(),
  updatedAt: integer('updated_at').notNull(),
}, table => [check('visitor_revision_range', sql`${table.revision} >= 1 AND ${table.revision} <= 2147483647`)]);

export const petArchives = sqliteTable('pet_archives', {
  ownerId: text('owner_id').primaryKey().references(() => accountProfiles.userId, { onDelete: 'cascade' }),
  revision: integer('revision').notNull(),
  archiveJson: text('archive_json').notNull(),
  lastOperationId: text('last_operation_id').notNull(),
  updatedAt: integer('updated_at').notNull(),
}, table => [check('pet_revision_range', sql`${table.revision} >= 1 AND ${table.revision} <= 2147483647`)]);

export const halls = sqliteTable('halls', {
  id: text('id').primaryKey(),
  ownerId: text('owner_id').notNull().unique().references(() => accountProfiles.userId, {onDelete:'cascade'}),
  title: text('title').notNull(), hostName: text('host_name').notNull(), description: text('description').notNull(),
  theme: text('theme').notNull(), revision: integer('revision').notNull(),
  createdAt: integer('created_at').notNull(), updatedAt: integer('updated_at').notNull(),
}, t => [check('hall_theme',sql`${t.theme} IN ('ocean','slate','lavender')`),check('hall_revision',sql`${t.revision} >= 1`)]);
export const hallPetShowcases = sqliteTable('hall_pet_showcases', {
  hallId: text('hall_id').primaryKey().references(() => halls.id, { onDelete: 'cascade' }),
  revision: integer('revision').notNull(),
  profileJson: text('profile_json'),
}, table => [check('hall_pet_revision_range', sql`${table.revision} >= 1 AND ${table.revision} <= 2147483647`)]);
export const hallInvites = sqliteTable('hall_invites', {
  tokenHash: text('token_hash').primaryKey(), hallId: text('hall_id').notNull().references(()=>halls.id,{onDelete:'cascade'}),
  operationId: text('operation_id').notNull(), maxUses: integer('max_uses').notNull(),
  expiresAt: integer('expires_at').notNull(), revokedAt: integer('revoked_at'), createdAt: integer('created_at').notNull(),
}, t => [uniqueIndex('hall_invite_operation').on(t.hallId,t.operationId),check('hall_invite_capacity',sql`${t.maxUses} BETWEEN 1 AND 8`)]);
export const hallRedemptions = sqliteTable('hall_redemptions', {
  inviteHash: text('invite_hash').notNull().references(()=>hallInvites.tokenHash,{onDelete:'cascade'}),
  userId: text('user_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
  createdAt: integer('created_at').notNull(),
}, t => [primaryKey({columns:[t.inviteHash,t.userId]})]);
export const hallMembers = sqliteTable('hall_members', {
  hallId: text('hall_id').notNull().references(()=>halls.id,{onDelete:'cascade'}),
  userId: text('user_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
  nickname: text('nickname').notNull(), status: text('status').notNull(), joinedAt: integer('joined_at').notNull(),
  source: text('source').notNull().default('invite'),
}, t => [primaryKey({columns:[t.hallId,t.userId]}),check('hall_member_status',sql`${t.status} IN ('active','removed')`)]);
export const hallEvents = sqliteTable('hall_events', {
  id: text('id').primaryKey(), hallId: text('hall_id').notNull().references(()=>halls.id,{onDelete:'cascade'}),
  userId: text('user_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
  operationId: text('operation_id').notNull(), kind: text('kind').notNull(), createdAt: integer('created_at').notNull(),
}, t => [uniqueIndex('hall_event_operation').on(t.hallId,t.userId,t.operationId),check('hall_event_kind',sql`${t.kind} = 'wave'`)]);
export const hallLanterns = sqliteTable('hall_lanterns', {
  hallId: text('hall_id').notNull().references(()=>halls.id,{onDelete:'cascade'}), day: text('day').notNull(),
  slot: integer('slot').notNull(), userId: text('user_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
  createdAt: integer('created_at').notNull(),
}, t => [primaryKey({columns:[t.hallId,t.day,t.slot]}),uniqueIndex('hall_lantern_person').on(t.hallId,t.day,t.userId),check('hall_lantern_slot',sql`${t.slot} BETWEEN 0 AND 2`)]);

export const friendships = sqliteTable('friendships', {
  id:text('id').primaryKey(), lowId:text('low_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
  highId:text('high_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
  senderId:text('sender_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
  status:text('status').notNull(),revision:integer('revision').notNull(),updatedAt:integer('updated_at').notNull(),
},t=>[uniqueIndex('friendship_pair').on(t.lowId,t.highId),check('friendship_order',sql`${t.lowId} < ${t.highId}`),check('friendship_sender',sql`${t.senderId} IN (${t.lowId},${t.highId})`),check('friendship_status',sql`${t.status} IN ('pending','accepted','declined','cancelled','removed')`),check('friendship_revision',sql`${t.revision} >= 1`)]);

export const hallPresence=sqliteTable('hall_presence',{
 hallId:text('hall_id').notNull().references(()=>halls.id,{onDelete:'cascade'}),userId:text('user_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
 leaseId:text('lease_id').notNull(),generation:integer('generation').notNull(),sequence:integer('sequence').notNull(),slot:integer('slot'),
 x:real('x').notNull(),z:real('z').notNull(),heading:real('heading').notNull(),seatBlend:real('seat_blend').notNull(),updatedAt:integer('updated_at').notNull(),expiresAt:integer('expires_at').notNull(),
},t=>[primaryKey({columns:[t.hallId,t.userId]}),uniqueIndex('presence_slot').on(t.hallId,t.slot),check('presence_slot_range',sql`${t.slot} IS NULL OR ${t.slot} BETWEEN 0 AND 3`),check('presence_revision',sql`${t.generation} >= 1 AND ${t.sequence} >= 0`),check('presence_coordinates',sql`${t.x} BETWEEN -25.8 AND 25.8 AND ${t.z} BETWEEN -19.9 AND 19.9 AND ${t.seatBlend} BETWEEN 0 AND 1`)]);

export const hallRounds=sqliteTable('hall_rounds',{
 id:text('id').primaryKey(),hallId:text('hall_id').notNull().references(()=>halls.id,{onDelete:'cascade'}),
 operationId:text('operation_id').notNull(),status:text('status').notNull(),revision:integer('revision').notNull(),
 createdAt:integer('created_at').notNull(),startsAt:integer('starts_at'),deadline:integer('deadline').notNull(),endedAt:integer('ended_at'),
},t=>[uniqueIndex('hall_round_operation').on(t.hallId,t.operationId),uniqueIndex('hall_one_open_round').on(t.hallId).where(sql`${t.status} IN ('lobby','active')`),check('hall_round_status',sql`${t.status} IN ('lobby','active','complete','timeout','cancelled')`)]);
export const hallRoundMembers=sqliteTable('hall_round_members',{
 roundId:text('round_id').notNull().references(()=>hallRounds.id,{onDelete:'cascade'}),userId:text('user_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),
 nickname:text('nickname').notNull(),ready:integer('ready').notNull(),playing:integer('playing').notNull(),
},t=>[primaryKey({columns:[t.roundId,t.userId]}),check('hall_round_member_flags',sql`${t.ready} IN (0,1) AND ${t.playing} IN (0,1)`)]);
export const hallRoundPickups=sqliteTable('hall_round_pickups',{
 roundId:text('round_id').notNull().references(()=>hallRounds.id,{onDelete:'cascade'}),slot:integer('slot').notNull(),
 userId:text('user_id').notNull().references(()=>accountProfiles.userId,{onDelete:'cascade'}),collectedAt:integer('collected_at').notNull(),
},t=>[primaryKey({columns:[t.roundId,t.slot]}),check('hall_round_shell_slot',sql`${t.slot} BETWEEN 0 AND 5`)]);
