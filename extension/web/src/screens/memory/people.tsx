// Person types and name helpers shared by the screens.
import { useEffect, useState } from "preact/hooks";
import { josa } from "../../lib/josa.ts";
import { KIND, quoteLine, type MmInfo, type MmStore } from "./mm.ts";
import { EmptyNote, Ko, SceneLinks, Section, Tag, useMem, useShown, type MemTab } from "./parts.tsx";
import { sw } from "./words.ts";

interface Edits {
  has: (tab: MemTab) => boolean;
}

export interface MmStateCard {
  name: string;
  location?: string | null;
  outfit?: string | null;
  injuries?: string[];
  carrying?: string[];
  mood?: string | null;
  other?: string | null;
  sources?: Record<string, string>;
  asOf?: { scene?: string | null; number?: number | null } | null;
  evidence?: Array<{ number: number; sentence: number }>;
}
export interface MmNote {
  id: string;
  who: string;
  text: string;
  when?: string | null;
  kind?: string;
  star?: boolean;
  sceneId?: string | null;
  edited?: boolean;
  userKept?: boolean;
  [key: string]: unknown;
}
export interface MmAddressEntry {
  id: string;
  from: string;
  to: string;
  term: string;
  count?: number;
  pairWith?: string | null;
  pairOf?: string | null;
  off?: boolean;
  source?: string;
  [key: string]: unknown;
}
export interface MmWorld {
  characterState?: boolean;
  places?: boolean;
  keepsakes?: boolean;
  notebook?: boolean;
  notes?: Record<string, MmNote[]>;
  notebookLanguage?: string;
  notebookWriteLanguage?: string;
  trackers?: { items?: Array<{ id: string; label: string; status?: { text?: string }; inject?: string; [key: string]: unknown }>; [key: string]: unknown };
  cards?: MmStateCard[];
  placeList?: unknown[];
  keepList?: unknown[];
  sceneTitles?: Record<string, string>;
}

export function personNames(store: MmStore | null, info: MmInfo | null, world: MmWorld | null): string[] {
  const set = new Set<string>([...(store?.cast ?? info?.cast ?? []), ...(store?.personas ?? info?.personas ?? [])]);
  for (const c of world?.cards ?? []) set.add(c.name);
  for (const f of store?.facts ?? []) if (f.about) set.add(f.about);
  return [...set].filter(Boolean);
}
const clip = (text: string, n: number) => (text.length > n ? `${text.slice(0, n)}…` : text);

export function PersonTab({ world, entries, focus, edits }: { world: MmWorld | null; entries: MmAddressEntry[] | null; focus: string | null; edits: Edits }) {
  const { store, info, chatId, trim } = useMem();
  const [open, setOpen] = useState<string>("");
  useEffect(() => setOpen(""), [chatId]);
  useEffect(() => {
    if (!focus) return;
    setOpen(focus);
    requestAnimationFrame(() => document.querySelector(`[data-person="${CSS.escape(focus)}"]`)?.scrollIntoView({ block: "start" }));
  }, [focus]);

  if (!store) return <div class="loading">펼치는 중…</div>;
  const people = personNames(store, info, world);
  if (!people.length) return <EmptyNote title="아직 인물이 없어요.">장면이 정리되면 나온 사람들이 여기에 모여요.</EmptyNote>;

  return (
    <>
      <p class="field-hint mem-lead">
        {trim
          ? sw("사람마다 이 방에서 정리된 알게 된 사실을 모았어요. '자세히'를 누르면 끝나지 않은 일, 함께한 장면, 주고받은 대사까지 볼 수 있어요.")
          : sw("사람마다 이 방에서 정리된 지금 상태, 알게 된 사실, 수첩을 모았어요. '자세히'를 누르면 부르는 말, 끝나지 않은 일, 함께한 장면, 주고받은 대사까지 볼 수 있어요.")}
      </p>
      <div class="mem-list">
        {people.map((p) => (
          <PersonCard key={p} name={p} world={world} entries={entries} edits={edits} open={open === p} onToggle={() => setOpen(open === p ? "" : p)} />
        ))}
      </div>
      <span class="field-hint">사람이 {people.length}명 있어요. 이름이 둘로 나뉜 사람은 이름 정리에서 합쳐요.</span>
    </>
  );
}

function PersonCard({ name, world, entries, edits, open, onToggle }: { name: string; world: MmWorld | null; entries: MmAddressEntry[] | null; edits: Edits; open: boolean; onToggle: () => void }) {
  const { store, trim } = useMem();
  const shown = useShown();
  const all = store?.facts ?? [];
  const facts = all.filter((f) => f.about === name && !(f.replacedBy && all.some((x) => x.id === f.replacedBy)));
  const notes = world?.notes?.[name] ?? [];
  const card = (world?.cards ?? []).find((c) => c.name === name) ?? null;
  const now = card ? [card.location, ...(card.carrying ?? []), ...(card.injuries ?? []), card.mood, card.other].filter((x): x is string => Boolean(x)).map((x) => shown(x)) : [];
  const empty = !now.length && !facts.length && !notes.length;
  return (
    <div class={`mem-panel mem-person${open ? " is-open" : ""}`} data-person={name}>
      <div class="mem-panel-h">
        <b>{shown(name)}</b>
        <button class="btn small" aria-expanded={open} onClick={onToggle}>
          {open ? "접기" : "자세히"}
        </button>
      </div>
      <dl class="mem-rows mem-person-rows">
        {now.length > 0 && (
          <div>
            <dt>지금</dt>
            <dd>{now.join(", ")}</dd>
          </div>
        )}
        {facts.length > 0 && (
          <div>
            <dt>알게 된 사실</dt>
            <dd>
              {facts.length}개<span class="field-hint mem-person-last">{clip(shown(facts.at(-1)!.text), 40)}</span>
            </dd>
          </div>
        )}
        {notes.length > 0 && (
          <div>
            <dt>수첩</dt>
            <dd>
              {notes.length}개<span class="field-hint mem-person-last">{clip(shown(notes.at(-1)!.text), 40)}</span>
            </dd>
          </div>
        )}
      </dl>
      {empty && <span class="field-hint">{trim ? sw("이 방의 기억에 아직 이 사람에 대해 알게 된 사실이 없어요.") : sw("이 방의 기억에 아직 이 사람의 상태, 사실, 수첩이 없어요.")}</span>}
      {open && <PersonDetail name={name} world={world} entries={entries} edits={edits} />}
    </div>
  );
}

function PersonDetail({ name, world, entries, edits }: { name: string; world: MmWorld | null; entries: MmAddressEntry[] | null; edits: Edits }) {
  const { store, threads, jump, trim } = useMem();
  const shown = useShown();
  if (!store) return null;
  const all = store.facts;
  const facts = all.filter((f) => f.about === name && !(f.replacedBy && all.some((x) => x.id === f.replacedBy)));
  const notes = world?.notes?.[name] ?? [];
  const card = (world?.cards ?? []).find((c) => c.name === name) ?? null;
  const items = (threads ?? []).filter((t) => t.status === "open" && !t.plan && [t.who, t.toward].some((n) => n && String(n).includes(name)));
  const scenes = store.scenes.filter((s) => !s.ooc && (s.present ?? []).includes(name));
  const quotes: Array<{ sceneId: string; who: string; text: string; ko: string | null }> = [];
  for (const scene of [...store.scenes].reverse())
    for (const e of scene.events ?? [])
      for (const q of e.quotes ?? [])
        if ((q.by === name || q.to === name) && quotes.length < 12) {
          const l = quoteLine(q);
          quotes.push({ sceneId: scene.id, who: l.who, text: l.text, ko: q.translation ? null : q.text });
        }
  const calls = entries ?? [];
  const label = (e: MmAddressEntry) => {
    const t = calls.find((x) => x.id === e.pairWith);
    return t ? `${e.term}(${t.term})` : e.term;
  };
  const mine = calls.filter((e) => (e.from === name || e.to === name) && !(e.pairOf && calls.some((x) => x.id === e.pairOf)));
  const own = mine.filter((e) => e.from === name);
  const theirs = mine.filter((e) => e.to === name && e.from !== name);
  const who = shown(name);
  const field = (title: string, value: string | string[] | null | undefined) => {
    const list = (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean);
    return list.length ? (
      <div>
        <dt>{title}</dt>
        <dd>{list.map((x) => shown(x)).join(", ")}</dd>
      </div>
    ) : null;
  };
  return (
    <div class="mem-person-detail">
      {trim ? null : card ? (
        <dl class="mem-rows mem-person-rows">
          {field("있는 곳", card.location)}
          {field("차림", card.outfit)}
          {field("다친 곳", card.injuries)}
          {field("가진 것", card.carrying)}
          {field("기분", card.mood)}
          {field("그 밖", card.other)}
        </dl>
      ) : (
        <span class="field-hint">지금 상태 기록이 없어요. 설정의 추가 기능에서 '인물 현재 상태'를 켜면 새로 정리하는 장면부터 채워져요.</span>
      )}
      {own.length > 0 && (
        <p class="mem-person-calls">
          <b>{josa(who, "이/가")} 부르는 말</b>
          {own.map((e) => (
            <span key={e.id}>
              {shown(e.to)}: “{label(e)}”
            </span>
          ))}
        </p>
      )}
      {theirs.length > 0 && (
        <p class="mem-person-calls">
          <b>{josa(who, "을/를")} 부르는 말</b>
          {theirs.map((e) => (
            <span key={e.id}>
              {shown(e.from)}: “{label(e)}”
            </span>
          ))}
        </p>
      )}
      {trim ? (
        <div class="btn-row">
          <button class="btn small" onClick={() => jump({ tab: "names" })}>
            이름 고치기
          </button>
        </div>
      ) : edits.has("world") && edits.has("names") ? (
        <div class="btn-row">
          <button class="btn small" onClick={() => jump({ tab: "world" })}>
            상태 고치기
          </button>
          <button class="btn small" onClick={() => jump({ tab: "names" })}>
            이름과 부르는 말 고치기
          </button>
        </div>
      ) : edits.has("names") ? (
        <div class="btn-row">
          <button class="btn small" onClick={() => jump({ tab: "names" })}>
            이름과 부르는 말 고치기
          </button>
        </div>
      ) : null}
      <Section title="알게 된 사실" count={facts.length} open>
        {facts.length ? (
          <div class="mem-rows">
            {facts.map((f) => (
              <button key={f.id} class="mem-link" onClick={() => jump({ tab: "facts", fact: f.id })}>
                <span class="mem-link-id">{f.id}</span>
                <span class="mem-link-title">{shown(f.text)}</span>
                {f.state && f.sceneId && <small>{f.sceneId} 기준</small>}
              </button>
            ))}
          </div>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
      </Section>
      {!trim && (
      <Section title="수첩" count={notes.length} open={false} hint="본인만 아는 다짐이에요.">
        {notes.length ? (
          <>
            <div class="mem-rows">
              {notes.map((n) => (
                <p key={n.id} class="mem-person-note">
                  {n.star && <Tag tone="ink">중요</Tag>}
                  {n.when && <small class="field-hint">{shown(n.when)}</small>}
                  <span>{shown(n.text)}</span>
                </p>
              ))}
            </div>
            {edits.has("notebook") && (
              <div class="btn-row">
                <button class="btn small" onClick={() => jump({ tab: "notebook" })}>
                  수첩에서 고치기
                </button>
              </div>
            )}
          </>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
      </Section>
      )}
      <Section title="이 사람의 끝나지 않은 일" count={items.length} open={items.length > 0}>
        {items.length ? (
          <div class="mem-rows">
            {items.map((t) => (
              <button key={t.id} class="mem-link" onClick={() => jump({ tab: t.kind === "promise" ? "promises" : "ledger", thread: t.id })}>
                <span class="mem-link-id">{t.id}</span>
                <span class="mem-link-title">{shown(t.title)}</span>
                <small>{KIND[t.kind] ?? t.kind}</small>
              </button>
            ))}
          </div>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
      </Section>
      <Section title="함께한 장면" count={scenes.length} open={false} hint={scenes.length > 30 ? "최근 30개만 보여요." : undefined}>
        {scenes.length ? <SceneLinks ids={scenes.slice(-30).map((s) => s.id)} /> : <span class="field-hint">없어요.</span>}
      </Section>
      <Section title="주고받은 대사" count={quotes.length} open={false} hint="최근 12개예요.">
        {quotes.length ? (
          <div class="mem-rows">
            {quotes.map((q, i) => (
              <button key={i} class="mem-quote mem-person-quote" onClick={() => jump({ tab: "scenes", scene: q.sceneId })}>
                <small class="field-hint">
                  {q.sceneId} {q.who}
                </small>
                <span class="mem-quote-text">{q.text}</span>
                {q.ko && <Ko text={q.ko} />}
              </button>
            ))}
          </div>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
      </Section>
    </div>
  );
}
