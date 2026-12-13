// 손보기 › 대사 검수: every dialogue line in story order and who said it; fixing speakers line by line; the rules
// that fill speakers for free; and, for writing in English, filling speakers from said-tags ("…," I said) with
// English names written as the card's name.
import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm } from "../../components/ui.tsx";
import { toast, toastError } from "../../lib/store.ts";
import { COPY_FIRST, lite, enc, mm, running } from "./mm.ts";
import { Ko, Tag, TextField, useMem } from "./parts.tsx";
import { storyWords, sw } from "./words.ts";

type Filter = "all" | "blank" | "name" | "other" | "cross" | "manual" | "soft" | "turn";
const FILTERS: Filter[] = ["all", "blank", "name", "other", "cross", "manual", "soft", "turn"];
type Side = "cast" | "me" | "other";
interface QuoteRow {
  k: string;
  sc: string;
  n: number;
  s: number;
  t: string;
  tr?: string;
  by: string | null;
  to: string | null;
  g?: number;
  m?: number;
  r?: string | null;
  a?: string;
  u?: "vocative" | "flow" | "named";
  w?: { r: string; n?: string[] };
}
interface QuoteView {
  pair: string[] | null;
  cast: string[];
  personas: string[];
  senders: boolean;
  counts: { total: number; blank: number; manual: number; other: number; cross: number; tagged?: number; soft?: number; turn?: number };
  names: Array<{ name: string; n: number; side: Side }>;
  moreNames: number;
  filter: Filter;
  by: string | null;
  total: number;
  from: number;
  limit: number;
  scenes: Record<string, { title: string; start: number | null; end: number | null; edited?: boolean }>;
  items: QuoteRow[];
  why?: Record<string, number>;
  busy: boolean;
}
interface Around {
  number: number;
  found: boolean;
  located?: boolean;
  role?: string | null;
  before?: string;
  quote?: string;
  after?: string;
  cutBefore?: boolean;
  cutAfter?: boolean;
}
interface TagResult {
  filled: number;
  changed: number;
  emptied: number;
  by: { i: number; name: number; pronoun: number; paragraph: number; other: number };
  blank: number;
  held: number;
  renamed?: number;
}
interface HeldTags {
  lines: number;
  pronoun: number;
  paragraph: number;
  why: { cand: number; stranger: number; name: number };
  who: string | null;
}
interface StoryTags {
  pov: string | null;
  people: string[];
  names?: Record<string, string>;
  tagNames?: Array<{ name: string; n: number; to: string | null; auto?: boolean; suggest?: string; from?: "lines" | "text"; where?: "lines" }>;
  guess: { name: string | null; from?: "lines" | "text" | null; lines?: number; i: number; he: number; she: number; third: boolean; named: Array<{ name: string; n: number }> } | null;
  found?: number | null;
  counts: { total: number; blank: number; auto: number; pronoun: number; paragraph: number; respell?: number };
  loose?: boolean;
  held?: HeldTags | null;
  linkable?: Array<{ name: string; n: number }>;
  busy: boolean;
  result?: TagResult | null;
}
const WHY: Record<string, string> = {
  none: "기준 없음",
  split: "앞뒤가 엇갈림",
  crowd: "다른 사람이 있음",
  stop: "문단 안이 엇갈림",
  mixed: "서술이 섞인 문단",
  mine: "내 글",
  alone: "이어지는 대사 없음",
  paragraph: "문단을 못 나눔",
  stale: "원문에서 못 찾음",
  ruled: "이름표 · 옆 서술",
};
const whyText = (w: { r: string; n?: string[] }) => `${WHY[w.r] ?? w.r}${w.r === "crowd" && w.n?.length ? `(${w.n.join(", ")})` : ""}`;
interface TurnResult {
  filled: number;
  changed: number;
  cleared: number;
  other: number;
}
interface Pick {
  by: string | null;
  was: string | null;
}
interface Spot {
  filter: Filter;
  by: string | null;
  from: number;
}

const PAGE = 100;
const n = (x: number) => x.toLocaleString("ko-KR");
const spotKey = (chatId: string) => `lite-quote-review:${chatId}`;
const drafts = new Map<string, Map<string, Pick>>();

function savedSpot(chatId: string): Spot {
  try {
    const x = JSON.parse(localStorage.getItem(spotKey(chatId)) || "null") as Partial<Spot> | null;
    if (x && typeof x === "object")
      return {
        filter: FILTERS.includes(x.filter as Filter) ? (x.filter as Filter) : "all",
        by: typeof x.by === "string" ? x.by : null,
        from: typeof x.from === "number" && Number.isFinite(x.from) && x.from >= 0 ? Math.floor(x.from) : 0,
      };
  } catch {
  }
  return { filter: "all", by: null, from: 0 };
}

const SENDER: Record<string, string> = { user: "내 글", assistant: "답장", narrator: "해설" };
const sender = (role: string) => (storyWords() ? "챕터" : SENDER[role]!);

export function QuotesTab() {
  const { chatId, info, act, busy, staleStore } = useMem();
  const [spot, setSpot] = useState<Spot>(() => savedSpot(chatId));
  const [view, setView] = useState<QuoteView | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [picks, setPicks] = useState<Map<string, Pick>>(() => new Map(drafts.get(chatId) ?? []));
  const [open, setOpen] = useState<string | null>(null);
  const [typing, setTyping] = useState<string | null>(null);
  const [around, setAround] = useState<Record<string, Around | "loading" | "failed">>({});
  const seq = useRef(0);
  const top = useRef<HTMLDivElement>(null);
  const tidying = running(info);
  const story = storyWords();
  const [tags, setTags] = useState<StoryTags | null>(null);
  const [tagNote, setTagNote] = useState<TagResult | null>(null);
  const [povOpen, setPovOpen] = useState(false);
  const [povTyping, setPovTyping] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [linking, setLinking] = useState<string | null>(null);

  const load = async (at: Spot, scroll = false) => {
    const mine = ++seq.current;
    setLoading(true);
    try {
      const query = `filter=${at.filter}${at.filter === "name" && at.by ? `&by=${enc(at.by)}` : ""}&from=${at.from}&limit=${PAGE}`;
      const next = await mm.get<QuoteView>(lite(chatId, `/quotes?${query}`));
      if (mine !== seq.current) return;
      setView(next);
      setFailed(null);
      if (scroll) top.current?.scrollIntoView({ block: "start" });
    } catch (error) {
      if (mine === seq.current) setFailed(error instanceof Error ? error.message : String(error));
    } finally {
      if (mine === seq.current) setLoading(false);
    }
  };

  const first = useRef(true);
  useEffect(() => {
    void load(spot, !first.current);
    first.current = false;
    setOpen(null);
    setTyping(null);
    try {
      localStorage.setItem(spotKey(chatId), JSON.stringify(spot));
    } catch {
    }
  }, [chatId, spot.filter, spot.by, spot.from]);
  const wasTidying = useRef(tidying);
  useEffect(() => {
    if (wasTidying.current && !tidying) void load(spot);
    wasTidying.current = tidying;
  }, [tidying]);
  useEffect(() => {
    if (picks.size) drafts.set(chatId, picks);
    else drafts.delete(chatId);
  }, [picks, chatId]);
  useEffect(() => {
    let live = true;
    void mm
      .get<StoryTags>(lite(chatId, "/story-tags"))
      .then((t) => live && setTags(t))
      .catch(() => live && setTags(null));
    return () => {
      live = false;
    };
  }, [chatId, story, tidying]);

  const go = (next: Partial<Spot>) => setSpot((s) => ({ ...s, ...next }));
  const sideOf = (name: string | null): Side | "blank" => (!name ? "blank" : view?.personas.includes(name) ? "me" : view?.cast.includes(name) ? "cast" : "other");

  const choose = (row: QuoteRow, by: string | null) => {
    setPicks((old) => {
      const base = old.has(row.k) ? old.get(row.k)!.was : row.by;
      const next = new Map(old);
      if (base === by) next.delete(row.k);
      else next.set(row.k, { by, was: base });
      return next;
    });
    setOpen(null);
    setTyping(null);
  };
  const peek = async (row: QuoteRow) => {
    setAround((a) => ({ ...a, [row.k]: "loading" }));
    try {
      const got = await mm.get<Around>(lite(chatId, `/quotes/around?k=${enc(row.k)}`));
      setAround((a) => ({ ...a, [row.k]: got }));
    } catch {
      setAround((a) => ({ ...a, [row.k]: "failed" }));
    }
  };
  const save = async () => {
    if (!picks.size) return;
    const set = [...picks].map(([k, p]) => ({ k, by: p.by, was: p.was }));
    let changed = 0;
    let skipped = 0;
    const ok = await act(
      async () => {
        for (let i = 0; i < set.length; i += 400) {
          const res = await mm.post<{ changed: number; same: number; missed: number; conflict: number }>(lite(chatId, "/quotes/speakers"), { set: set.slice(i, i + 400) });
          changed += res.changed;
          skipped += res.missed + res.conflict;
        }
      },
      undefined,
      ["info"],
    );
    if (!ok) {
      void load(spot);
      return;
    }
    setPicks(new Map());
    staleStore();
    toast(skipped ? `${n(changed)}줄을 고쳤어요. ${n(skipped)}줄은 그 사이에 바뀌어서 그대로 두었어요.` : `${n(changed)}줄을 고쳤어요.`);
    await load(spot);
  };
  const runTags = async (pov?: string, names?: Record<string, string | null>, loose?: boolean) => {
    let got: StoryTags | null = null;
    const ok = await act(
      async () => {
        got = await mm.post<StoryTags>(lite(chatId, "/story-tags"), { ...(pov === undefined ? {} : { pov }), ...(names ? { names } : {}), ...(loose === undefined ? {} : { loose }) });
      },
      undefined,
      ["info"],
    );
    if (!ok || !got) return;
    const next = got as StoryTags;
    setTags(next);
    setTagNote(next.result ?? null);
    setPovOpen(false);
    setPovTyping(null);
    setRenaming(null);
    setLinking(null);
    staleStore();
    await load(spot);
  };
  const fill = () => void act(() => mm.post(lite(chatId, "/speakers/recheck"), {}), "화자가 비어 있는 대사를 AI에게 묻기 시작했어요. 끝나면 목록을 다시 읽어요.", ["info"]);
  const fillOnce = async (open: number) => {
    const body = `아직 묻지 않은 ${n(open)}줄만 앞뒤 흐름으로 가려 달라고 기억 모델을 ${n(Math.ceil(open / 16))}번쯤 불러요(답이 모자란 줄은 한 번 더 물어서, 많으면 그 두 배). 이 방의 대사 확인 방식은 '내장 지침대로' 그대로예요. ${COPY_FIRST}`;
    if (!(await confirm("화자가 빈 대사를 AI로 채울까요?", { body, ok: "채우기" }))) return;
    await act(() => mm.post(lite(chatId, "/speakers/recheck"), { once: true }), "화자가 비어 있는 대사를 AI에게 묻기 시작했어요. 끝나면 목록을 다시 읽어요.", ["info"]);
  };
  const runTurns = async () => {
    let got: TurnResult | null = null;
    const ok = await act(
      async () => {
        got = await mm.post<TurnResult>(lite(chatId, "/speakers/turns"), {});
      },
      undefined,
      ["info"],
    );
    if (!ok || !got) return;
    const r = got as TurnResult;
    const parts = [r.filled ? `${n(r.filled)}줄을 채웠어요` : "", r.changed ? `${n(r.changed)}줄을 고쳤어요` : "", r.cleared ? `${n(r.cleared)}줄은 도로 비웠어요` : ""].filter(Boolean);
    toast(parts.length ? `내장 지침으로 ${parts.join(" · ")}.` : "내장 지침으로 새로 채울 줄이 없었어요. 남은 줄은 앞뒤가 맞지 않거나, 다른 사람이 있던 자리예요.");
    staleStore();
    await load(spot);
  };

  if (!view)
    return failed ? (
      <p class="mem-note warn">
        대사를 읽지 못했어요. {failed}
        <button class="btn small" onClick={() => void load(spot)}>
          다시 읽기
        </button>
      </p>
    ) : (
      <div class="loading">대사를 모으는 중…</div>
    );

  const gaps = info?.speakerGaps;
  const c = view.counts;
  const filterIs = (f: Filter, by: string | null = null) => view.filter === f && (f !== "name" || view.by === by);
  const chip = (label: string, count: number, f: Filter, by: string | null = null) =>
    count > 0 || filterIs(f, by) ? (
      <button key={`${f}:${by ?? ""}`} class="chip" aria-pressed={filterIs(f, by)} onClick={() => go({ filter: f, by, from: 0 })}>
        {label} <b>{n(count)}</b>
      </button>
    ) : null;
  const named = view.names.filter((x) => x.side !== "other");
  const choices = [...new Set([...view.cast, ...view.personas, ...view.names.map((x) => x.name)])].slice(0, 10);
  const pages = Math.max(1, Math.ceil(view.total / view.limit));
  const page = Math.floor(view.from / view.limit);
  const pager = view.total > view.limit && (
    <div class="mem-q-pager">
      <button class="btn small" disabled={loading || view.from === 0} onClick={() => go({ from: Math.max(0, view.from - view.limit) })}>
        <Icon name="back" />
        이전
      </button>
      <select class="select" aria-label="쪽 고르기" value={String(page)} onChange={(e) => go({ from: Number((e.target as HTMLSelectElement).value) * view.limit })}>
        {Array.from({ length: pages }, (_, i) => (
          <option key={i} value={String(i)}>
            {n(i * view.limit + 1)}–{n(Math.min(view.total, (i + 1) * view.limit))}
          </option>
        ))}
      </select>
      <button class="btn small" disabled={loading || view.from + view.items.length >= view.total} onClick={() => go({ from: view.from + view.limit })}>
        다음
        <Icon name="next" />
      </button>
    </div>
  );

  const tagResult = (r: TagResult) => {
    const moved = r.filled + r.changed;
    const left = `남은 빈칸은 ${n(r.blank)}줄이에요${r.held ? ` (직접 고친 장면의 ${n(r.held)}줄은 건드리지 않았어요)` : ""}.`;
    const renamed = r.renamed ? `같은 사람이 다른 표기로 적혀 있던 ${n(r.renamed)}줄은 카드의 이름으로 맞췄어요.` : "";
    if (!moved && !r.emptied) return `${renamed ? `${renamed} ` : ""}새로 채울 줄이 없었어요. ${left}`;
    const parts = [
      r.by.i ? `I said ${n(r.by.i)}줄` : "",
      r.by.name ? `이름 말꼬리 ${n(r.by.name)}줄` : "",
      r.by.pronoun ? `he·she ${n(r.by.pronoun)}줄` : "",
      r.by.paragraph ? `같은 문단 ${n(r.by.paragraph)}줄` : "",
      r.by.other ? `그 밖의 규칙 ${n(r.by.other)}줄` : "",
    ].filter(Boolean);
    return [
      moved ? `${parts.join(" · ")}, 모두 ${n(moved)}줄의 화자를 채웠어요${r.changed ? ` (${n(r.changed)}줄은 다른 이름으로 적혀 있던 것을 바로잡았어요)` : ""}.` : "",
      r.emptied ? `말꼬리로 채웠던 ${n(r.emptied)}줄은 비웠어요.` : "",
      renamed,
      left,
    ]
      .filter(Boolean)
      .join(" ");
  };
  const tagBlocked = busy || tidying || view.busy || picks.size > 0;
  const tagCard = (() => {
    if (!tags) return null;
    const setUp = tags.pov !== null || Object.keys(tags.names ?? {}).length > 0;
    if (!setUp && (story ? tags.found === 0 : !((tags.found ?? 0) > 0))) return null;
    const g = tags.guess;
    const choosing = tags.pov === null || povOpen;
    const guessed = g?.name ? g.named.find((x) => x.name === g.name) : null;
    const asks = (tags.tagNames ?? []).filter((x) => !x.to || x.name === renaming);
    const linked = (tags.tagNames ?? []).filter((x) => x.to && x.name !== renaming);
    const linkable = tags.linkable ?? [];
    const linkName = (linking ?? "").trim().slice(0, 40);
    const held = tags.held ?? null;
    const heldWhy = held
      ? [
          held.why.stranger ? `둘레에 이름 없는 사람 ${n(held.why.stranger)}줄` : "",
          held.why.name ? `둘레에 다른 이름 ${n(held.why.name)}줄` : "",
          held.why.cand ? `그 자리에 사람이 여럿 ${n(held.why.cand)}줄` : "",
        ]
          .filter(Boolean)
          .join(" · ")
      : "";
    return (
      <div class="mem-note mem-q-tags" role="group" aria-label="말꼬리로 화자 채우기">
        <b>말꼬리로 화자 채우기</b>
        {choosing ? (
          <>
            <span>
              {sw("영어로 쓰인 글에서 \"…,\" I said · \"…,\" 이름 said 처럼 말꼬리가 적힌 대사는 기억 모델에게 묻지 않고 바로 채워요. 먼저 이 방의 '나'(I)가 누구인지 골라 주세요. 글에 영어 이름으로 적혀 있어도 카드의 이름으로 맞춰 적어요. 직접 고친 줄의 화자는 바꾸지 않아요(이름의 표기만 카드의 이름으로 맞춰요).")}
            </span>
            {g?.name ? (
              <span class="field-hint">
                {g.from === "lines"
                  ? `짐작: ${g.name} (이미 적힌 화자를 보면 I 말꼬리 ${n(g.lines ?? 0)}줄이 이 이름이에요)`
                  : `짐작: ${g.name} (I 말꼬리 ${n(g.i)}개 · 이 이름이 주어인 말꼬리 ${n(guessed?.n ?? 0)}개)`}
              </span>
            ) : g?.third ? (
              <span class="field-hint">I 말꼬리가 거의 없어요. '나'가 없는 3인칭 글이면 ''나' 없음'을 골라요.</span>
            ) : null}
            <div class="chips" role="group" aria-label={sw("이 방의 '나' 고르기")}>
              {tags.people.map((name) => (
                <button key={name} class="chip" aria-pressed={tags.pov === name} disabled={tagBlocked} onClick={() => void runTags(name)}>
                  {name}
                  {g?.name === name ? " · 짐작" : ""}
                </button>
              ))}
              <button class="chip" aria-expanded={povTyping !== null} disabled={tagBlocked} onClick={() => setPovTyping(povTyping === null ? "" : null)}>
                다른 이름…
              </button>
              <button class="chip" aria-pressed={tags.pov === ""} disabled={tagBlocked} onClick={() => void runTags("")}>
                '나' 없음 (3인칭)
              </button>
            </div>
            {povTyping !== null && (
              <div class="mem-q-type">
                <TextField label="'나'의 이름" value={povTyping} onValue={setPovTyping} placeholder="이름을 적어요" maxLength={40} />
                <button class="btn small primary" disabled={tagBlocked || !povTyping.trim()} onClick={() => void runTags(povTyping.trim().slice(0, 40))}>
                  이 이름으로
                </button>
              </div>
            )}
            {tags.pov !== null && (
              <button
                class="btn small ghost"
                onClick={() => {
                  setPovOpen(false);
                  setPovTyping(null);
                }}
              >
                그대로 두기
              </button>
            )}
          </>
        ) : (
          <>
            <span>
              {sw("이 방의 '나'(I)")}: <b>{tags.pov || "없음 (3인칭)"}</b> · 말꼬리로 채워 둔 대사 {n(tags.counts.auto)}줄
              {tags.counts.pronoun + tags.counts.paragraph > 0 ? ` (he·she ${n(tags.counts.pronoun)}줄 · 같은 문단 ${n(tags.counts.paragraph)}줄은 덜 확실해요)` : ""}
            </span>
            {/* 글의 이름(영어)과 소설의 사람(카드의 이름)이 저절로 이어지지 않을 때: 누구인지 한 번 묻는다 */}
            {asks.map((x) => (
              <div class="mem-q-tags-ask" key={x.name} role="group" aria-label={`${x.name} 고르기`}>
                <span>
                  {x.where === "lines"
                    ? `대사 ${n(x.n)}줄에 화자나 상대로 '${x.name}' 이름이 적혀 있어요. 이 이름은 누구인가요?`
                    : `글에 '${x.name} said'처럼 ${x.name} 말꼬리가 ${n(x.n)}번 나와요. 이 이름은 누구인가요?`}
                  {x.suggest ? ` (짐작: ${x.suggest})` : ""}
                </span>
                <div class="chips">
                  {[...tags.people.filter((p) => p !== tags.pov), ...tags.people.filter((p) => p === tags.pov)].map((p) => (
                    <button key={p} class="chip" aria-pressed={x.to === p} disabled={tagBlocked} onClick={() => void runTags(undefined, { [x.name]: p })}>
                      {p}
                      {x.suggest === p ? " · 짐작" : ""}
                    </button>
                  ))}
                  <button class="chip" aria-pressed={x.to === x.name} disabled={tagBlocked} onClick={() => void runTags(undefined, { [x.name]: x.name })}>
                    카드에 없는 사람 ({x.name} 그대로)
                  </button>
                  {x.name === renaming && (
                    <button class="chip" onClick={() => setRenaming(null)}>
                      그대로 두기
                    </button>
                  )}
                </div>
              </div>
            ))}
            {linked.length > 0 && (
              <div class="mem-q-tags-links">
                {linked.map((x) => (
                  <span key={x.name} class="mem-q-tags-linked">
                    <span>
                      글의 {x.name} → <b>{x.to}</b>
                      {x.auto ? " (비슷한 이름이라 저절로 이었어요)" : ""}
                    </span>
                    <button class="btn small ghost" disabled={tagBlocked} onClick={() => setRenaming(x.name)}>
                      바꾸기
                    </button>
                  </span>
                ))}
              </div>
            )}
            {(tags.counts.respell ?? 0) > 0 && (
              <span class="mem-q-tags-respell" role="status">
                같은 사람이 다른 표기(글의 이름 · 카드의 이름)로 적힌 대사가 {n(tags.counts.respell ?? 0)}줄 있어요. '지금 다시 채우기'를 누르면 카드의 이름으로 맞춰요.
              </span>
            )}
            {tags.loose ? (
              <div class="mem-q-tags-held" role="group" aria-label="he · she 채우는 방식">
                <span>{sw("이 방은")} he · she 말꼬리를 둘레의 글을 보지 않고 채우는 중이에요. 다른 사람의 he · she 가 섞여 있으면 'he·she · 같은 문단' 칩에서 훑어보고 고쳐요.</span>
                <div class="mem-q-tags-acts">
                  <button class="btn small ghost" disabled={tagBlocked} onClick={() => void runTags(undefined, undefined, false)}>
                    조심해서 채우기로 되돌리기
                  </button>
                </div>
              </div>
            ) : held && held.lines > 0 ? (
              <div class="mem-q-tags-held" role="group" aria-label="비워 둔 he · she 줄">
                <span>
                  he · she 말꼬리로 채울 수 있는 대사 {n(held.lines)}줄을 비워 뒀어요. 둘레에 다른 사람이 있을 수 있어서예요{heldWhy ? ` (${heldWhy})` : ""}.{" "}
                  {/* 채워질 사람이 줄마다 다르면(카드가 여럿인 소설) 이름을 적지 않는다 */}
                  {held.who ? sw`이 방의 he · she 가 거의 모두 ${held.who}의 말이라면 한꺼번에 채울 수 있어요.` : "그 자리에 '나' 말고 있던 한 사람의 말로 한꺼번에 채울 수 있어요."}
                </span>
                <div class="mem-q-tags-acts">
                  <button class="btn small" disabled={tagBlocked} onClick={() => void runTags(undefined, undefined, true)}>
                    {held.who ? `모두 ${held.who}의 말로 채우기` : "둘레를 보지 않고 채우기"}
                  </button>
                </div>
                <span class="field-hint">채운 줄은 'he·she · 같은 문단' 칩에 모여요. 새 장면도 같은 방식으로 채우고, 여기서 되돌릴 수 있어요.</span>
              </div>
            ) : null}
            <span class="field-hint">새로 정리하는 장면의 대사는 정리할 때 저절로 채워요. 기억 모델은 부르지 않아요.</span>
            <div class="mem-q-tags-acts">
              <button class="btn small" disabled={tagBlocked} onClick={() => void runTags()}>
                <Icon name="wand" />
                지금 다시 채우기
              </button>
              <button class="btn small ghost" disabled={tagBlocked} onClick={() => setPovOpen(true)}>
                '나' 바꾸기
              </button>
              <button class="btn small ghost" aria-expanded={linking !== null} disabled={tagBlocked} onClick={() => setLinking(linking === null ? "" : null)}>
                이름 잇기
              </button>
            </div>
            {linking !== null && (
              <div class="mem-q-tags-link" role="group" aria-label="이름 잇기">
                <span>글에 적힌 이름이 카드의 사람과 같은 사람이면 이어 주세요. 영어로 옮긴 이름이나 직함처럼 소리가 달라도 돼요. 이으면 화자와 상대를 카드의 이름으로 맞추고, 새 장면도 그렇게 적어요.</span>
                {linkable.length > 0 && (
                  <div class="chips" role="group" aria-label="글에 적힌 이름">
                    {linkable.map((x) => (
                      <button key={x.name} class="chip" aria-pressed={linkName === x.name} disabled={tagBlocked} onClick={() => setLinking(x.name)}>
                        {x.name} <small>{n(x.n)}</small>
                      </button>
                    ))}
                  </div>
                )}
                <div class="mem-q-type">
                  <TextField label="글에 적힌 이름" value={linking} onValue={setLinking} placeholder={linkable.length > 0 ? "위에서 고르거나 적어요" : "이름을 적어요"} maxLength={40} />
                </div>
                {linkName && tags.people.includes(linkName) ? (
                  <span class="field-hint">'{linkName}' — 카드의 이름이에요. 글에 다르게 적힌 이름을 적어 주세요.</span>
                ) : linkName ? (
                  <>
                    <span>'{linkName}' — 누구와 같은 사람인가요?</span>
                    <div class="chips" role="group" aria-label={`${linkName} 이름의 사람`}>
                      {[...tags.people.filter((p) => p !== tags.pov), ...(tags.pov ? [tags.pov] : [])].map((p) => (
                        <button key={p} class="chip" disabled={tagBlocked} onClick={() => void runTags(undefined, { [linkName]: p })}>
                          {p}
                        </button>
                      ))}
                      {/* 저절로 이어진 이름이 사실은 다른 사람일 때: 그 이름 그대로 둔다 (이름을 묻는 묶음의 같은 칩) */}
                      <button class="chip" disabled={tagBlocked} onClick={() => void runTags(undefined, { [linkName]: linkName })}>
                        카드에 없는 사람 ({linkName} 그대로)
                      </button>
                    </div>
                  </>
                ) : null}
                <span class="field-hint">이어 둔 이름은 위에 '글의 이름 → 사람'으로 보이고, '바꾸기'로 고칠 수 있어요. 사실 › 인물까지 한 이름으로 합치려면 '이름 정리'의 '이름 바꾸기와 합치기'를 써요.</span>
              </div>
            )}
          </>
        )}
        {tidying || view.busy ? (
          <span class="field-hint">정리가 끝난 뒤에 누를 수 있어요.</span>
        ) : picks.size > 0 ? (
          <span class="field-hint">고쳐 둔 {n(picks.size)}줄을 먼저 저장하거나 되돌려 주세요.</span>
        ) : null}
        {tagNote && (
          <span class="mem-q-tags-result" role="status">
            {tagResult(tagNote)}
          </span>
        )}
      </div>
    );
  })();

  let lastScene = "";
  const rows: ComponentChildren[] = [];
  for (const row of view.items) {
    const pick = picks.get(row.k);
    const by = pick ? pick.by : row.by;
    const side = sideOf(by);
    const scene = view.scenes[row.sc];
    if (row.sc !== lastScene) {
      lastScene = row.sc;
      rows.push(
        <div class="mem-q-scene" key={`scene:${row.k}`}>
          <b>{row.sc}</b>
          <span>{scene?.title || "제목 없는 장면"}</span>
          {scene?.start != null && (
            <small>
              {sw("메시지 ")}{scene.start}
              {scene.end != null && scene.end !== scene.start ? `~${scene.end}` : ""}
            </small>
          )}
          {/* 장면을 열어 직접 고친 장면: AI 의 대사 확인이 이 장면은 건너뛴다 (여기서 줄을 고치는 것은 된다) */}
          {scene?.edited && <Tag>직접 고친 장면</Tag>}
        </div>,
      );
    }
    const isOpen = open === row.k;
    const a = around[row.k];
    rows.push(
      <div class={`mem-q-row ${side}${pick ? " changed" : ""}`} key={row.k}>
        <button
          class="mem-q-line"
          aria-expanded={isOpen}
          onClick={() => {
            setOpen(isOpen ? null : row.k);
            setTyping(null);
          }}
        >
          <span class="mem-q-who">
            {by ?? "누군지 모름"}
            {!pick && by && row.to ? (
              <small>
                {" "}
                → {row.to}
                {row.g ? "(추정)" : ""}
              </small>
            ) : null}
          </span>
          <span class="mem-q-text">{row.tr ? `${row.t} (${row.tr})` : row.t}</span>
          {/* 옆에 한국어가 없는 대사는 서재의 번역을 아래에 (영어로 정리한 방 · 영어 소설은 그 챕터의 번역) */}
          {!row.tr && <Ko text={row.t} />}
        </button>
        <span class="mem-q-meta">
          {row.r && SENDER[row.r] ? `${sender(row.r)} ` : ""}#{row.n}
          {pick ? (
            <Tag tone="warn">고침 · 저장 전</Tag>
          ) : row.m ? (
            <Tag>직접 고침</Tag>
          ) : row.a === "pronoun" ? (
            <Tag>he·she로 채움</Tag>
          ) : row.a === "paragraph" ? (
            <Tag>같은 문단으로 채움</Tag>
          ) : row.u === "vocative" ? (
            <Tag>부른 이름으로 채움</Tag>
          ) : row.u === "flow" ? (
            <Tag>주고받기로 채움</Tag>
          ) : row.u === "named" ? (
            <Tag>나온 이름으로 채움</Tag>
          ) : !by && row.w ? (
            <Tag>규칙: {whyText(row.w)}</Tag>
          ) : null}
        </span>
        {isOpen && (
          <div class="mem-q-pick">
            <div class="chips" role="group" aria-label="말한 사람 고르기">
              {choices.map((name) => (
                <button key={name} class="chip" aria-pressed={by === name} onClick={() => choose(row, name)}>
                  {name}
                </button>
              ))}
              <button class="chip" aria-expanded={typing !== null} onClick={() => setTyping(typing === null ? "" : null)}>
                다른 이름…
              </button>
              <button class="chip" aria-pressed={by === null} onClick={() => choose(row, null)}>
                비우기
              </button>
            </div>
            {typing !== null && (
              <div class="mem-q-type">
                <TextField label="말한 사람" value={typing} onValue={setTyping} placeholder="이름을 적어요" />
                <button class="btn small primary" disabled={!typing.trim()} onClick={() => choose(row, typing.trim().slice(0, 40))}>
                  이 이름으로
                </button>
              </div>
            )}
            {pick && (
              <button class="btn small ghost" onClick={() => choose(row, pick.was)}>
                <Icon name="undo" />
                처음대로 ({pick.was ?? "누군지 모름"})
              </button>
            )}
            {a === undefined ? (
              <button class="btn small ghost" onClick={() => void peek(row)}>
                <Icon name="file-text" />
                앞뒤 글 보기
              </button>
            ) : a === "loading" ? (
              <span class="field-hint">앞뒤 글을 읽는 중…</span>
            ) : a === "failed" ? (
              <span class="field-hint">앞뒤 글을 읽지 못했어요.</span>
            ) : !a.found ? (
              <span class="field-hint">{sw("이 대사가 든 메시지가 지금은 방에 없어요.")}</span>
            ) : (
              <div class="mem-q-around">
                <small>
                  {a.role && SENDER[a.role] ? `${sender(a.role)} ` : sw("메시지 ")}#{a.number}
                  {a.located ? "" : " · 대사의 자리를 찾지 못해 앞부분을 보여 줘요"}
                </small>
                <p>
                  {a.cutBefore ? "…" : ""}
                  {a.before}
                  {a.located ? <mark>{a.quote}</mark> : a.quote}
                  {a.after}
                  {a.cutAfter ? "…" : ""}
                </p>
              </div>
            )}
          </div>
        )}
      </div>,
    );
  }
  return (
    <>
      <div class="mem-q-lead" ref={top}>
        <p class="field-hint">
          {sw("이 방의 대사만 이야기 순서로 모았어요. 누가 한 말로 적혀 있는지 훑어보고, 틀린 줄은 눌러서 고쳐요. 고친 줄은 '직접 고침'으로 적혀서 AI가 다시 바꾸지 않아요.")}
        </p>
        {tagCard}
        {tidying ? (
          <p class="mem-note">{sw("지금 이 방의 기억을 정리하는 중이에요. 끝나면 목록을 다시 읽어요. 고칠 줄은 미리 골라 둘 수 있고, 저장은 정리가 끝난 뒤에 돼요.")}</p>
        ) : gaps?.pair && info?.attributionCheck?.mode === "rules" && gaps.open + gaps.asked > 0 ? (
          <div class="mem-note" role="status">
            <span>{sw(`화자가 비어 있는 대사가 ${n(gaps.open + gaps.asked)}줄 있어요. 이 방은 대사 확인 방식이 '내장 지침대로'라서 기억 모델에게 묻지 않아요. 아래에서 '빈칸'을 눌러 직접 채우거나, 'AI로 대사 채우기(유료)'를 눌러 채울 수 있어요.`)}</span>
            {!story && <span>두 사람이 주고받는 대사는 규칙이 채워요. 장면을 정리할 때마다 돌고, 지금 바로 돌릴 수도 있어요.</span>}
            {!story && view.why && Object.keys(view.why).length > 0 && (
              <span>
                규칙이 채우지 못한 까닭:{" "}
                {Object.entries(view.why)
                  .sort((a, b) => b[1] - a[1])
                  .map(([r, k]) => `${WHY[r] ?? r} ${n(k)}`)
                  .join(" · ")}
              </span>
            )}
            <div class="mem-fill-pair">
              {!story && (
                <button class="btn small" disabled={busy || tidying || view.busy || picks.size > 0} onClick={() => void runTurns()}>
                  <Icon name="wand" />
                  <span class="mem-fill-label">
                    <span>내장 지침으로</span>
                    <span>대사 채우기(무료)</span>
                  </span>
                </button>
              )}
              <button class="btn small" disabled={busy || tidying || view.busy || picks.size > 0 || gaps.open === 0} onClick={() => void fillOnce(gaps.open)}>
                <Icon name="sparkles" />
                <span class="mem-fill-label">
                  <span>AI로</span>
                  <span>대사 채우기(유료)</span>
                </span>
              </button>
            </div>
            {picks.size > 0 && <span class="field-hint">고쳐 둔 {n(picks.size)}줄을 먼저 저장하거나 되돌려 주세요.</span>}
            {gaps.open === 0 && <span class="field-hint">남은 {n(gaps.asked)}줄은 AI에게도 물어봤지만 누가 한 말인지 가리지 못한 줄이에요. 같은 줄은 다시 묻지 않아요.</span>}
          </div>
        ) : gaps?.pair && gaps.open > 0 && info?.attributionCheck?.mode === "off" ? (
          <div class="mem-note" role="status">
            <span>{sw(`화자가 비어 있는 대사가 ${n(gaps.open)}줄 있어요. 이 방은 대사 확인 방식이 '끄기'라 기억 모델에게 묻지 않아요. 아래에서 화자가 빈 줄만 모아 직접 채우거나, 설정 › 이 방에서 'AI에게 묻기'로 바꾼 뒤 AI로 채울 수 있어요.`)}</span>
          </div>
        ) : gaps?.pair && gaps.open > 0 ? (
          <div class="mem-note" role="status">
            <span>
              화자가 비어 있는 대사 가운데 AI에게 아직 묻지 않은 것이 {n(gaps.open)}줄 있어요. 누르면 기억 모델을 {n(Math.ceil(gaps.open / 16))}번쯤 불러서 앞뒤 흐름으로 채워요(직접 고친 줄은 건드리지 않아요).
            </span>
            <button class="btn small primary" disabled={busy} onClick={fill}>
              <Icon name="wand" />
              AI로 화자 채우기
            </button>
          </div>
        ) : c.blank > 0 ? (
          <p class="field-hint">빈칸 {n(c.blank)}줄은 AI가 누가 한 말인지 가리지 못했거나 직접 비운 줄이에요. '빈칸'을 눌러 모아 보고 채울 수 있어요.</p>
        ) : null}
      </div>
      <div class="mem-chips" role="group" aria-label="거르기">
        {chip("전체", c.total, "all")}
        {chip("빈칸", c.blank, "blank")}
        {named.map((x) => chip(x.name, x.n, "name", x.name))}
        {chip("그 밖의 사람", c.other, "other")}
        {view.senders && chip("글쓴이와 다른 화자", c.cross, "cross")}
        {chip("직접 고친 줄", c.manual, "manual")}
        {story && chip("he·she · 같은 문단", c.soft ?? 0, "soft")}
        {!story && chip("부른 이름 · 주고받기", c.turn ?? 0, "turn")}
      </div>
      {view.filter === "soft" && (
        <p class="field-hint">말꼬리의 he · she, 또는 같은 문단에 있는 다른 대사의 말꼬리로 채운 줄이에요. I said · 이름 말꼬리보다 덜 확실해서 모아 봤어요. 틀린 줄은 눌러서 고쳐요.</p>
      )}
      {view.filter === "blank" && !story && view.why && Object.keys(view.why).length > 0 && (
        <p class="field-hint">
          줄마다 규칙이 채우지 못한 까닭을 붙여 두었어요. 기준 없음: 이어지는 대사에 누가 한 말인지 알 수 있는 대사가 없어요(이름이나 호칭으로 부르거나 한 사람의 이름이 나온 대사, '…가 말했다'가 붙은 대사, 화자가 적힌 줄. 기억 모델이 줄로 남기지 않은 대사까지 봐요). 앞뒤가 엇갈림: 앞과 뒤의 기준이 다른 사람을 가리켜요(같은 사람이 문단을 나눠 말했을 수 있어요). 다른 사람이 있음: 그 답장에서 둘 말고 다른 사람이 말하거나 듣거나 불렸어요. 서술이 섞인 문단: 그 줄이 한 사람을 부르거나 한 사람의 이름만 말할 때만 채워요. 내 글: 이름을 부른 줄만 채워요.
        </p>
      )}
      {view.filter === "turn" && (
        <p class="field-hint">두 사람이 주고받는 대사에서 규칙으로 채운 줄이에요. 이름을 부른 줄은 부르지 않은 쪽이 한 말로, 한 사람의 이름만 나온 줄은 다른 쪽이 한 말로, 대사만 있는 문단이 이어지면 번갈아 한 말로 봤어요. 틀린 줄은 눌러서 고치면 '직접 고침'이 되어 규칙이 다시 바꾸지 않아요.</p>
      )}
      {view.filter === "cross" && <p class="field-hint">{sw("내 글 안의 대사를 캐릭터가 했다고 적은 줄, 답장 안의 대사를 내 캐릭터가 했다고 적은 줄이에요. 틀렸다는 뜻은 아니고, 잘못 붙기 쉬운 자리라 모아 봤어요.")}</p>}
      {view.filter === "other" && <p class="field-hint">방의 캐릭터도 내 캐릭터도 아닌 이름으로 적힌 줄이에요 (주변 인물).</p>}
      {failed && <p class="mem-note warn">새로 읽지 못했어요. {failed}</p>}
      {pager}
      {view.total === 0 ? (
        <p class="mem-note">{c.total === 0 ? "아직 정리한 대사가 없어요. 한눈에 화면에서 '이어서 정리'를 누르면 장면과 대사가 쌓여요." : "여기에 맞는 대사가 없어요."}</p>
      ) : (
        <div class={`mem-q-list${loading ? " is-loading" : ""}`}>{rows}</div>
      )}
      {pager}
      {picks.size > 0 && (
        <div class="mem-bulk">
          <span>
            {n(picks.size)}줄 고침{tidying || view.busy ? " · 정리가 끝난 뒤에 저장할 수 있어요" : ""}
          </span>
          <button class="btn small ghost" disabled={busy} onClick={() => setPicks(new Map())}>
            되돌리기
          </button>
          <button class="btn primary small" disabled={busy || tidying || view.busy} onClick={() => void save()}>
            <Icon name="check" />
            저장
          </button>
        </div>
      )}
    </>
  );
}
