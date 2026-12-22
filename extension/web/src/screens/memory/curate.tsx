// AI 정리: asking the memory model in words to fix or remove things in this room's memory, with a before/after
// preview of every change before it is applied.
import { useEffect, useRef, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { CheckBox, CheckLine, confirm, Segmented } from "../../components/ui.tsx";
import { toast } from "../../lib/store.ts";
import { lite, enc, mm, room, running, connectionList } from "./mm.ts";
import { Section, Select, Tag, useMem, type Jump } from "./parts.tsx";
import { sw } from "./words.ts";

const COPY_KEY = "lite-curate-copy";

type Layer = "open" | "closed" | "facts" | "arcs" | "chapters" | "scenes";
type Mode = "all" | "find" | "none";
const LAYERS: Layer[] = ["open", "closed", "facts", "arcs", "chapters", "scenes"];
const LAYER_NAME: Record<Layer, string> = { open: "끝나지 않은 일", closed: "끝난 일", facts: "알게 된 사실", arcs: "큰 흐름", chapters: "챕터", scenes: "장면 · 줄기" };

interface CuratePlan {
  layers: Record<Layer, Mode>;
  find: string[];
  lore: string | null;
  say: string | null;
  by: "model" | "rule";
}
interface CurateCounts {
  layers: Record<Layer, { total: number; hit: number; picked: number }>;
  pieces: number;
  chars: number;
  calls: number;
  quotes: { lines: number; scenes: number };
  over: boolean;
}
interface CurateLine {
  key: string;
  what: string;
  before: string;
  after?: string | null;
  off?: boolean;
}
export interface CurateItem {
  id: string;
  kind: "thread" | "fact" | "arc" | "chapter" | "line" | "scene";
  layer: Layer;
  head: string;
  title: string;
  op: null | "delete" | "close" | "exclude";
  lines: CurateLine[];
}
interface CurateQuotes {
  scene: string;
  title: string;
  drops: Array<{ number: number; sentence: number; text: string }>;
}
interface CurateSummary {
  pieces: number;
  lines: number;
  drops: number;
  deletes: number;
  closes: number;
  excludes: number;
  quotes: number;
  quoteScenes: number;
  off: number;
  rejected: number;
  failed: number;
  read: number;
}
interface CurateDone {
  lines: number;
  drops: number;
  deletes: number;
  closes: number;
  excludes: number;
  quotes: number;
  names: number;
}
interface CurateDraft {
  id: string;
  ask: string;
  plan: CuratePlan;
  state: "planned" | "running" | "stopped" | "ready" | "applied";
  counts: CurateCounts | null;
  proposal?: { items?: CurateItem[]; quotes?: CurateQuotes[]; summary: CurateSummary };
  applied?: { at: string; snapshot: string | null; counts: CurateDone; skipped: number; held: number; left: number };
  left?: { lines: number; pieces: string[]; quotes: number; evidence: number; names: number };
  error?: string | null;
  lore?: { line: string; added: boolean; chars: number; max: number };
}
export interface CurateView {
  sizes: Record<Layer, number>;
  draft: CurateDraft | null;
  job: { state: "running" | "done"; done: number; total: number; calls: number; error: string | null } | null;
  busy: boolean;
  limit: { askChars: number; maxChars: number; batchChars: number; maxTerms: number };
  connection: boolean;
  uses?: { own: string; memory: string };
}

const n = (value: number) => value.toLocaleString("ko-KR");
const errorText = (error: unknown) => (error instanceof Error ? error.message : String(error));
const PAGE = 20;
const OP_NAME: Record<NonNullable<CurateItem["op"]>, string> = { delete: "지우기", close: "닫기", exclude: "회상에서 빼기" };
const EXAMPLES = ["'옛 이름'이라고 적힌 곳을 '새 이름'으로 바꿔 줘.", "'낱말'에 대한 내용은 지워 줘.", "끝나지 않은 일에서 '남길 일 1'과 '남길 일 2'를 제외하고 나머지를 닫아 줘."];

interface Pick {
  skip: Set<string>;
  quotes: boolean;
  loose: boolean;
  keep: Set<string>;
}
const picks = new Map<string, Pick>();
const quoteKey = (scene: string, d: { number: number; sentence: number }) => `${scene}:${d.number}.${d.sentence}`;

export const itemLive = (item: CurateItem, loose: boolean) => Boolean(item.op) || item.lines.some((l) => l.after !== undefined && (loose || !l.off));

export function changeWords(c: { lines: number; drops: number; deletes: number; closes: number; excludes: number; quotes: number; names?: number }, done = false): string {
  const parts = [
    c.lines ? `${done ? "고쳐 쓴" : "고쳐 쓰는"} 줄 ${n(c.lines)}개` : "",
    c.names ? `${done ? "바꾼" : "바꾸는"} 줄기 이름 ${n(c.names)}개` : "",
    c.drops ? `${done ? "지운" : "지우는"} 줄 ${n(c.drops)}개` : "",
    c.deletes ? `${done ? "지운" : "지우는"} 사실 ${n(c.deletes)}개` : "",
    c.closes ? `${done ? "닫은" : "닫는"} 일 ${n(c.closes)}개` : "",
    c.excludes ? sw`회상에서 ${done ? "뺀" : "빼는"} 장면 · 챕터 ${n(c.excludes)}개` : "",
    c.quotes ? `${done ? "뺀" : "빼는"} 대사 ${n(c.quotes)}줄` : "",
  ].filter(Boolean);
  return parts.join(" · ");
}

export function countChosen(items: CurateItem[], quotes: CurateQuotes[], { skip, quotes: dropQuotes, loose, keep }: Pick) {
  const out = { pieces: 0, lines: 0, names: 0, drops: 0, deletes: 0, closes: 0, excludes: 0, quotes: 0 };
  for (const it of items) {
    if (skip.has(it.id) || !itemLive(it, loose)) continue;
    out.pieces++;
    if (it.op === "delete") {
      out.deletes++;
      continue;
    }
    if (it.op === "close") out.closes++;
    if (it.op === "exclude") out.excludes++;
    for (const l of it.lines) {
      if (l.after === undefined || (l.off && !loose)) continue;
      if (l.after === null) out.drops++;
      else if (it.kind === "line") out.names++;
      else out.lines++;
    }
  }
  if (dropQuotes) for (const q of quotes) if (!skip.has(q.scene)) out.quotes += q.drops.filter((d) => !keep.has(quoteKey(q.scene, d))).length;
  return out;
}

function jumpOf(item: CurateItem): Jump | null {
  if (item.kind === "scene") return { tab: "scenes", scene: item.id };
  if (item.kind === "chapter") return { tab: "scenes", chapter: item.id };
  if (item.kind === "arc") return { tab: "scenes", arc: item.id };
  if (item.kind === "fact") return { tab: "facts", fact: item.id };
  if (item.kind === "thread") return { tab: "ledger", thread: item.id };
  return null;
}

function ItemCard({ item, on, loose, onToggle }: { item: CurateItem; on: boolean; loose: boolean; onToggle: () => void }) {
  const { jump } = useMem();
  const [open, setOpen] = useState(false);
  const changed = item.lines.filter((l) => l.after !== undefined);
  const rest = item.lines.filter((l) => l.after === undefined);
  const shownRest = open ? rest : rest.slice(0, 2);
  const to = jumpOf(item);
  return (
    <div class={`mem-sub-card mem-cur-item${on ? "" : " off"}`} data-piece={item.id}>
      <div class="mem-cur-head">
        <CheckBox label={`${item.id} 넣기`} checked={on} onChange={onToggle} />
        <span class="mem-cur-title">
          <b>{item.kind === "line" ? "이야기 줄기 이름" : item.title || item.id}</b>
          <small class="field-hint">
            {item.id} · {item.head}
          </small>
        </span>
        {item.op && <Tag tone="warn">{OP_NAME[item.op]}</Tag>}
      </div>
      {changed.map((l) => (
        <div key={l.key} class={`mem-cur-line${l.off && !loose ? " held" : ""}`}>
          <small class="field-hint">
            {l.what}
            {l.off && <Tag>찾을 말 없음</Tag>}
          </small>
          <s>{l.before}</s>
          {l.after === null ? <span class="mem-cur-gone">이 줄을 지워요</span> : <span>{l.after}</span>}
        </div>
      ))}
      {shownRest.map((l) => (
        <div key={l.key} class="mem-cur-line">
          <small class="field-hint">{l.what}</small>
          {item.op === "delete" ? <s>{l.before}</s> : <span>{l.before}</span>}
        </div>
      ))}
      {(rest.length > 2 || to) && (
        <div class="btn-row">
          {rest.length > 2 && (
            <button class="mem-inline" onClick={() => setOpen(!open)}>
              {open ? "접기" : `나머지 ${n(rest.length - 2)}줄 보기`}
            </button>
          )}
          {to && (
            <button class="mem-inline" onClick={() => jump(to)}>
              기억에서 열기
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function CurateTab() {
  const { chatId, info, threads, act, jump, busy: libBusy } = useMem();
  const [view, setView] = useState<CurateView | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [doing, setDoing] = useState<string | null>(null);
  const [ask, setAsk] = useState("");
  const [terms, setTerms] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [tick, setTick] = useState(0);
  const roomRef = useRef(chatId);
  roomRef.current = chatId;
  const tidying = running(info);

  const take = (next: CurateView) => {
    if (roomRef.current !== chatId) return;
    setView(next);
    setFailed(null);
  };
  const [conns, setConns] = useState<Array<{ id: string; name: string; model?: string }>>([]);
  const [copyFirst, setCopyFirst] = useState(() => {
    try {
      return localStorage.getItem(COPY_KEY) === "1";
    } catch {
      return false;
    }
  });
  const pickCopy = (on: boolean) => {
    setCopyFirst(on);
    try {
      if (on) localStorage.setItem(COPY_KEY, "1");
      else localStorage.removeItem(COPY_KEY);
    } catch {
    }
  };
  useEffect(() => {
    void connectionList()
      .then(setConns)
      .catch(() => setConns([]));
  }, []);
  const connName = (c: { name: string; model?: string }) => (c.model ? `${c.name} (${c.model})` : c.name);
  const ownConn = view?.uses?.own && conns.some((c) => c.id === view.uses!.own) ? view.uses.own : "";
  const memConn = conns.find((c) => c.id === view?.uses?.memory) ?? null;
  const pickConn = async (id: string) => {
    try {
      await mm.post("/settings/lite-curate-connection", { connection: id });
      toast(id ? "AI 정리는 이제 이 연결을 써요." : "AI 정리는 기억 정리 연결을 그대로 써요.");
      await load();
    } catch (error) {
      toast(error instanceof Error ? error.message : String(error), "error");
    }
  };

  const load = (full = true) =>
    mm
      .get<CurateView>(lite(chatId, `/curate${full ? "" : "?full=0"}`))
      .then(take)
      .catch((error: unknown) => roomRef.current === chatId && setFailed(errorText(error)));
  useEffect(() => {
    setView(null);
    setShown(PAGE);
    void load();
  }, [chatId]);

  const draft = view?.draft ?? null;
  const going = view?.job?.state === "running";
  const progress = async (next: CurateView) => {
    if (roomRef.current !== chatId) return;
    if (next.job?.state === "running") {
      setView(next);
      return;
    }
    await load();
    if (next.draft?.error) toast("받아 오다가 멈췄어요. 까닭을 확인해 주세요.", "error");
    else toast(next.draft?.state === "stopped" ? "받아 오기를 멈췄어요. 받은 데까지는 남아 있어요." : "고칠 곳을 다 받아 왔어요.");
  };
  useEffect(() => {
    if (!going) return;
    const timer = window.setTimeout(() => {
      mm.get<CurateView>(lite(chatId, "/curate?full=0"))
        .then(progress)
        .catch(() => setTick((x) => x + 1));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [view, going, chatId, tick]);
  const findKey = draft?.plan?.find.join(", ") ?? "";
  useEffect(() => setTerms(findKey), [draft?.id, findKey]);
  useEffect(() => setShown(PAGE), [draft?.id, draft?.state]);

  const post = async (what: string, path: string, body: unknown = {}): Promise<CurateView | null> => {
    setDoing(what);
    try {
      const next = await mm.post<CurateView>(lite(chatId, `/curate${path}`), body);
      take(next);
      return next;
    } catch (error) {
      toast(errorText(error), "error");
      return null;
    } finally {
      setDoing(null);
    }
  };
  const signal = async (what: string, path: string, body: unknown = {}) => {
    setDoing(what);
    try {
      await mm.post(lite(chatId, `/curate${path}`), body);
      await progress(await mm.get<CurateView>(lite(chatId, "/curate?full=0")));
    } catch (error) {
      toast(errorText(error), "error");
      void load();
    } finally {
      setDoing(null);
    }
  };

  const pick = draft ? (picks.get(draft.id) ?? picks.set(draft.id, { skip: new Set(), quotes: true, loose: false, keep: new Set() }).get(draft.id)!) : null;
  const repick = (change: (p: Pick) => void) => {
    if (!pick) return;
    change(pick);
    setTick((x) => x + 1);
  };

  const items = draft?.proposal?.items ?? [];
  const quotes = draft?.proposal?.quotes ?? [];
  const sum = draft?.proposal?.summary ?? null;
  const chosen = pick ? countChosen(items, quotes, pick) : null;
  const locked = Boolean(doing) || libBusy;

  const plan = async () => {
    const text = ask.trim();
    if (!text) return;
    await post("plan", "/plan", { ask: text });
  };
  const rewrite = async () => {
    const text = draft?.ask ?? "";
    if (draft?.proposal && !(await confirm("이 부탁을 버릴까요?", { body: "받아 온 고칠 곳도 같이 버려요. 기억은 바뀌지 않아요.", ok: "버리기", danger: true }))) return;
    if (await post("clear", "/clear")) setAsk(text);
  };
  const apply = async () => {
    if (!draft || !pick || !chosen) return;
    const what = changeWords(chosen);
    if (!what) return;
    const ok = await confirm("고른 것을 기억에 넣을까요?", {
      body: `${what}. ${copyFirst ? "넣기 전에 지금 기억을 사본으로 남겨서, 넣은 뒤에 되돌릴 수 있어요." : "사본을 남기지 않아서 넣은 뒤에는 되돌릴 수 없어요. 되돌릴 수 있게 하려면 취소하고 '넣기 전에 사본 남기기'를 켜 주세요."}`,
      ok: "넣기",
    });
    if (!ok) return;
    setDoing("apply");
    await act(
      async () => take(await mm.post<CurateView>(lite(chatId, "/curate/apply"), { skip: [...pick.skip], quotes: pick.quotes, loose: pick.loose, keep: [...pick.keep], copy: copyFirst })),
      "기억에 넣었어요.",
      ["info", "store", "threads", "conflicts", "world"],
    );
    setDoing(null);
    void load();
  };
  const undo = async () => {
    const snapshot = draft?.applied?.snapshot;
    if (!draft || !snapshot) return;
    const ok = await confirm("정리하기 전으로 되돌릴까요?", {
      body: sw("넣기 직전에 남긴 사본으로 이 방의 기억이 통째로 돌아가요. 넣은 뒤에 새로 쌓인 기억이 있으면 그것도 그때로 돌아가고, 다음 정리 때 다시 읽어요. 지금 모습으로는 백업 탭의 '넣기 되돌리기'로 한 번 돌아올 수 있어요."),
      ok: "되돌리기",
      danger: true,
    });
    if (!ok) return;
    setDoing("undo");
    const done = await act(
      async () => {
        await mm.post(room(chatId, `/lite/snapshots/${enc(snapshot)}/restore`));
        take(await mm.post<CurateView>(lite(chatId, "/curate/reopen")));
      },
      "정리하기 전으로 되돌렸어요. 고칠 곳은 그대로 남겨 뒀어요.",
      ["info", "store", "threads", "conflicts", "world"],
    );
    setDoing(null);
    if (!done) void load();
  };

  if (!view) return failed ? <p class="mem-note warn">AI 정리를 열지 못했어요. {failed}</p> : <div class="loading">펼치는 중…</div>;

  const total = LAYERS.reduce((sumAll, key) => sumAll + (view.sizes[key] ?? 0), 0);
  const blocked = !view.connection ? "기억 정리에 쓸 연결을 먼저 정해 주세요 (설정 › 모든 방 공통)." : tidying || view.busy ? sw("지금 이 방의 기억을 정리하는 중이에요. 정리가 끝난 뒤(또는 멈춘 뒤)에 할 수 있어요.") : "";

  if (!draft)
    return (
      <>
        <Section title="AI에게 기억 정리 부탁하기" hint={sw("지우거나 고칠 것을 말로 적으면, 기억 모델이 이 방의 기억만 읽고 고칠 곳을 적어 와요. 넣기 전에 바꾸기 전과 후를 보여 주고, 고른 것만 넣어요.")}>
          {!total ? (
            <p class="mem-note">{sw("이 방에는 아직 정리할 기억이 없어요.")}</p>
          ) : (
            <>
              <label class="field">
                <span class="field-label">부탁</span>
                <textarea class="textarea mem-area" rows={4} value={ask} maxLength={view.limit.askChars} placeholder="무엇을 지우거나 고칠지 적어 주세요. 찾을 말은 따옴표로 묶으면 더 정확해요." onInput={(e) => setAsk((e.target as HTMLTextAreaElement).value)} />
                <span class="field-hint">
                  {n(ask.length)}/{n(view.limit.askChars)}자
                </span>
              </label>
              <span class="field-label">이렇게 적을 수 있어요</span>
              <div class="mem-cur-examples">
                {EXAMPLES.map((text) => (
                  <button key={text} class="mem-cur-example" onClick={() => setAsk(text)}>
                    {text}
                  </button>
                ))}
              </div>
              {view.uses && (
                <Select
                  label="AI 정리에 쓸 연결"
                  value={ownConn}
                  options={[["", `기억 정리 연결 그대로${memConn ? ` (${connName(memConn)})` : ""}`], ...conns.map((c) => [c.id, connName(c)] as [string, string])]}
                  onChange={(id) => void pickConn(id)}
                  hint={
                    view.uses.own && !ownConn
                      ? "골라 둔 연결이 지워져서 기억 정리 연결을 써요."
                      : "부탁을 읽고(찾아보기) 고칠 곳을 적어 오는 일에만 써요. 더 똑똑한 모델을 고르면 고친 글이 나아지고, 그만큼 값이 들어요. 장면 정리 같은 다른 기억 일은 기억 정리 연결 그대로예요."
                  }
                />
              )}
              {!view.connection ? <p class="mem-note warn">{blocked}</p> : blocked && <p class="mem-note">{sw("지금 이 방의 기억을 정리하는 중이에요. 찾아보기는 할 수 있고, 고칠 곳 받아 오기와 넣기는 정리가 끝난 뒤(또는 멈춘 뒤)에 할 수 있어요.")}</p>}
              <div class="btn-row">
                <button class="btn primary" disabled={locked || !ask.trim() || !view.connection} onClick={() => void plan()}>
                  <Icon name="search" />
                  {doing === "plan" ? "부탁을 읽는 중…" : "찾아보기"}
                </button>
              </div>
              <span class="field-hint">찾아보기는 기억 모델을 한 번 불러서 어디를 읽을지 정해요. 아직 아무것도 바뀌지 않아요.</span>
            </>
          )}
        </Section>
        <Section title="할 수 있는 것" open={false}>
          <ul class="mem-list">
            <li>{sw("장면 · 챕터 · 큰 흐름의 글(제목, 요약, 사건, 회상…)과 알게 된 사실, 끝나지 않은 일의 글을 고쳐 쓰거나 줄을 지워요.")}</li>
            <li>{sw("알게 된 사실을 통째로 지우고, 끝나지 않은 일을 닫고, 장면 · 챕터를 회상에서 빼요.")}</li>
            <li>대사는 원문 그대로라 고쳐 쓰지 않아요. 찾을 말이 든 대사를 뺄지만 고를 수 있고(대사마다 남길 수 있어요), 사건을 지워도 그 사건의 다른 대사는 장면에 남겨요.</li>
            <li>사람 이름 칸(등장, 말한 사람)은 바꾸지 않아요. 그건 손보기 › 이름 정리에서 해요.</li>
            <li>{sw("채팅 메시지는 건드리지 않아요.")}</li>
          </ul>
        </Section>
      </>
    );

  const head = (
    <p class="mem-note mem-cur-ask">
      <small class="field-hint">부탁</small>
      <span>{draft.ask}</span>
    </p>
  );

  if (draft.state === "planned") {
    const c = draft.counts;
    const setLayer = (key: Layer, mode: Mode) => void post("count", "/count", { layers: { [key]: mode } });
    const dirty = terms.trim() !== findKey;
    return (
      <>
        <Section title="읽을 곳" tools={<Tag>{draft.plan.by === "rule" ? "규칙으로 정함" : "AI가 정함"}</Tag>}>
          {head}
          {draft.plan.say && <span class="field-hint">이렇게 이해했어요: {draft.plan.say}</span>}
          {draft.plan.by === "rule" && <p class="mem-note warn">기억 모델이 읽을 곳을 정하지 못해서 규칙으로 정했어요 (따옴표 안의 말을 찾을 말로). 아래에서 고칠 수 있어요.</p>}
          <label class="field">
            <span class="field-label">찾을 말</span>
            <div class="mem-alias-row">
              <input class="input" value={terms} placeholder="쉼표로 나눠 적어요" onInput={(e) => setTerms((e.target as HTMLInputElement).value)} />
              <button class="btn small" disabled={locked || !dirty} onClick={() => void post("count", "/count", { find: terms })}>
                다시 세기
              </button>
            </div>
            <span class="field-hint">이 말이 든 조각만 골라 읽혀요. 두 글자부터, {n(view.limit.maxTerms)}개까지. 바꾸는 부탁이면 바뀌기 전 말만 적어요.</span>
          </label>
          <span class="field-label">어디를 읽힐까요</span>
          <div class="mem-cur-layers">
            {LAYERS.map((key) => {
              const row = c?.layers[key] ?? { total: view.sizes[key] ?? 0, hit: 0, picked: 0 };
              const mode = draft.plan.layers[key];
              if (!row.total) return null;
              return (
                <div key={key} class="mem-cur-layer" data-layer={key}>
                  <span>
                    <b>{sw(LAYER_NAME[key])}</b>
                    <small class="field-hint">{mode === "none" ? `읽지 않아요 (전체 ${n(row.total)}개)` : mode === "all" ? `전체 ${n(row.total)}개를 읽어요` : `찾을 말이 든 ${n(row.hit)}개를 읽어요 (전체 ${n(row.total)}개)`}</small>
                  </span>
                  <Segmented
                    label={`${sw(LAYER_NAME[key])} 읽는 방식`}
                    value={mode}
                    options={[
                      ["find", "찾을 말만"],
                      ["all", "전부"],
                      ["none", "안 읽음"],
                    ]}
                    onChange={(next) => next !== mode && !locked && setLayer(key, next)}
                  />
                </div>
              );
            })}
          </div>
          {!draft.plan.find.length && <span class="field-hint">찾을 말이 없으면 '찾을 말만'은 고를 수 없어요 ('안 읽음'이 돼요).</span>}
          {c && (
            <p class={`mem-note${c.over ? " warn" : ""}`}>
              {c.pieces ? (
                <span>
                  조각 {n(c.pieces)}개(글 {n(c.chars)}자)를 기억 모델에게 <b>{n(c.calls)}번</b>에 나눠 보여 줘요.
                </span>
              ) : (
                <span>읽힐 조각이 없어요. 찾을 말이나 읽을 곳을 바꿔 주세요.</span>
              )}
              {c.quotes.lines > 0 && (
                <span>
                  찾을 말이 든 대사는 {n(c.quotes.lines)}줄(장면 {n(c.quotes.scenes)}개)이에요. 대사는 읽히지 않고, 넣을 때 뺄지 고를 수 있어요.
                </span>
              )}
              {c.over && <span>한 번에 읽힐 수 있는 양({n(view.limit.maxChars)}자)을 넘어요. 찾을 말을 적거나 읽을 곳을 줄여 주세요.</span>}
            </p>
          )}
          {blocked && <p class="mem-note warn">{blocked}</p>}
          <span class="field-hint">받아 와도 기억은 아직 바뀌지 않아요. 바꾸기 전과 후를 보고 넣을 것을 골라요.</span>
        </Section>
        <div class="mem-bulk mem-cur-bar">
          <span>{!c ? "세는 중…" : c.pieces ? `조각 ${n(c.pieces)}개 · 기억 모델 호출 ${n(c.calls)}번` : c.quotes.lines ? `읽힐 조각은 없고, 뺄 수 있는 대사 ${n(c.quotes.lines)}줄` : "읽힐 조각이 없어요"}</span>
          <button class="btn small ghost" disabled={locked} onClick={() => void rewrite()}>
            부탁 다시 쓰기
          </button>
          <button class="btn primary small" disabled={locked || Boolean(blocked) || !c || c.over || (!c.pieces && !c.quotes.lines)} onClick={() => void signal("run", "/run")}>
            <Icon name="wand" />
            {doing === "run" ? "시작하는 중…" : "고칠 곳 받아 오기"}
          </button>
        </div>
      </>
    );
  }

  if (going) {
    const job = view.job!;
    const pct = job.total ? Math.round((job.done / job.total) * 100) : 0;
    return (
      <>
        <Section title="고칠 곳을 받아 오는 중">
          {head}
          <div class="mem-bar" role="progressbar" aria-valuemin={0} aria-valuemax={job.total} aria-valuenow={job.done}>
            <span style={{ width: `${pct}%` }} />
          </div>
          <span class="field-hint">
            묶음 {n(job.done)}/{n(job.total)} · 기억 모델 호출 {n(job.calls)}번{sum ? ` · 지금까지 고칠 조각 ${n(sum.pieces)}개` : ""}
          </span>
          <div class="btn-row">
            <button class="btn" disabled={doing === "stop"} onClick={() => void signal("stop", "/stop")}>
              <Icon name="stop" />
              {doing === "stop" ? "멈추는 중…" : "멈추기"}
            </button>
          </div>
          <span class="field-hint">다른 탭을 보거나 서재를 닫아도 계속 받아 와요. 멈추면 받은 데까지 남고, 이어서 받을 수 있어요.</span>
        </Section>
      </>
    );
  }

  if (draft.state === "applied" && draft.applied) {
    const a = draft.applied;
    const left = draft.left;
    const done = changeWords(a.counts, true);
    const leftAny = left && (left.lines || left.quotes || left.evidence || left.names);
    return (
      <>
        <Section title="기억에 넣었어요">
          {head}
          <p class="mem-note">
            <span>{done || "바뀐 것이 없어요."}</span>
            {a.skipped > 0 && <span>받아 온 뒤에 글이 달라진 {n(a.skipped)}곳은 건드리지 않았어요.</span>}
            {a.held > 0 && <span>찾을 말이 없는 줄 {n(a.held)}개는 넣지 않았어요.</span>}
            {a.left > 0 && <span>고르지 않은 조각 {n(a.left)}개는 그대로예요.</span>}
          </p>
          {leftAny ? (
            <>
              <span class="field-label">찾을 말이 아직 남은 곳</span>
              <ul class="mem-list">
                {left.lines > 0 && (
                  <li>
                    고칠 수 있는 글 {n(left.lines)}줄 ({left.pieces.slice(0, 12).join(", ")}
                    {left.pieces.length > 12 ? " …" : ""}). 고르지 않았거나 AI가 그대로 둔 곳이에요. 같은 부탁을 한 번 더 하면 남은 조각만 읽혀요.
                  </li>
                )}
                {left.quotes > 0 && <li>대사 {n(left.quotes)}줄. 대사는 원문 그대로라 빼기만 할 수 있어요.</li>}
                {left.evidence > 0 && <li>근거 문장 {n(left.evidence)}{sw("개. 화면에만 보이고 답장에는 들어가지 않아요.")}</li>}
                {left.names > 0 && (
                  <li>
                    사람 이름 칸 {n(left.names)}곳.{" "}
                    <button class="mem-inline" onClick={() => jump({ tab: "names" })}>
                      손보기 › 이름 정리
                    </button>
                    에서 바꿀 수 있어요.
                  </li>
                )}
              </ul>
            </>
          ) : (
            draft.plan.find.length > 0 && <span class="field-hint">찾을 말({draft.plan.find.join(", ")}{sw(")은 이제 답장에 들어가는 기억에 남아 있지 않아요.")}</span>
          )}
          {/* 여기 있던 '배경 설정에 더하기'(앞으로 쌓이는 기억에도 부탁을 지키게 한 줄을 배경 설정에 넣는 단추)를 없앴다.
              배경 설정 화면을 없애서, 더한 줄을 보거나 고칠 곳이 없어지기 때문이다. 서버의 plan.lore · /curate/lore 는 그대로 남아 있다(쓰는 화면이 없다). 되살리지 말 것 */}
          <span class="field-hint">{sw("채팅 메시지는 그대로예요. 지난 메시지 원문이 회상으로 들어갈 때는 예전 말이 보일 수 있어요. 기억을 처음부터 다시 정리하면 이번에 고친 것은 사라져요.")}</span>
          <div class="btn-row">
            <button class="btn primary" disabled={locked} onClick={() => void post("clear", "/clear").then((next) => next && setAsk(""))}>
              새 부탁 쓰기
            </button>
            <button class="btn" disabled={locked || !a.snapshot || tidying} onClick={() => void undo()}>
              <Icon name="undo" />
              {doing === "undo" ? "되돌리는 중…" : "되돌리기"}
            </button>
          </div>
          {!a.snapshot && <span class="field-hint">넣기 전에 사본을 남기지 않아서 여기서는 되돌릴 수 없어요. 다음에 되돌릴 수 있게 하려면 넣기 전에 '넣기 전에 사본 남기기'를 켜 주세요.</span>}
        </Section>
      </>
    );
  }

  const stopped = draft.state !== "ready";
  const empty = !items.length && !quotes.length;
  const closing = new Set(items.filter((it) => it.op === "close" && !pick!.skip.has(it.id)).map((it) => it.id));
  const staying = closing.size && !stopped && threads ? threads.filter((t) => t.status === "open" && !t.plan && !t.mergedInto && !closing.has(t.id)) : [];
  const page = items.slice(0, shown);
  const allOn = items.length > 0 && items.every((it) => !pick!.skip.has(it.id));
  return (
    <>
      <Section title={stopped ? "받은 데까지의 고칠 곳" : "고칠 곳"} count={sum ? `조각 ${n(sum.pieces)}개` : undefined}>
        {head}
        {stopped && (
          <p class="mem-note warn">
            <span>{draft.error ? draft.error : "받아 오다가 멈췄어요."}</span>
            {sum && sum.read > 0 && <span>조각 {n(sum.read)}개까지 읽었어요. 이어서 받으면 읽은 조각은 다시 읽히지 않아요.</span>}
          </p>
        )}
        {sum && (sum.rejected > 0 || sum.failed > 0) && (
          <span class="field-hint">
            {sum.rejected > 0 ? `받을 수 없는 고침 ${n(sum.rejected)}개는 버렸어요 (없는 줄, 지울 수 없는 줄, 너무 긴 글 같은 것). ` : ""}
            {sum.failed > 0 ? `조각 ${n(sum.failed)}개는 기억 모델의 답을 읽지 못했어요.` : ""}
          </span>
        )}
        {empty ? (
          <p class="mem-note">{stopped ? "아직 받은 고칠 곳이 없어요." : "기억 모델이 고칠 곳을 찾지 못했어요. 부탁을 더 또렷하게 적거나, 찾을 말과 읽을 곳을 바꿔 보세요."}</p>
        ) : (
          <>
            {quotes.length > 0 && sum && (
              <div class="mem-cur-opt">
                <CheckLine label={`찾을 말이 든 대사 ${n(sum.quotes)}줄 빼기`} sub="대사는 원문이라 고쳐 쓰지 않고 빼기만 해요. 찾을 말이 다른 낱말 속에 든 대사도 잡히니, 남길 대사는 체크를 풀어 주세요." checked={pick!.quotes} onChange={(value) => repick((p) => (p.quotes = value))} />
                {/* 몇 줄 안 되면 펼쳐서 보여 준다 (무엇이 빠지는지 모르고 넣지 않게) */}
                <details class={`mem-cur-quotes${pick!.quotes ? "" : " held"}`} open={sum.quotes <= 12}>
                  <summary class="mem-inline">빼는 대사 보기</summary>
                  {quotes.map((q) => (
                    <div key={q.scene} class={`mem-cur-line${pick!.skip.has(q.scene) ? " held" : ""}`}>
                      <small class="field-hint">
                        {q.scene} {q.title}
                      </small>
                      {q.drops.map((d) => {
                        const key = quoteKey(q.scene, d);
                        const drop = !pick!.keep.has(key);
                        return (
                          <span key={key} class="mem-cur-quote">
                            <CheckBox label={`${q.scene}의 대사 빼기: ${d.text.slice(0, 30)}`} checked={drop} onChange={() => repick((p) => (drop ? p.keep.add(key) : p.keep.delete(key)))} />
                            {drop ? <s>{d.text}</s> : <span>{d.text}</span>}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </details>
              </div>
            )}
            {sum && sum.off > 0 && (
              <div class="mem-cur-opt">
                <CheckLine label={`찾을 말이 없는 줄 ${n(sum.off)}개도 넣기`} sub="AI가 찾을 말이 없는 줄도 고쳐 왔어요. '찾을 말 없음' 표시가 붙은 줄이에요. 끄면 그 줄은 넣지 않아요." checked={pick!.loose} onChange={(value) => repick((p) => (p.loose = value))} />
              </div>
            )}
            {/* 사본은 직접 고를 때만. 켜야 넣은 뒤에 '되돌리기'를 쓸 수 있다 */}
            <div class="mem-cur-opt">
              <CheckLine label="넣기 전에 사본 남기기" sub="켜면 넣기 직전의 기억을 사본으로 남겨서, 넣은 뒤에 '되돌리기'를 쓸 수 있어요. 끄면 넣은 것은 되돌릴 수 없어요." checked={copyFirst} onChange={pickCopy} />
            </div>
            {closing.size > 0 && !stopped && threads && (
              <p class="mem-note mem-cur-stay">
                {staying.length ? (
                  <span>
                    닫지 않고 열어 두는 일 {n(staying.length)}개: {staying.slice(0, 8).map((t) => t.title).join(" · ")}
                    {staying.length > 8 ? ` … 외 ${n(staying.length - 8)}개` : ""}
                  </span>
                ) : (
                  <span>끝나지 않은 일을 모두 닫아요. 열어 두는 일이 없어요.</span>
                )}
              </p>
            )}
            {items.length > 0 && (
              <div class="btn-row">
                <button class="btn small ghost" onClick={() => repick((p) => (allOn ? items.forEach((it) => p.skip.add(it.id)) : p.skip.clear()))}>
                  {allOn ? "모두 빼기" : "모두 고르기"}
                </button>
                <span class="field-hint">조각마다 넣을지 고를 수 있어요.</span>
              </div>
            )}
            <div class="mem-rows">
              {page.map((it) => (
                <ItemCard key={it.id} item={it} on={!pick!.skip.has(it.id)} loose={pick!.loose} onToggle={() => repick((p) => (p.skip.has(it.id) ? p.skip.delete(it.id) : p.skip.add(it.id)))} />
              ))}
            </div>
            {items.length > shown && (
              <button class="btn small" onClick={() => setShown(shown + PAGE * 2)}>
                더 보기 (남은 {n(items.length - shown)}개)
              </button>
            )}
          </>
        )}
        {(tidying || view.busy) && <p class="mem-note warn">{sw("지금 이 방의 기억을 정리하는 중이에요. 넣기와 이어서 받기는 정리가 끝난 뒤(또는 멈춘 뒤)에 할 수 있어요.")}</p>}
        {stopped && !view.connection && <p class="mem-note warn">이어서 받으려면 기억 정리에 쓸 연결을 먼저 정해 주세요 (설정 › 모든 방 공통).</p>}
      </Section>
      <div class="mem-bulk mem-cur-bar">
        <span>{chosen && changeWords(chosen) ? changeWords(chosen) : "넣을 것을 골라 주세요"}</span>
        <button class="btn small ghost" disabled={locked} onClick={() => void rewrite()}>
          버리기
        </button>
        {stopped && (
          <button class="btn small" disabled={locked || Boolean(blocked)} onClick={() => void signal("run", "/run", { resume: true })}>
            이어서 받기
          </button>
        )}
        <button class="btn primary small" disabled={locked || tidying || view.busy || !chosen || !changeWords(chosen)} onClick={() => void apply()}>
          <Icon name="check" />
          넣기
        </button>
      </div>
    </>
  );
}
