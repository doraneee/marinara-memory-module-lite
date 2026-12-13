// 사실 › 수첩 · 장소 · 상태: notes each person keeps, current state, places, keepsakes and trackers.
import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { SelectBox } from "../../components/Library.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { quoted } from "../../lib/josa.ts";
import { lite, mm, room } from "./mm.ts";
import { applyKoFixes, EmptyNote, FoldBox, Ko, KoFix, MoreButton, SceneLink, Section, Select, Tag, TextField, useMem, useShown, type KoFixes } from "./parts.tsx";
import type { MmNote, MmStateCard, MmWorld } from "./people.tsx";
import { sw } from "./words.ts";

export interface MmPlace {
  id: string;
  name: string;
  description?: string | null;
  layout?: string | null;
  features?: string[];
  aliases?: string[];
  scenes?: string[];
  firstSeen?: { scene?: string | null } | null;
  lastSeen?: { scene?: string | null } | null;
  sources?: Record<string, string>;
}
export interface MmKeepsake {
  id: string;
  name: string;
  owner?: string | null;
  from?: string | null;
  meaning?: string | null;
  status?: string | null;
  aliases?: string[];
  gotAt?: { scene?: string | null; date?: string | null } | null;
  history?: Array<{ event: string; scene?: string | null }>;
  sources?: Record<string, string>;
}
export interface MmTracker {
  id: string;
  type: "count" | "until" | "cycle";
  label: string;
  scope: "room" | "person" | "pair";
  people?: string[];
  clock: "story" | "real";
  inject: "present" | "always" | "never";
  count?: { start?: string; firstDay?: number };
  until?: { target?: string };
  cycle?: { every?: number; unit?: string; length?: number; predict?: string; starts?: string[] };
  status?: { ok?: boolean; text?: string; today?: string | null };
}
export interface MmTrackers {
  storyDate?: string | null;
  realDate?: string;
  items: MmTracker[];
  suggestions?: Array<{ id: string; text: string; sceneId?: string | null }>;
  applied?: Array<{ id: string; text: string; sceneId?: string | null }>;
  people?: string[];
}

const toLines = (list?: string[] | null) => (list ?? []).join("\n");
const sceneOf = (world: MmWorld | null, id: string | null | undefined) => (id ? { id, title: world?.sceneTitles?.[id] ?? "" } : null);

function FeatureOff({ children }: { children: ComponentChildren }) {
  const { jump } = useMem();
  return (
    <div class="mem-note" role="status">
      <span>{children}</span>
      <button class="btn small" onClick={() => jump({ tab: "settings" })}>
        설정의 추가 기능에서 켜기
      </button>
    </div>
  );
}

const NOTE_KIND: Record<string, string> = { about: "대하는 법", heart: "속마음과 다짐" };
const LANG_NAME: Record<string, string> = { ko: "한국어", en: "영어", zh: "중국어" };

export function NotebookTab({ world }: { world: MmWorld | null }) {
  const { info, act, chatId } = useMem();
  const shown = useShown();
  const [edit, setEdit] = useState<string | null>(null);
  if (!world) return <div class="loading">펼치는 중…</div>;
  if (!world.notebook) return <FeatureOff>{sw("이 방에서는 인물의 수첩이 꺼져 있어요.")}</FeatureOff>;

  const people = Object.entries(world.notes ?? {});
  const all = people.flatMap(([, list]) => list);
  const editing = edit ? (all.find((n) => n.id === edit) ?? null) : null;
  const job = (info?.notebookJob ?? { state: "idle" }) as { state?: string; stage?: string | null; done?: number; total?: number; kept?: number; error?: string | null; stats?: Record<string, number> };
  const dropped = ["repeat", "copied", "noEvidence", "notAllowed", "tooMany"].reduce((n, k) => n + (job.stats?.[k] ?? 0), 0);
  const rebuild = (body: { all?: boolean; stop?: boolean }, done: string) => void act(() => mm.post(room(chatId, "/notebook/rebuild"), body), done, ["info"]);
  const language = world.notebookLanguage || "write";

  return (
    <>
      <p class="field-hint mem-lead">
        {sw("인물마다 마음에 담아 둔 것을 그 인물 시점의 짧은 메모로 적어 둬요. 말투는 흉내 내지 않고, 답장을 쓰는 모델이 캐릭터의 말투로 풀어내요. '대하는 법'은 그 인물이 상대를 어떻게 보고 어떻게 대하기로 했는지, '속마음과 다짐'은 마음에 걸리는 것과 하기로 정한 것이에요. 상대가 어떤 사람인지 같은 사실은 알게 된 사실이 맡아요. ⋮ 를 누르면 고치거나 지워요.")}
      </p>
      <Section title="수첩 언어" open={false} hint={sw("메모는 말투 없는 메모체라 어느 언어로 적어도 돼요. 기억을 영어로 정리하는 방은 영어로 두면 답장에 넣을 때 번역이 필요 없고, 여기에는 한국어 번역이 같이 보여요.")}>
        <Select
          label="새 메모를 적을 언어"
          value={language}
          options={[
            ["write", `기억 정리 언어를 따라가요${LANG_NAME[world.notebookWriteLanguage ?? ""] ? ` (지금은 ${LANG_NAME[world.notebookWriteLanguage!]})` : ""}`],
            ["character", "인물이 말하는 언어 (한국어를 같이 적는 인물은 한국어)"],
            ["ko", "한국어"],
            ["en", "영어"],
            ["zh", "중국어 (간체)"],
          ]}
          onChange={(value) => void act(() => mm.post(room(chatId, "/notebook/language"), { language: value }), "수첩 언어를 바꿨어요. 새로 적는 메모부터 그 언어로 적어요.", ["world"])}
          hint="바꾸면 새로 적는 메모부터 그 언어로 적어요. 지금 메모까지 바꾸려면 아래 '모든 장면 다시 받기'를 눌러 주세요."
        />
      </Section>
      <Section
        title="수첩만 다시 받기"
        open={job.state === "running" || job.state === "error"}
        hint={sw("이미 정리된 장면의 원문을 다시 읽고 인물의 수첩만 적어요. 장면 기억은 그대로이고, 몇 장면씩 묶어 뒤에서 처리해서 그동안 채팅을 계속할 수 있어요.")}
      >
        {job.state === "running" && (
          <p class="mem-note" role="status">
            수첩을 받는 중이에요{job.stage ? `: ${job.stage}` : ""}{sw(". 채팅은 그대로 계속해도 돼요.")}
          </p>
        )}
        {job.state === "done" && (
          <span class="field-hint">
            지난번에는 장면 {job.done ?? 0}개를 읽고 메모 {job.kept ?? 0}개를 적었어요{dropped ? `(겹치거나 근거가 없는 ${dropped}개는 뺐어요)` : ""}.{job.total === 0 ? " 다시 받을 장면이 없었어요." : ""}
          </span>
        )}
        {job.state === "stopped" && (
          <span class="field-hint">
            멈췄어요. 장면 {job.done ?? 0}/{job.total ?? 0}개까지 읽고 메모 {job.kept ?? 0}개를 적었어요. 나머지 장면의 메모는 그대로예요.
          </span>
        )}
        {job.state === "error" && (
          <p class="mem-note warn" role="alert">
            수첩 받기가 멈췄어요. {job.error ?? ""}
            {job.done ? ` (장면 ${job.done}/${job.total ?? 0}개까지 저장했어요)` : ""}
          </p>
        )}
        {job.state === "running" ? (
          <div class="btn-row">
            <button class="btn small" onClick={() => rebuild({ stop: true }, "수첩 받기를 멈추는 중이에요.")}>
              <Icon name="stop" />
              멈추기
            </button>
          </div>
        ) : (
          <>
            <div class="btn-row">
              <button class="btn small" onClick={() => rebuild({ all: false }, sw("수첩 받기를 시작했어요. 채팅은 계속해도 돼요."))}>
                빈 장면과 상황 없는 메모만 받기
              </button>
              <button
                class="btn small"
                onClick={async () => {
                  if (await confirm("모든 장면의 수첩을 다시 받을까요?", { body: "지금 메모를 장면에서 새로 적은 것으로 바꿔요. 중요 표시, 직접 고친 메모, 지운 메모는 그대로 지켜져요. 정리 모델을 써요.", ok: "다시 받기" }))
                    rebuild({ all: true }, sw("수첩 받기를 시작했어요. 채팅은 계속해도 돼요."));
                }}
              >
                모든 장면 다시 받기
              </button>
            </div>
            <span class="field-hint">'빈 장면과 상황 없는 메모만 받기'는 메모가 없는 장면과, 상황 줄이 생기기 전에 적힌 메모가 있는 장면만 읽어요.</span>
          </>
        )}
      </Section>
      <p class="field-hint">
        {sw("메모마다 상황(그때 무슨 일이 있었는지)이 같이 적혀 답장에도 같이 들어가요. 답장에는 지금 장면에 있는 인물의 것만 들어가요. 인물마다 핵심 셋(중요 표시 먼저, 그다음 최근 것)은 늘 들어가고, 지금 대화와 뜻이 가까운 것 셋까지 더 들어가요(임베딩이 없으면 낱말로 찾아요). 다른 인물은 이 수첩을 모르는 것으로 다뤄요. 내 캐릭터(페르소나)의 수첩은 만들지 않아요.")}
      </p>
      {people.length ? (
        people.map(([who, list]) => (
          <Section key={who} title={`${shown(who)}의 수첩`} count={list.some((n) => n.star) ? `${list.length}개, 중요 ${list.filter((n) => n.star).length}` : list.length} open={people.length === 1}>
            <div class="mem-rows">
              {list.map((n) => (
                <div key={n.id} class="mem-sub-card mem-nbnote" data-note={n.id}>
                  <div class="mem-nbnote-main">
                    <span class="mem-tags">
                      <Tag tone={n.kind === "heart" ? "ink" : undefined}>{NOTE_KIND[n.kind ?? ""] ?? n.kind}</Tag>
                      {n.star && <Tag tone="ok">중요</Tag>}
                      {typeof n.about === "string" && n.about && <Tag>{shown(n.about)}에 대해</Tag>}
                      {n.edited && <Tag>직접 고침</Tag>}
                    </span>
                    {n.when && <span class="field-hint">{shown(n.when)}</span>}
                    <span class="mem-nbnote-text">{n.text}</span>
                    <Ko text={n.text} />
                    {n.sceneId && <SceneLink scene={sceneOf(world, n.sceneId)} />}
                  </div>
                  <MoreButton label={`${who}의 메모 고치기`} onClick={() => setEdit(n.id)} />
                </div>
              ))}
            </div>
          </Section>
        ))
      ) : (
        <EmptyNote title="아직 수첩이 없어요.">켠 뒤에 정리되는 장면부터 채워져요. 이미 정리한 장면은 위의 '수첩만 다시 받기'로 받을 수 있어요.</EmptyNote>
      )}
      {editing && <NoteSheet key={editing.id} note={editing} onClose={() => setEdit(null)} />}
    </>
  );
}

function NoteSheet({ note, onClose }: { note: MmNote; onClose: () => void }) {
  const { act, chatId, ko } = useMem();
  const [text, setText] = useState(note.text);
  const [when, setWhen] = useState(note.when ?? "");
  const [fixes, setFixes] = useState<KoFixes>({});
  const dirty = text !== note.text || when !== (note.when ?? "") || Object.keys(fixes).length > 0;
  const send = (body: Record<string, unknown>, done: string) => act(() => mm.post(room(chatId, "/notebook"), { id: note.id, ...body }), done, ["world"]);
  const save = async () => {
    const ok = await act(async () => mm.post(room(chatId, "/notebook"), { action: "edit", id: note.id, ...(await applyKoFixes(chatId, ko, fixes, { text, when })) }), "메모를 저장했어요.", ["world"]);
    if (ok) onClose();
  };
  const remove = async () => {
    if (!(await confirm("이 메모를 지울까요?", { body: "지운 메모는 장면을 다시 읽어도 다시 적지 않아요.", ok: "지우기", danger: true }))) return;
    if (await send({ action: "delete" }, "메모를 지웠어요.")) onClose();
  };
  return (
    <Sheet
      title={
        <>
          메모 고치기<span class="mem-sub">{note.who}</span>
        </>
      }
      onClose={onClose}
      dirty={dirty}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void remove()}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn primary" disabled={!text.trim()} onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      <div class="mem-sheet-tools">
        <button
          class={`chip${note.star ? " on" : ""}`}
          aria-pressed={Boolean(note.star)}
          onClick={() => void send({ action: note.star ? "unstar" : "star" }, note.star ? "중요 표시를 뺐어요." : "중요로 표시했어요. 이 인물이 장면에 있으면 늘 먼저 들어가요.")}
        >
          <Icon name="pin" />
          중요
        </button>
      </div>
      <TextField label="상황" value={when} onValue={setWhen} placeholder="그때 무슨 일이 있었는지" hint="비어 있으면 '수첩만 다시 받기'로 채워져요." />
      <KoFix src={note.when} fixes={fixes} onFixes={setFixes} />
      <TextField label="메모" value={text} onValue={setText} long rows={4} hint="고친 메모는 장면을 다시 읽어도 그대로 지켜져요." />
      <KoFix src={note.text} fixes={fixes} onFixes={setFixes} />
    </Sheet>
  );
}

type Edit = { kind: "state"; name: string } | { kind: "place"; id: string } | { kind: "keep"; id: string } | { kind: "tracker"; id: string | null } | null;

export function WorldTab({ world }: { world: MmWorld | null }) {
  const { convo, lean } = useMem();
  const [edit, setEdit] = useState<Edit>(null);
  if (!world) return <div class="loading">펼치는 중…</div>;
  const trackers = (world.trackers as unknown as MmTrackers | undefined) ?? null;
  const off = !world.characterState && !world.places && !world.keepsakes && !trackers;
  const cards = world.cards ?? [];
  const places = (world.placeList ?? []) as MmPlace[];
  const keeps = (world.keepList ?? []) as MmKeepsake[];
  const card = edit?.kind === "state" ? (cards.find((c) => c.name === edit.name) ?? null) : null;
  const place = edit?.kind === "place" ? (places.find((p) => p.id === edit.id) ?? null) : null;
  const keep = edit?.kind === "keep" ? (keeps.find((k) => k.id === edit.id) ?? null) : null;
  return (
    <>
      <p class="field-hint mem-lead">
        {lean
          ? "장면을 정리할 때 같은 모델 호출에서 같이 읽어 둔 장소의 모습이에요. 켠 뒤에 새로 정리하는 장면부터 채워지고, 원문에 보인 것만 적어요. 직접 고친 항목은 잠겨서 저절로 적는 기록이 덮어쓰지 않아요."
          : convo
          ? "장면을 정리할 때 같은 모델 호출에서 같이 읽어 둔 소중한 물건과, 날짜를 세는 트래커예요. 켠 뒤에 새로 정리하는 장면부터 채워지고, 원문에 보인 것만 적어요. 직접 고친 항목은 잠겨서 저절로 적는 기록이 덮어쓰지 않아요. 인물 현재 상태와 장소 기억은 문자 방에서는 쓰지 않아요."
          : "장면을 정리할 때 같은 모델 호출에서 같이 읽어 둔 인물의 현재 상태, 장소의 모습, 소중한 물건이에요. 켠 뒤에 새로 정리하는 장면부터 채워지고, 원문에 보인 것만 적어요. 직접 고친 항목은 잠겨서 저절로 적는 기록이 덮어쓰지 않아요."}
      </p>
      {off && <FeatureOff>{lean ? sw("이 방에서는 장소 기억이 꺼져 있어요.") : convo ? sw("이 방에서는 소중한 물건, 날짜·주기 트래커가 모두 꺼져 있어요.") : sw("이 방에서는 인물 현재 상태, 장소 기억, 소중한 물건, 날짜·주기 트래커가 모두 꺼져 있어요.")}</FeatureOff>}
      {world.characterState && <StateSection world={world} cards={cards} onEdit={(name) => setEdit({ kind: "state", name })} />}
      {world.places && <PlacesSection world={world} places={places} onEdit={(id) => setEdit({ kind: "place", id })} />}
      {world.keepsakes && <KeepsSection world={world} keeps={keeps} onEdit={(id) => setEdit({ kind: "keep", id })} />}
      {trackers && <TrackersSection world={world} trackers={trackers} onEdit={(id) => setEdit({ kind: "tracker", id })} />}
      {card && <StateSheet key={card.name} card={card} onClose={() => setEdit(null)} />}
      {place && <PlaceSheet key={place.id} place={place} others={places.filter((p) => p.id !== place.id)} onClose={() => setEdit(null)} />}
      {keep && <KeepSheet key={keep.id} keep={keep} others={keeps.filter((k) => k.id !== keep.id)} onClose={() => setEdit(null)} />}
      {edit?.kind === "tracker" && trackers && <TrackerSheet key={edit.id ?? "new"} item={edit.id ? (trackers.items.find((t) => t.id === edit.id) ?? null) : null} people={trackers.people ?? []} onClose={() => setEdit(null)} />}
    </>
  );
}

function AddRow({ label, placeholder, extra, onAdd }: { label: string; placeholder: string; extra?: { placeholder: string }; onAdd: (name: string, more: string) => Promise<boolean> }) {
  const [name, setName] = useState("");
  const [more, setMore] = useState("");
  return (
    <form
      class="inline-add mem-add"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        if (await onAdd(name.trim(), more.trim())) {
          setName("");
          setMore("");
        }
      }}
    >
      <input class="input" value={name} placeholder={placeholder} aria-label={label} onInput={(e) => setName((e.target as HTMLInputElement).value)} />
      {extra && <input class="input" value={more} placeholder={extra.placeholder} aria-label={extra.placeholder} onInput={(e) => setMore((e.target as HTMLInputElement).value)} />}
      <button class="btn small primary" type="submit" disabled={!name.trim()}>
        <Icon name="plus" />
        더하기
      </button>
    </form>
  );
}

function Row({ label, value, locked }: { label: string; value?: string | string[] | null; locked?: boolean }) {
  const shown = useShown();
  const list = (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean);
  if (!list.length) return null;
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {list.map((x) => shown(x)).join(", ")}
        {locked && <small class="field-hint mem-locked">직접 고침</small>}
      </dd>
    </div>
  );
}

const STATE_FIELDS: Array<[keyof MmStateCard & string, string, "text" | "list"]> = [
  ["location", "있는 곳", "text"],
  ["outfit", "옷차림", "text"],
  ["injuries", "다친 곳", "list"],
  ["carrying", "가진 것", "list"],
  ["mood", "기분", "text"],
  ["other", "그 밖", "text"],
];
function StateSection({ world, cards, onEdit }: { world: MmWorld; cards: MmStateCard[]; onEdit: (name: string) => void }) {
  const { act, chatId } = useMem();
  const shown = useShown();
  return (
    <Section title="인물 현재 상태" count={`${cards.length}명`} hint={sw("장면에서 상태가 바뀐 인물만 이어서 기록해요(나은 곳, 내려놓은 물건은 빠져요). 답장에는 지금 장면에 있는 사람의 상태만 한 줄로 들어가요.")}>
      {cards.length ? (
        <div class="mem-rows">
          {cards.map((c) => (
            <div key={c.name} class="mem-sub-card mem-wcard" data-card={c.name}>
              <div class="mem-wcard-main">
                <b class="mem-title">{shown(c.name)}</b>
                <dl class="mem-rows mem-person-rows">
                  {STATE_FIELDS.map(([key, label]) => (
                    <Row key={key} label={label} value={c[key] as string | string[] | null | undefined} locked={c.sources?.[key] === "user"} />
                  ))}
                </dl>
                {c.asOf?.scene ? <SceneLink scene={sceneOf(world, c.asOf.scene)} label="기준 장면" /> : <span class="field-hint">저절로 적힌 것이 없어요(직접 적은 카드).</span>}
                {(c.asOf?.scene || (c.evidence ?? []).length > 0) && (
                  <span class="field-hint">
                    {c.asOf?.scene ? sw`${c.asOf.number ?? ""}번 메시지까지` : ""}
                    {(c.evidence ?? []).length > 0 ? ` 근거 ${c.evidence!.map((e) => `#${e.number}.${e.sentence}`).join(" ")}` : ""}
                  </span>
                )}
              </div>
              <MoreButton label={`${c.name} 상태 고치기`} onClick={() => onEdit(c.name)} />
            </div>
          ))}
        </div>
      ) : (
        <span class="field-hint">아직 없어요. 켠 뒤에 정리되는 장면부터 채워져요.</span>
      )}
      <span class="field-label">인물 카드 직접 더하기</span>
      <AddRow label="인물 이름" placeholder="인물 이름" onAdd={(name) => act(() => mm.post(room(chatId, "/state"), { action: "add", name }), "인물 카드를 더했어요.", ["world"])} />
    </Section>
  );
}

function Unlock({ onUnlock }: { onUnlock: () => void }) {
  return (
    <span class="mem-unlock">
      <small class="field-hint">직접 고친 항목이에요.</small>
      <button class="btn small" onClick={onUnlock}>
        저절로 채우기로 되돌리기
      </button>
    </span>
  );
}

function StateSheet({ card, onClose }: { card: MmStateCard; onClose: () => void }) {
  const { act, chatId } = useMem();
  const start = Object.fromEntries(STATE_FIELDS.map(([key, , kind]) => [key, kind === "list" ? toLines(card[key] as string[] | undefined) : String(card[key] ?? "")]));
  const [form, setForm] = useState<Record<string, string>>(start);
  const changed = STATE_FIELDS.filter(([key]) => form[key] !== start[key]);
  const post = (body: Record<string, unknown>) => mm.post(room(chatId, "/state"), { name: card.name, ...body });
  const save = async () => {
    const ok = await act(async () => {
      for (const [key] of changed) await post({ action: "set", field: key, value: form[key] });
    }, "고친 항목을 저장했어요. 이 항목은 저절로 적는 기록이 덮어쓰지 않아요.", ["world"]);
    if (ok) onClose();
  };
  const reset = async () => {
    if (!(await confirm(`${card.name} 카드의 직접 고침을 모두 지울까요?`, { body: "직접 고친 항목이 모두 풀리고, 장면에서 저절로 적은 것만 남아요. 직접 더한 카드는 사라져요.", ok: "지우기", danger: true }))) return;
    if (await act(() => post({ action: "reset" }), "카드의 직접 고침을 지웠어요.", ["world"])) onClose();
  };
  return (
    <Sheet
      title={
        <>
          상태 고치기<span class="mem-sub">{card.name}</span>
        </>
      }
      onClose={onClose}
      dirty={changed.length > 0}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void reset()}>
            <Icon name="trash" />
            직접 고침 모두 지우기
          </button>
          <button class="btn primary" disabled={!changed.length} onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      {STATE_FIELDS.map(([key, label, kind]) => (
        <div key={key} class="mem-wfield">
          <TextField label={label} value={form[key] ?? ""} onValue={(v) => setForm({ ...form, [key]: v })} long={kind === "list"} rows={2} placeholder={kind === "list" ? "한 줄에 하나씩" : "없음"} />
          <Ko text={kind === "list" ? null : (card[key] as string | null | undefined)} />
          {card.sources?.[key] === "user" && <Unlock onUnlock={() => void act(() => post({ action: "unlock", field: key }), "저절로 채우기로 되돌렸어요.", ["world"]).then((ok) => ok && onClose())} />}
        </div>
      ))}
    </Sheet>
  );
}

interface SameMember {
  id: string;
  name: string;
  scenes: number;
  unsure: boolean;
  why: "spot" | "same" | "pass" | "room" | "ai" | null;
}
interface SameGroup {
  into: string;
  by: "rules" | "ai";
  members: SameMember[];
}
interface SameFound {
  by: "rules" | "ai";
  groups: SameGroup[];
  places: number;
}
const SAME_WHY: Record<string, string> = {
  spot: "그 안의 자리",
  same: "이름만 다른 같은 곳",
  pass: "여러 곳을 지나간 이름 · 확인해 봐요",
  room: "안의 다른 방일 수도 · 확인해 봐요",
  ai: "AI가 같은 곳으로 봄",
};
type SameState = { found: SameFound | null; keep: string[]; picked: string[][]; merged: { from: number; to: number } | null };
const sameStates = new Map<string, SameState>();

function SamePlaces({ count }: { count: number }) {
  const { act, chatId, busy, log } = useMem();
  const [state, setStateRaw] = useState<SameState>(() => sameStates.get(chatId) ?? { found: null, keep: [], picked: [], merged: null });
  const setState = (next: SameState) => {
    sameStates.set(chatId, next);
    setStateRaw(next);
  };
  const { found, keep, picked, merged } = state;
  const find = async (by: "rules" | "ai") => {
    if (by === "ai" && !(await confirm("AI로 같은 곳을 찾을까요?", { body: `이 방의 기억 모델을 한 번 불러요 (장소 ${count}곳). 찾기만 하고, 합치는 것은 고른 뒤에 해요.`, ok: "찾기" }))) return;
    const got: { data: SameFound | null } = { data: null };
    const ok = await act(async () => {
      got.data = await mm.post<SameFound>(lite(chatId, "/places/groups"), { by });
    }, undefined, []);
    const data = got.data;
    if (!ok || !data) return;
    setState({
      found: data,
      keep: data.groups.map((g) => g.into),
      picked: data.groups.map((g) => g.members.filter((m) => m.id !== g.into && !m.unsure).map((m) => m.id)),
      merged: null,
    });
  };
  const send = found ? found.groups.map((g, i) => ({ into: keep[i], from: g.members.map((m) => m.id).filter((id) => id !== keep[i] && picked[i]?.includes(id)) })).filter((g) => g.from.length > 0) : [];
  const moving = send.reduce((sum, g) => sum + g.from.length, 0);
  const toggle = (i: number, id: string) => setState({ ...state, picked: picked.map((list, k) => (k !== i ? list : list.includes(id) ? list.filter((x) => x !== id) : [...list, id])) });
  const choose = (i: number, id: string) =>
    setState({ ...state, keep: keep.map((x, k) => (k === i ? id : x)), picked: picked.map((list, k) => (k !== i ? list : [...list.filter((x) => x !== id), ...(keep[i] && keep[i] !== id ? [keep[i]] : [])])) });
  const merge = async () => {
    if (!moving) return;
    if (!(await confirm(`장소 ${moving}곳을 ${send.length}곳에 합칠까요?`, { body: "합쳐지는 장소의 이름은 남는 장소의 '다른 이름'이 되고, 그 이름으로 적힌 장면도 남는 장소로 모여요. 다른 이름에서 지우면 다시 떨어져요.", ok: "합치기" }))) return;
    const got: { data: { merged?: { from: number; to: number } } | null } = { data: null };
    const ok = await act(async () => {
      got.data = await mm.post<{ merged?: { from: number; to: number } }>(lite(chatId, "/places/merge"), { groups: send });
    }, "장소를 합쳤어요.", ["world"]);
    if (!ok) return;
    const done = got.data?.merged ?? null;
    setState({ found: null, keep: [], picked: [], merged: done });
    if (done) log(`장소 ${done.from}곳을 ${done.to}곳으로 합침`);
  };
  const undo = async () => {
    const ok = await act(() => mm.post(lite(chatId, "/places/undo")), "합치기 전으로 되돌렸어요.", ["world"]);
    setState({ ...state, merged: null });
    if (ok && merged) log(`장소 합치기를 되돌림 (${merged.to}곳 → ${merged.from}곳)`);
  };
  return (
    <div class="mem-same">
      <span class="field-label">같은 곳 찾기</span>
      <span class="field-hint">이름이 달라 여러 장으로 나뉜 같은 곳을 찾아요. 찾기만 하고, 고른 것만 합쳐요.</span>
      <div class="mem-fill-pair">
        <button class="btn small" disabled={busy || count < 2} onClick={() => void find("rules")}>
          <Icon name="wand" />
          <span class="mem-fill-label">
            <span>규칙으로</span>
            <span>같은 곳 찾기(무료)</span>
          </span>
        </button>
        <button class="btn small" disabled={busy || count < 2} onClick={() => void find("ai")}>
          <Icon name="sparkles" />
          <span class="mem-fill-label">
            <span>AI로</span>
            <span>같은 곳 찾기(유료)</span>
          </span>
        </button>
      </div>
      {merged && (
        <div class="mem-note mem-same-done">
          <span>
            장소 {merged.from}곳을 {merged.to}곳으로 합쳤어요. 새 장면을 정리하거나 장소를 고치기 전까지는 되돌릴 수 있어요.
          </span>
          <button class="btn small ghost" disabled={busy} onClick={() => void undo()}>
            되돌리기
          </button>
        </div>
      )}
      {found && (
        <div class="mem-same-found">
          <div class="mem-same-head">
            <b>{found.by === "ai" ? "AI가" : "규칙으로"} 찾은 묶음 {found.groups.length}개</b>
            <button class="btn small ghost" onClick={() => setState({ ...state, found: null, keep: [], picked: [] })}>
              닫기
            </button>
          </div>
          {!found.groups.length && <span class="field-hint">{found.by === "ai" ? "같은 곳으로 보이는 장소를 찾지 못했어요." : "같은 곳으로 보이는 장소를 찾지 못했어요. 이름이 많이 다르면 AI로 찾아볼 수 있어요."}</span>}
          {found.groups.map((g, i) => (
            <div key={`${g.into}-${i}`} class="mem-sub-card mem-same-group" data-group={i}>
              <Select label="남길 이름" value={keep[i] ?? g.into} options={g.members.map((m) => [m.id, `${m.name} (장면 ${m.scenes}개)`] as [string, string])} onChange={(id) => choose(i, id)} />
              {g.members
                .filter((m) => m.id !== (keep[i] ?? g.into))
                .map((m) => {
                  const on = picked[i]?.includes(m.id) ?? false;
                  return (
                    <button key={m.id} class="mem-same-row" role="checkbox" aria-checked={on} aria-label={`${m.name} 합치기`} onClick={() => toggle(i, m.id)}>
                      <SelectBox on={on} />
                      <span class="mem-same-name">
                        <span>{m.name}</span>
                        <small>
                          장면 {m.scenes}개{m.why ? ` · ${SAME_WHY[m.why]}` : ""}
                        </small>
                      </span>
                    </button>
                  );
                })}
            </div>
          ))}
          {found.groups.length > 0 && (
            <div class="mem-same-foot">
              <span class="field-hint">{moving ? `고른 장소 ${moving}곳을 ${send.length}곳에 합쳐요.` : "합칠 장소를 골라 주세요."}</span>
              <button class="btn primary small" disabled={busy || !moving} onClick={() => void merge()}>
                고른 묶음 합치기
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PlacesSection({ world, places, onEdit }: { world: MmWorld; places: MmPlace[]; onEdit: (id: string) => void }) {
  const { act, chatId } = useMem();
  const shown = useShown();
  return (
    <Section title="장소" count={`${places.length}곳`} hint={sw("'아델의 집무실'과 '집무실'처럼 같은 곳의 다른 이름은 저절로 합치지 않아요. '같은 곳 찾기'로 묶음을 찾아 골라서 합치거나, 한 장소의 '다른 이름'에 적어요. 답장에는 지금 장면의 장소만 한 줄로 들어가요.")}>
      <SamePlaces count={places.length} />
      {places.length ? (
        <div class="mem-rows">
          {places.map((p) => (
            <FoldBox
              key={p.id}
              id={`${chatId}|place|${p.id}`}
              class="mem-wfold"
              attrs={{ "data-place": p.id }}
              title={<b class="mem-title">{shown(p.name)}</b>}
              count={(p.scenes ?? []).length.toLocaleString("ko-KR")}
              countLabel={`장면 ${(p.scenes ?? []).length.toLocaleString("ko-KR")}개`}
            >
              <div class="mem-wcard mem-wfold-body">
                <div class="mem-wcard-main">
                  <dl class="mem-rows mem-person-rows">
                    <Row label="모습" value={p.description} locked={p.sources?.description === "user"} />
                    <Row label="배치" value={p.layout} locked={p.sources?.layout === "user"} />
                    <Row label="특징" value={p.features} locked={p.sources?.features === "user"} />
                    <Row label="다른 이름" value={p.aliases} />
                  </dl>
                  <span class="field-hint">{(p.scenes ?? []).length ? `장면 ${p.scenes!.length}개에 나왔어요.` : "장면에 이어지지 않은 장소예요."}</span>
                  {(p.scenes ?? []).length > 0 && (
                    <span class="mem-links">
                      <SceneLink scene={sceneOf(world, p.firstSeen?.scene)} label="처음" />
                      {p.lastSeen?.scene && p.lastSeen.scene !== p.firstSeen?.scene && <SceneLink scene={sceneOf(world, p.lastSeen.scene)} label="마지막" />}
                    </span>
                  )}
                </div>
                <MoreButton label={`${p.name} 장소 고치기`} onClick={() => onEdit(p.id)} />
              </div>
            </FoldBox>
          ))}
        </div>
      ) : (
        <span class="field-hint">아직 없어요. 켠 뒤에 정리되는 장면부터 채워져요.</span>
      )}
      <span class="field-label">장소 직접 더하기</span>
      <AddRow label="장소 이름" placeholder="장소 이름" onAdd={(name) => act(() => mm.post(room(chatId, "/places"), { action: "add", name }), "장소를 더했어요.", ["world"])} />
    </Section>
  );
}

function MergeRow({ what, others, onMerge }: { what: string; others: Array<{ id: string; name: string }>; onMerge: (into: string) => void }) {
  const [into, setInto] = useState("");
  if (!others.length) return null;
  return (
    <div class="mem-merge">
      <Select label={`다른 ${what}에 합치기`} value={into} options={[["", "고르기"], ...others.map((o) => [o.id, o.name] as [string, string])]} onChange={setInto} hint="합친 쪽 이름은 다른 이름으로 남아요." />
      <button class="btn small" disabled={!into} onClick={() => onMerge(into)}>
        합치기
      </button>
    </div>
  );
}

function PlaceSheet({ place, others, onClose }: { place: MmPlace; others: MmPlace[]; onClose: () => void }) {
  const { act, chatId } = useMem();
  const start: Record<string, string> = { description: place.description ?? "", layout: place.layout ?? "", features: toLines(place.features), aliases: toLines(place.aliases) };
  const [form, setForm] = useState(start);
  const changed = Object.keys(start).filter((key) => form[key] !== start[key]);
  const post = (body: Record<string, unknown>) => mm.post(room(chatId, "/places"), { id: place.id, ...body });
  const save = async () => {
    const ok = await act(async () => {
      for (const key of changed) await post(key === "aliases" ? { action: "aliases", value: form.aliases } : { action: "set", field: key, value: form[key] });
    }, "고친 항목을 저장했어요.", ["world"]);
    if (ok) onClose();
  };
  const remove = async () => {
    if (!(await confirm(`'${place.name}' 장소를 지울까요?`, { body: "이 장소의 기록을 지워요. 장면은 그대로예요.", ok: "지우기", danger: true }))) return;
    if (await act(() => post({ action: "delete" }), "장소를 지웠어요.", ["world"])) onClose();
  };
  const merge = async (into: string) => {
    const target = others.find((o) => o.id === into);
    if (!(await confirm(`${quoted(place.name, "을/를")} '${target?.name ?? ""}'에 합칠까요?`, { body: "두 장소의 기록을 하나로 모으고, 합친 쪽 이름은 다른 이름으로 남아요.", ok: "합치기" }))) return;
    if (await act(() => post({ action: "merge", into }), "두 장소를 하나로 합쳤어요.", ["world"])) onClose();
  };
  const field = (key: "description" | "layout" | "features", label: string, long: boolean, placeholder: string) => (
    <div class="mem-wfield">
      <TextField label={label} value={form[key] ?? ""} onValue={(v) => setForm({ ...form, [key]: v })} long={long} rows={3} placeholder={placeholder} />
      <Ko text={key === "features" ? null : place[key]} />
      {place.sources?.[key] === "user" && <Unlock onUnlock={() => void act(() => post({ action: "unlock", field: key }), "저절로 채우기로 되돌렸어요.", ["world"]).then((ok) => ok && onClose())} />}
    </div>
  );
  return (
    <Sheet
      title={
        <>
          장소 고치기<span class="mem-sub">{place.name}</span>
        </>
      }
      onClose={onClose}
      dirty={changed.length > 0}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void remove()}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn primary" disabled={!changed.length} onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      {field("description", "모습", false, "한 구절")}
      {field("layout", "배치", false, "한 구절")}
      {field("features", "특징", true, "한 줄에 하나씩 (저절로는 최근 12개까지)")}
      <TextField label="다른 이름" value={form.aliases ?? ""} onValue={(v) => setForm({ ...form, aliases: v })} long rows={2} placeholder="같은 곳의 다른 이름을 한 줄에 하나씩" />
      <MergeRow what="장소" others={others} onMerge={(into) => void merge(into)} />
    </Sheet>
  );
}

const KEEP_STATUS: Array<[string, string]> = [
  ["kept", "간직함"],
  ["given", "남에게 줌"],
  ["lost", "잃어버림"],
  ["broken", "망가짐"],
  ["unknown", "모름"],
];
function KeepsSection({ world, keeps, onEdit }: { world: MmWorld; keeps: MmKeepsake[]; onEdit: (id: string) => void }) {
  const { act, chatId, convo } = useMem();
  const shown = useShown();
  return (
    <Section
      title="소중한 물건"
      count={`${keeps.length}개`}
      hint={
        convo
          ? sw("선물, 기념품처럼 두 사람에게 뜻이 있는 물건이에요. 같은 물건의 다른 이름은 저절로 합치지 않으니 '다른 이름'이나 '합치기'를 쓰세요. 답장에는 한 줄로 들어가요.")
          : sw("선물, 기념품, 유품처럼 이야기에서 뜻이 있는 물건이에요. 평범한 소품이나 지금 들고 있는 물건은 인물 현재 상태의 '가진 것'에 있어요. 같은 물건의 다른 이름은 저절로 합치지 않으니 '다른 이름'이나 '합치기'를 쓰세요. 답장에는 지금 장면에 있는 사람의 물건만 한 줄로 들어가요.")
      }
    >
      {keeps.length ? (
        <div class="mem-rows">
          {keeps.map((k) => (
            <div key={k.id} class="mem-sub-card mem-wcard" data-keep={k.id}>
              <div class="mem-wcard-main">
                <b class="mem-title">{shown(k.name)}</b>
                <dl class="mem-rows mem-person-rows">
                  <Row label="가진 사람" value={k.owner} locked={k.sources?.owner === "user"} />
                  <Row label="준 사람이나 유래" value={k.from} locked={k.sources?.from === "user"} />
                  <Row label="담긴 뜻" value={k.meaning} locked={k.sources?.meaning === "user"} />
                  <Row label="상태" value={KEEP_STATUS.find(([v]) => v === (k.status || "unknown"))?.[1]} locked={k.sources?.status === "user"} />
                  <Row label="다른 이름" value={k.aliases} />
                </dl>
                {k.gotAt?.scene ? <SceneLink scene={sceneOf(world, k.gotAt.scene)} label="처음" /> : <span class="field-hint">장면에 이어지지 않은 물건이에요.</span>}
                {k.gotAt?.scene && k.gotAt.date && <span class="field-hint">처음 얻은 날 {k.gotAt.date}</span>}
                {(k.history ?? []).length > 0 && (
                  <ul class="mem-list mem-keep-history">
                    {k.history!.map((h, i) => (
                      <li key={i}>
                        <span>{shown(h.event)}</span>
                        {h.scene && <SceneLink scene={sceneOf(world, h.scene)} />}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <MoreButton label={`${k.name} 물건 고치기`} onClick={() => onEdit(k.id)} />
            </div>
          ))}
        </div>
      ) : (
        <span class="field-hint">아직 없어요. 켠 뒤에 정리되는 장면부터 채워져요.</span>
      )}
      <span class="field-label">물건 직접 더하기</span>
      <AddRow
        label="물건 이름"
        placeholder="물건 이름"
        extra={{ placeholder: "가진 사람 (안 적어도 돼요)" }}
        onAdd={(name, owner) => act(() => mm.post(room(chatId, "/keepsakes"), { action: "add", name, ...(owner ? { owner } : {}) }), "물건을 더했어요.", ["world"])}
      />
    </Section>
  );
}

function KeepSheet({ keep, others, onClose }: { keep: MmKeepsake; others: MmKeepsake[]; onClose: () => void }) {
  const { act, chatId } = useMem();
  const start: Record<string, string> = { owner: keep.owner ?? "", from: keep.from ?? "", meaning: keep.meaning ?? "", status: keep.status || "unknown", aliases: toLines(keep.aliases) };
  const [form, setForm] = useState(start);
  const changed = Object.keys(start).filter((key) => form[key] !== start[key]);
  const post = (body: Record<string, unknown>) => mm.post(room(chatId, "/keepsakes"), { id: keep.id, ...body });
  const save = async () => {
    const ok = await act(async () => {
      for (const key of changed) await post(key === "aliases" ? { action: "aliases", value: form.aliases } : { action: "set", field: key, value: form[key] });
    }, "고친 항목을 저장했어요.", ["world"]);
    if (ok) onClose();
  };
  const remove = async () => {
    if (!(await confirm(`'${keep.name}' 물건을 지울까요?`, { body: "이 물건의 기록을 지워요. 장면은 그대로예요.", ok: "지우기", danger: true }))) return;
    if (await act(() => post({ action: "delete" }), "물건을 지웠어요.", ["world"])) onClose();
  };
  const merge = async (into: string) => {
    const target = others.find((o) => o.id === into);
    if (!(await confirm(`${quoted(keep.name, "을/를")} '${target?.name ?? ""}'에 합칠까요?`, { body: "두 물건의 기록을 하나로 모으고, 합친 쪽 이름은 다른 이름으로 남아요.", ok: "합치기" }))) return;
    if (await act(() => post({ action: "merge", into }), "두 물건을 하나로 합쳤어요.", ["world"])) onClose();
  };
  const unlock = (key: string) =>
    keep.sources?.[key] === "user" ? <Unlock onUnlock={() => void act(() => post({ action: "unlock", field: key }), "저절로 채우기로 되돌렸어요.", ["world"]).then((ok) => ok && onClose())} /> : null;
  return (
    <Sheet
      title={
        <>
          물건 고치기<span class="mem-sub">{keep.name}</span>
        </>
      }
      onClose={onClose}
      dirty={changed.length > 0}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void remove()}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn primary" disabled={!changed.length} onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      <div class="mem-wfield">
        <TextField label="가진 사람" value={form.owner ?? ""} onValue={(v) => setForm({ ...form, owner: v })} placeholder="지금 가진 사람" />
        {unlock("owner")}
      </div>
      <div class="mem-wfield">
        <TextField label="준 사람이나 유래" value={form.from ?? ""} onValue={(v) => setForm({ ...form, from: v })} placeholder="준 사람이나 유래" />
        <Ko text={keep.from} />
        {unlock("from")}
      </div>
      <div class="mem-wfield">
        <TextField label="담긴 뜻" value={form.meaning ?? ""} onValue={(v) => setForm({ ...form, meaning: v })} placeholder="한 구절" />
        <Ko text={keep.meaning} />
        {unlock("meaning")}
      </div>
      <div class="mem-wfield">
        <Select label="상태" value={form.status ?? "unknown"} options={KEEP_STATUS} onChange={(v) => setForm({ ...form, status: v })} />
        {unlock("status")}
      </div>
      <TextField label="다른 이름" value={form.aliases ?? ""} onValue={(v) => setForm({ ...form, aliases: v })} long rows={2} placeholder="같은 물건의 다른 이름을 한 줄에 하나씩" />
      <MergeRow what="물건" others={others} onMerge={(into) => void merge(into)} />
    </Sheet>
  );
}

export const TK_TYPES: Record<MmTracker["type"], string> = { count: "며칠째 (시작일부터 세요)", until: "D-day (목표일까지 세요)", cycle: "주기 (되풀이되는 일)" };
const TK_INJECT: Record<MmTracker["inject"], string> = { present: "관련된 사람이 지금 장면에 있을 때", always: "늘", never: "넣지 않음" };
const TK_CLOCK: Record<MmTracker["clock"], string> = { story: "이야기 속 날짜", real: "실제 오늘 날짜" };

function TrackersSection({ world, trackers, onEdit }: { world: MmWorld; trackers: MmTrackers; onEdit: (id: string | null) => void }) {
  const { act, chatId, convo } = useMem();
  const shown = useShown();
  const [newStart, setNewStart] = useState<Record<string, string>>({});
  const post = (body: Record<string, unknown>, done: string) => act(() => mm.post(room(chatId, "/trackers"), body), done, ["world", "info"]);
  const remove = async (t: MmTracker) => {
    if (await confirm(`'${t.label}' 트래커를 지울까요?`, { body: "적어 둔 시작일도 같이 지워져요.", ok: "지우기", danger: true })) await post({ action: "delete", id: t.id }, "트래커를 지웠어요.");
  };
  return (
    <Section
      title="날짜·주기 트래커"
      count={`${trackers.items.length}개`}
      hint={
        convo
          ? sw`직접 만든 날짜 기록이에요(모델 호출 없음). 문자 방이라 메시지를 주고받은 실제 날짜로 세요(오늘 ${trackers.storyDate ?? trackers.realDate ?? ""}). 답장에는 한 줄(200자 안쪽)만 들어가요. 셀 만한 날짜가 대화에 나오면, 설정의 추가 기능에서 '제안 자동 적용'을 켰을 때는 바로 적고 아래에서 되돌릴 수 있고, 껐을 때는 제안만 해요.`
          : sw`직접 만든 날짜 기록이에요(모델 호출 없음). 오늘은 ${trackers.storyDate ? `이야기 속 ${trackers.storyDate}` : "이야기 날짜를 아직 몰라요"}, 실제로는 ${trackers.realDate ?? ""}예요. 답장에는 한 줄(200자 안쪽)만 들어가요. 주기의 시작이 이야기에 나오면, 설정의 추가 기능에서 '제안 자동 적용'을 켰을 때는 바로 적고 아래에서 되돌릴 수 있고, 껐을 때는 제안만 해요.`
      }
    >
      {(trackers.applied ?? []).length > 0 && (
        <div class="mem-note" role="status">
          <b>저절로 적용한 것</b>
          {trackers.applied!.map((x) => (
            <div key={x.id} class="mem-tk-row">
              <span>{x.text}</span>
              {x.sceneId && <SceneLink scene={sceneOf(world, x.sceneId)} label="에서 받음" />}
              <button
                class="btn small"
                onClick={async () => {
                  if (await confirm("이 적용을 되돌릴까요?", { body: "그 뒤로 고치거나 더한 시작일도 같이 사라져요.", ok: "되돌리기" })) await post({ action: "undoApplied", aid: x.id }, "저절로 적용한 것을 되돌렸어요.");
                }}
              >
                되돌리기
              </button>
            </div>
          ))}
        </div>
      )}
      {(trackers.suggestions ?? []).length > 0 && (
        <div class="mem-note" role="status">
          <b>이야기에서 찾은 시작일</b>
          {trackers.suggestions!.map((s) => (
            <div key={s.id} class="mem-tk-row">
              <span>{s.text}</span>
              {s.sceneId && <SceneLink scene={sceneOf(world, s.sceneId)} label="에서 찾음" />}
              <span class="btn-row">
                <button class="btn small primary" onClick={() => void post({ action: "accept", sid: s.id }, "시작일로 적었어요.")}>
                  적기
                </button>
                <button class="btn small" onClick={() => void post({ action: "ignore", sid: s.id }, "이 제안은 넘어갔어요.")}>
                  넘어가기
                </button>
              </span>
            </div>
          ))}
        </div>
      )}
      {trackers.items.length ? (
        <div class="mem-rows">
          {trackers.items.map((t) => (
            <div key={t.id} class="mem-sub-card mem-wcard" data-tracker={t.id}>
              <div class="mem-wcard-main">
                <span class="mem-tk-head">
                  <b class="mem-title">{shown(t.label)}</b>
                  <Tag tone={t.status?.ok ? "ok" : undefined}>{t.status?.text ?? ""}</Tag>
                </span>
                <dl class="mem-rows mem-person-rows">
                  <Row label="종류" value={TK_TYPES[t.type]} />
                  <Row label="대상" value={t.scope === "room" ? "방 전체" : (t.people ?? []).join(", ")} />
                  <Row label="날짜 기준" value={TK_CLOCK[t.clock]} />
                  <Row label={sw("답장에 넣기")} value={TK_INJECT[t.inject]} />
                  <Row label="기준일" value={t.status?.today} />
                </dl>
                {t.type === "cycle" && (
                  <div class="mem-tk-starts">
                    <span class="field-label">시작일</span>
                    {(t.cycle?.starts ?? []).length ? (
                      t.cycle!.starts!.map((s) => <StartRow key={s} tracker={t} date={s} />)
                    ) : (
                      <span class="field-hint">아직 적힌 것이 없어요.</span>
                    )}
                    <form
                      class="inline-add mem-add"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const date = (newStart[t.id] ?? "").trim();
                        if (date && (await post({ action: "addStart", id: t.id, date }, "시작일을 더했어요."))) setNewStart({ ...newStart, [t.id]: "" });
                      }}
                    >
                      <input class="input" value={newStart[t.id] ?? ""} placeholder="시작일 직접 더하기 (예: 24-07-16)" aria-label={`${t.label} 시작일 더하기`} onInput={(e) => setNewStart({ ...newStart, [t.id]: (e.target as HTMLInputElement).value })} />
                      <button class="btn small" type="submit" disabled={!(newStart[t.id] ?? "").trim()}>
                        시작일 더하기
                      </button>
                      <button class="btn small primary" type="button" onClick={() => void post({ action: "start", id: t.id }, "오늘을 시작일로 적었어요.")}>
                        오늘 시작
                      </button>
                    </form>
                  </div>
                )}
                <div class="btn-row">
                  <button class="btn small" onClick={() => onEdit(t.id)}>
                    <Icon name="edit" />
                    고치기
                  </button>
                  <button class="btn small danger" onClick={() => void remove(t)}>
                    <Icon name="trash" />
                    지우기
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <span class="field-hint">아직 없어요.</span>
      )}
      <div class="btn-row">
        <button class="btn small primary" onClick={() => onEdit(null)}>
          <Icon name="plus" />
          트래커 더하기
        </button>
      </div>
    </Section>
  );
}

function StartRow({ tracker, date }: { tracker: MmTracker; date: string }) {
  const { act, chatId } = useMem();
  const [value, setValue] = useState(date);
  const post = (body: Record<string, unknown>, done: string) => act(() => mm.post(room(chatId, "/trackers"), { id: tracker.id, ...body }), done, ["world", "info"]);
  return (
    <form
      class="inline-add mem-add"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim() && value.trim() !== date) void post({ action: "editStart", from: date, to: value.trim() }, "시작일을 고쳤어요.");
      }}
    >
      <input class="input" value={value} aria-label={`${tracker.label} 시작일 ${date}`} onInput={(e) => setValue((e.target as HTMLInputElement).value)} />
      <button class="btn small" type="submit" disabled={!value.trim() || value.trim() === date}>
        고치기
      </button>
      <button
        class="btn small danger"
        type="button"
        onClick={async () => {
          if (await confirm(`${date} 시작일을 지울까요?`, { ok: "지우기", danger: true })) await post({ action: "removeStart", date }, "시작일을 지웠어요.");
        }}
      >
        지우기
      </button>
    </form>
  );
}

interface TkDraft {
  type: MmTracker["type"];
  label: string;
  scope: MmTracker["scope"];
  p1: string;
  p2: string;
  clock: MmTracker["clock"];
  inject: MmTracker["inject"];
  start: string;
  firstDay: string;
  target: string;
  every: string;
  unit: string;
  length: string;
  predict: string;
  starts: string;
}
const tkBlank = (): TkDraft => ({ type: "count", label: "", scope: "room", p1: "", p2: "", clock: "story", inject: "present", start: "", firstDay: "1", target: "", every: "28", unit: "day", length: "5", predict: "fixed", starts: "" });
const tkFrom = (it: MmTracker): TkDraft => ({
  type: it.type,
  label: it.label,
  scope: it.scope,
  p1: it.people?.[0] ?? "",
  p2: it.people?.[1] ?? "",
  clock: it.clock,
  inject: it.inject,
  start: it.count?.start ?? "",
  firstDay: String(it.count?.firstDay ?? 1),
  target: it.until?.target ?? "",
  every: String(it.cycle?.every ?? 28),
  unit: it.cycle?.unit ?? "day",
  length: String(it.cycle?.length ?? 5),
  predict: it.cycle?.predict ?? "fixed",
  starts: (it.cycle?.starts ?? []).join(", "),
});
export function tkBody(d: TkDraft): Record<string, unknown> {
  const people = [d.p1, d.p2].map((s) => s.trim()).filter(Boolean);
  const item: Record<string, unknown> = { type: d.type, label: d.label, scope: d.scope, people: d.scope === "room" ? [] : d.scope === "person" ? people.slice(0, 1) : people.slice(0, 2), clock: d.clock, inject: d.inject };
  if (d.type === "count") item.count = { start: d.start, firstDay: Number(d.firstDay) === 0 ? 0 : 1 };
  else if (d.type === "until") item.until = { target: d.target };
  else item.cycle = { every: Number(d.every), unit: d.unit, length: Number(d.length), predict: d.predict, starts: d.starts.split(/[,\s]+/).filter(Boolean) };
  return item;
}

function TrackerSheet({ item, people, onClose }: { item: MmTracker | null; people: string[]; onClose: () => void }) {
  const { act, chatId } = useMem();
  const [d, setD] = useState<TkDraft>(item ? tkFrom(item) : tkBlank());
  const [touched, setTouched] = useState(false);
  const set = (patch: Partial<TkDraft>) => {
    setD({ ...d, ...patch });
    setTouched(true);
  };
  const save = async () => {
    const ok = await act(() => mm.post(room(chatId, "/trackers"), item ? { action: "edit", id: item.id, item: tkBody(d) } : { action: "add", item: tkBody(d) }), item ? "트래커를 고쳤어요." : "트래커를 더했어요.", ["world", "info"]);
    if (ok) onClose();
  };
  const person = (key: "p1" | "p2", label: string) => (
    <label class="field">
      <span class="field-label">{label}</span>
      <input class="input" list="mem-tk-people" value={d[key]} placeholder="이름" onInput={(e) => set({ [key]: (e.target as HTMLInputElement).value })} />
    </label>
  );
  return (
    <Sheet
      title={item ? "트래커 고치기" : "트래커 더하기"}
      onClose={onClose}
      dirty={touched}
      footer={
        <div class="mem-foot">
          <button class="btn" onClick={onClose}>
            닫기
          </button>
          <button class="btn primary" disabled={!d.label.trim()} onClick={() => void save()}>
            {item ? "저장" : "더하기"}
          </button>
        </div>
      }
    >
      {!item && <Select label="종류" value={d.type} options={Object.entries(TK_TYPES) as Array<[MmTracker["type"], string]>} onChange={(type) => set({ type })} />}
      <TextField label="이름" value={d.label} onValue={(label) => set({ label })} placeholder={d.type === "cycle" ? "예: 정기 검진" : d.type === "until" ? "예: 시험" : "예: 만난 지"} />
      <Select
        label="대상"
        value={d.scope}
        options={[
          ["room", "방 전체"],
          ["person", "한 사람"],
          ["pair", "두 사람"],
        ]}
        onChange={(scope) => set({ scope })}
      />
      {d.scope === "person" && person("p1", "사람")}
      {d.scope === "pair" && (
        <div class="mem-grid">
          {person("p1", "첫째 사람")}
          {person("p2", "둘째 사람")}
        </div>
      )}
      <datalist id="mem-tk-people">
        {people.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
      {d.type === "count" && (
        <>
          <TextField label="시작일" value={d.start} onValue={(start) => set({ start })} placeholder="예: 24-07-16" />
          <Select
            label="세는 법"
            value={d.firstDay}
            options={[
              ["1", "시작한 날을 1일째로"],
              ["0", "시작한 날을 0일째로"],
            ]}
            onChange={(firstDay) => set({ firstDay })}
          />
        </>
      )}
      {d.type === "until" && <TextField label="목표일" value={d.target} onValue={(target) => set({ target })} placeholder="예: 24-08-01" />}
      {d.type === "cycle" && (
        <>
          <div class="mem-grid">
            <TextField label="주기" value={d.every} onValue={(every) => set({ every })} placeholder="예: 28" />
            <Select
              label="단위"
              value={d.unit}
              options={[
                ["day", "일마다"],
                ["month", "개월마다"],
              ]}
              onChange={(unit) => set({ unit })}
            />
          </div>
          <TextField label="기간(일)" value={d.length} onValue={(length) => set({ length })} placeholder="예: 5" />
          <Select
            label="다음 날짜"
            value={d.predict}
            options={[
              ["fixed", "늘 같은 주기로"],
              ["average", "지난 간격의 평균으로"],
            ]}
            onChange={(predict) => set({ predict })}
          />
          <TextField label="지난 시작일" value={d.starts} onValue={(starts) => set({ starts })} placeholder="쉼표로 나눠 적기 (안 적어도 돼요)" />
        </>
      )}
      <Select label="날짜 기준" value={d.clock} options={Object.entries(TK_CLOCK) as Array<[MmTracker["clock"], string]>} onChange={(clock) => set({ clock })} />
      <Select label={sw("답장에 넣기")} value={d.inject} options={Object.entries(TK_INJECT) as Array<[MmTracker["inject"], string]>} onChange={(inject) => set({ inject })} />
    </Sheet>
  );
}
