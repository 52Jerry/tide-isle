'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type Pet = { name: string; species: 'cat' | 'dog'; coat: 'frost' | 'silver' | 'slate'; personality: 'calm' | 'curious' };
type Showcase = {
  role: 'owner' | 'member'; pet: Pet | null; current?: Pet | null;
  revision?: number; archiveRevision?: number; sessionKey?: string; error?: string; message?: string;
};
type PendingChange = { sessionKey: string; pet: Pet | null };
type AccessMessage = { text: string; access: number };
type DisplayNotice = AccessMessage & { sessionKey?: string; revision?: number };
type VerifiedShowcase = { data: Showcase; access: number };
const coats = { frost: '冷白', silver: '银灰', slate: '岩蓝' };
const describe = (pet: Pet) => `${coats[pet.coat]}${pet.species === 'cat' ? '小猫' : '小狗'} · ${pet.personality === 'calm' ? '慢悠悠' : '好奇'}`;
const samePet = (a: Pet | null, b: Pet | null) => a === b || Boolean(a && b
  && a.name === b.name && a.species === b.species && a.coat === b.coat && a.personality === b.personality);
const displayNotice = (text: string, { sessionKey, revision }: Showcase, access: number): DisplayNotice =>
  ({ text, sessionKey, revision, access });

function confirmedStatus(pet: Pet | null, wanted: Pet | null) {
  if (samePet(pet, wanted)) return pet ? `已确认「${pet.name}」正在大厅展示。` : '已确认取消宠物展示。';
  if (!pet) return '大厅目前没有展示宠物。请核对当前宠物后再发布。';
  return wanted ? `大厅目前展示的是「${pet.name}」。请核对当前宠物后再更新。`
    : `大厅目前仍在展示「${pet.name}」。如需隐藏，请再次点击「取消展示」。`;
}

export default function HallPet({ hallId, owner, getAccessVersion, petShortcut }: {
  hallId: string; owner: boolean; getAccessVersion: () => number | null; petShortcut: HTMLDivElement | null;
}) {
  const [showcase, setShowcase] = useState<VerifiedShowcase | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<DisplayNotice | null>(null);
  const [readError, setReadError] = useState<AccessMessage | null>(null);
  const card = useRef<HTMLElement | null>(null);
  const retryButton = useRef<HTMLButtonElement | null>(null);
  const focusRecoveredVisit = useRef(false);
  const read = useRef<AbortController | null>(null), write = useRef<AbortController | null>(null);
  const pendingChange = useRef<PendingChange | null>(null);
  const endpoint = '/api/halls/' + hallId + '/pet';
  const access = getAccessVersion();
  const data = showcase?.access === access ? showcase.data : null;
  const currentReadError = readError?.access === access ? readError : null;
  const status = currentReadError?.text ?? (notice?.access === access ? notice.text : '');

  const refresh = useCallback(async () => {
    const requestAccess = getAccessVersion();
    if (requestAccess === null || !navigator.onLine || read.current || write.current) return;
    const controller = new AbortController();
    read.current = controller;
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(endpoint, { cache: 'no-store', credentials: 'same-origin', signal: controller.signal });
      const denied = response.status === 401 || response.status === 403 || (!owner && response.status === 404);
      const value: Showcase | null = !owner && denied ? null : await response.json();
      if (read.current !== controller || controller.signal.aborted ||
          !navigator.onLine || requestAccess !== getAccessVersion()) return;
      if ((!response.ok && !denied) || (response.ok && !value)) {
        throw new Error('展示状态未确认');
      }
      const matchesRole = value?.role === (owner ? 'owner' : 'member');
      const latest = response.ok && matchesRole ? value : null;
      setShowcase(latest ? { data: latest, access: requestAccess } : null);
      if (owner) {
        const pending = pendingChange.current;
        pendingChange.current = null;
        setReadError(latest ? null : { access: requestAccess, text: value?.message || '暂时无法读取宠物展示。' });
        if (pending) {
          setNotice(latest?.sessionKey === pending.sessionKey
            ? displayNotice(confirmedStatus(latest.pet, pending.pet), latest, requestAccess) : null);
        } else {
          setNotice(previous => latest && previous?.access === requestAccess
            && previous.sessionKey === latest.sessionKey && previous.revision === latest.revision ? previous : null);
        }
      } else {
        focusRecoveredVisit.current = Boolean(latest?.pet && document.activeElement === retryButton.current);
        setReadError(null);
      }
    } catch {
      if (read.current === controller && navigator.onLine && requestAccess === getAccessVersion()) {
        setShowcase(null);
        setReadError({ access: requestAccess, text: !owner ? '暂时无法读取大厅宠物。' : pendingChange.current
          ? '暂时无法确认展示状态，请重新读取。' : '暂时无法读取宠物展示。' });
      }
    } finally {
      clearTimeout(timeout);
      if (read.current === controller) read.current = null;
    }
  }, [endpoint, getAccessVersion, owner]);

  useEffect(() => {
    if (access === null) return;
    void refresh();
    const timer = setInterval(() => { if (!document.hidden) void refresh(); }, 5000);
    return () => {
      const pendingRead = read.current;
      read.current = null;
      pendingRead?.abort();
      clearInterval(timer);
    };
  }, [access, refresh]);

  useEffect(() => () => {
    const pendingWrite = write.current;
    write.current = null;
    pendingChange.current = null;
    pendingWrite?.abort();
  }, [endpoint]);

  useEffect(() => {
    const element = card.current;
    const focused = document.activeElement;
    if (!owner || window.location.hash !== '#hall-pet' || !element
        || (focused !== document.body && focused !== element)) return;
    element.scrollIntoView({ block: 'start' });
    element.focus({ preventScroll: true });
  }, [owner]);

  async function change(enabled: boolean) {
    const requestAccess = getAccessVersion();
    if (requestAccess === null || requestAccess !== access || !navigator.onLine ||
        !data?.sessionKey || data.role !== 'owner' || write.current || pendingChange.current) return;
    const snapshot = data;
    const sessionKey = data.sessionKey;
    const wanted = enabled ? snapshot.current ?? null : null;
    const previousRead = read.current;
    read.current = null;
    previousRead?.abort();
    const controller = new AbortController();
    write.current = controller;
    const timeout = setTimeout(() => controller.abort(), 8000);
    setBusy(true);
    setNotice(null);
    setReadError(null);
    try {
      const response = await fetch(endpoint, {
        method: 'PUT', credentials: 'same-origin', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled, sessionKey: snapshot.sessionKey,
          revision: snapshot.revision, archiveRevision: snapshot.archiveRevision }),
      });
      const value: Showcase = await response.json();
      if (write.current !== controller) return;
      if (!navigator.onLine || requestAccess !== getAccessVersion()) throw new Error('展示状态待重新确认');
      const sameOwner = value.role === 'owner' && value.sessionKey === sessionKey;
      if (response.status === 408 || response.status >= 500
          || (response.ok && (!sameOwner || !samePet(value.pet, wanted)))) {
        throw new Error('展示设置未确认');
      }
      if (sameOwner) setShowcase({ data: value, access: requestAccess });
      else if (!response.ok && value.error !== 'no_pet') setShowcase(null);
      const text = response.ok ? enabled ? '宠物已在大厅展示。' : '已取消宠物展示。'
        : value.message || '展示设置暂时无法保存。';
      setNotice(displayNotice(text, sameOwner ? value : snapshot, requestAccess));
    } catch {
      if (write.current === controller) {
        pendingChange.current = { sessionKey, pet: wanted };
        setShowcase(null);
        setNotice(displayNotice('正在确认当前展示状态。', snapshot, requestAccess));
      }
    } finally {
      clearTimeout(timeout);
      if (write.current === controller) {
        write.current = null;
        setBusy(false);
        void refresh();
      }
    }
  }

  if (!owner && !data?.pet) {
    if (!currentReadError || !petShortcut) return null;
    return createPortal(<div className="hall-pet-retry">
      <p id="hall-pet-retry-status" role="status">{currentReadError.text}</p>
      <button ref={retryButton} id="hall-pet-retry" type="button" className="hall-quiet"
        aria-describedby="hall-pet-retry-status" onClick={() => { void refresh(); }}>重新读取大厅宠物</button>
    </div>, petShortcut);
  }
  const pet = data?.pet, current = data?.current;
  const canUpdate = current && !samePet(current, pet ?? null);
  const visit = pet && <a id="hall-pet-open" className="hall-button hall-primary" href={'/pet-visit?hall='+hallId}
    ref={element => {
      if (element && focusRecoveredVisit.current) {
        focusRecoveredVisit.current = false;
        element.focus({ preventScroll: true });
      }
    }}>近看宠物 ↗</a>;
  // Keep the header action tied to the access-checked showcase read.
  return <section id="hall-pet" ref={card} tabIndex={-1} className="hall-card hall-pet" aria-labelledby="hall-pet-title" data-shared={Boolean(pet)}>
    <div className="hall-section-top">
      <div>
        <h2 id="hall-pet-title">大厅宠物</h2>
        {pet && <p className="hall-pet-name"><strong>{pet.name}</strong><span>{describe(pet)}</span></p>}
      </div>
      {owner ? visit : petShortcut && visit && createPortal(visit, petShortcut)}
    </div>
    {owner && <>
      <p className="hall-muted">获准进入大厅的好友和受邀伙伴可以看到你选定的宠物外观。</p>
      {data && (current || !pet) && <p><a id={current ? 'hall-pet-manage' : 'hall-pet-setup'} className="hall-text-link"
        href={'/pet-island?pet-account=1&hallReturn='+encodeURIComponent(hallId)}>{current
          ? '去小屋管理账号宠物' : '去小屋保存一只账号宠物'}</a></p>}
      {data && (current || pet) && <div className="hall-pet-actions">
        {canUpdate &&
          <p>可展示 <strong>{current.name}</strong> · {describe(current)}</p>}
        <button id="hall-pet-toggle" type="button" className={pet ? 'hall-quiet' : 'hall-primary'} disabled={busy}
          onClick={() => { void change(!pet); }}>{pet ? '取消展示' : '发布到大厅'}</button>
        {pet && canUpdate &&
          <button id="hall-pet-update" type="button" disabled={busy} onClick={() => { void change(true); }}>更新为当前宠物</button>}
      </div>}
      {(status || !data) && <p role="status" className="hall-note">{status || '正在读取大厅宠物…'}</p>}
      {currentReadError && <button type="button" className="hall-quiet" onClick={() => { void refresh(); }}>重新读取展示状态</button>}
    </>}
  </section>;
}
