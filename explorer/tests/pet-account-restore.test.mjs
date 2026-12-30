import test from 'node:test';
import assert from 'node:assert/strict';
import { createPetAccountPanel } from '../dist/pet-account.mjs';
import { newPetSave, normalizePetSave } from '../dist/pet-life.mjs';

test('replacing an unbacked account draft requires a current, explicit discard choice', async t => {
  const previous = Object.fromEntries(['document', 'window', 'history', 'location', 'fetch']
    .map(key => [key, globalThis[key]]));
  t.after(() => Object.assign(globalThis, previous));
  const elements = new Map();
  const field = id => {
    if (!elements.has(id)) {
      const events = new Map();
      const element = {
        id, hidden: false, dataset: {}, textContent: '', classList: { toggle() {} },
        focus() { document.activeElement = element; },
        contains() { return false; }, setAttribute() {}, append() {}, replaceChildren() {},
        insertRow() { return field('test-row'); }, insertCell() { return field('test-cell'); },
        addEventListener(type, listener) { events.set(type, listener); },
        click() { return events.get('click')?.(); },
      };
      elements.set(id, element);
    }
    return elements.get(id);
  };
  field('pet-cloud-compare').tHead = { rows: [{ cells: [{}, {}, {}] }] };
  field('pet-cloud-compare').tBodies = [field('test-body')];
  globalThis.document = { getElementById: field, querySelector: () => null, createElement: () => field('test-heading'),
    body: field('test-page'), addEventListener() {}, activeElement: null };
  globalThis.window = { addEventListener() {} };
  globalThis.history = { state: null };
  globalThis.location = { href: 'https://island.test/pet-island' };
  const data = new Map();
  let refuseDraftWrites = false;
  const session = {
    getItem: key => data.get(key) ?? null,
    setItem(key, value) {
      if (refuseDraftWrites && key.startsWith('blue-isle-pet-account-draft-v1:')) throw new Error('Storage is read-only');
      data.set(key, value);
    },
    removeItem: key => data.delete(key),
    key: index => [...data.keys()][index],
    get length() { return data.size; },
  };
  const archive = homeName => normalizePetSave({ ...newPetSave(), homeName });
  const original = archive('云端小屋'), local = archive('本机修改'), guest = archive('访客小屋');
  let working = guest;
  const cloud = { signedIn: true, sessionKey: '1'.repeat(64), revision: 1, archive: original,
    signInPath: '/signin-with-chatgpt?return_to=%2Fpet-island%3Fpet-account%3D1',
    signOutPath: '/signout-with-chatgpt?return_to=%2Fpet-island' };
  const methods = [];
  globalThis.fetch = async (_, request) => {
    methods.push(request.method);
    return Response.json(cloud);
  };
  const panel = createPetAccountPanel({
    session, getArchive: () => working, canLeaveGuest: () => true,
    showAccount: archive => { working = archive; },
    showGuest: () => { working = guest; },
    onWorkspaceChanged() {}, onStatusChanged() {}, onGuestCompletion() {}, onAuthReturn() {},
  });
  await panel.start();
  await field('pet-cloud-restore').click();
  assert.deepEqual(working, original);
  working = local;
  panel.storeDraft(local);
  panel.changed();
  cloud.revision = 2;
  cloud.archive = archive('另一设备的修改');
  await panel.refresh();

  const readCount = methods.length;
  const review = field('pet-cloud-restore-review');
  await field('pet-cloud-use').click();
  assert.equal(review.hidden, false);
  assert.equal(document.activeElement.id, 'pet-cloud-keep-local');
  field('pet-cloud-keep-local').click();
  assert.equal(review.hidden, true);
  assert.deepEqual(working, local);
  assert.equal(panel.hasDraftsNeedingBackup(), true);
  assert.equal(methods.length, readCount);

  await field('pet-cloud-use').click();
  cloud.revision = 3;
  cloud.archive = archive('刚更新的云端小屋');
  await field('pet-cloud-discard-local').click();
  assert.equal(review.hidden, true);
  assert.deepEqual(working, local);
  await field('pet-cloud-discard-local').click();
  assert.equal(methods.length, readCount + 1);
  await field('pet-cloud-use').click();
  await field('pet-cloud-discard-local').click();
  assert.deepEqual(working, cloud.archive);
  assert.deepEqual(methods.slice(readCount), ['GET', 'GET']);
  assert.equal(panel.hasDraftsNeedingBackup(), false);

  await t.test('a confirmed download protects only its exact draft when later storage writes fail', async () => {
    working = archive('备份里的修改');
    assert.equal(panel.storeDraft(working), 'tab');
    panel.changed();
    const downloaded = working;
    const savedDraftKey = 'blue-isle-pet-account-draft-v1:' + cloud.sessionKey;
    const storedDraft = data.get(savedDraftKey);
    cloud.revision = 4;
    cloud.archive = archive('云端更新');
    await panel.refresh();
    await field('pet-cloud-use').click();
    assert.equal(review.hidden, false);

    const beforeConfirmation = methods.length;
    refuseDraftWrites = true;
    assert.equal(panel.markCurrentDraftBackedUp(downloaded), true);
    assert.equal(review.hidden, true);
    assert.equal(data.get(savedDraftKey), storedDraft);
    assert.deepEqual(working, downloaded);
    assert.equal(panel.hasDraftsNeedingBackup(), false);

    working = archive('下载后又修改');
    assert.equal(panel.storeDraft(working), 'memory');
    panel.changed();
    assert.equal(panel.markCurrentDraftBackedUp(downloaded), false);
    assert.equal(panel.hasDraftsNeedingBackup(), true);
    await field('pet-cloud-use').click();
    assert.equal(review.hidden, false);
    assert.equal(methods.length, beforeConfirmation);

    assert.equal(panel.markCurrentDraftBackedUp(working), true);
    await field('pet-cloud-use').click();
    assert.deepEqual(working, cloud.archive);
    assert.deepEqual(methods.slice(beforeConfirmation), ['GET']);
    assert.equal(panel.hasDraftsNeedingBackup(), false);
  });

  field('pet-cloud-guest').click();
  assert.deepEqual(working, guest);
});
