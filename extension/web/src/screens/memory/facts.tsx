// 사실 › 인물: facts that stay true per person and topic, conflicting records, picking several, adding facts.
import type { ComponentChildren } from "preact";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { SelectBox } from "../../components/Library.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { lite, enc, FACT_TOPICS, isGroup, listText, mm, NONE_LABEL, room, running, type MmFact } from "./mm.ts";
import { EmptyNote, Ko, MarkButtons, People, SceneLink, Section, Tag, TextField, useMem, useShown } from "./parts.tsx";
import { PersonFillSheet } from "./person-fill.tsx";
import { NewFactSheet } from "./scenes.tsx";

export interface MmConflict {
  id: string;
  about: string;
  reason: string;
  a: string;
  b: string;
  aText: string;
  bText: string;
  aScene?: string | null;
  bScene?: string | null;
  status: "open" | "keepA" | "keepB" | "both" | "dismissed";
}
export interface MmConflicts {
  conflicts: MmConflict[];
  open: number;
}

/** What else a deletion does: the facts a fact was merged from go with it; an older fact it stood in for comes back. */
function deletionNote(all: MmFact[], ids: string[]): string {
  const gone = new Set<string>();
  const take = (id: string) => {
    const fact = gone.has(id) ? null : all.find((f) => f.id === id);
    if (!fact) return;
    gone.add(id);
    for (const source of fact.sources ?? []) if (all.some((f) => f.id === source && f.replacedBy === id)) take(source);
  };
  for (const id of ids) take(id);
  const also = [...gone].filter((id) => !ids.includes(id));
  const back = all.filter((f) => f.replacedBy && gone.has(f.replacedBy) && !gone.has(f.id)).map((f) => f.id);
  const list = (found: string[]) => `${found.slice(0, 5).join(" · ")}${found.length > 5 ? ` 외 ${found.length - 5}개` : ""}`;
  return [also.length ? `합쳐지기 전의 사실(${list(also)})도 함께 지워요.` : "", back.length ? `대신하던 예전 사실(${list(back)})은 다시 기억에 들어가요.` : "", "되돌릴 수 없어요."].filter(Boolean).join(" ");
}

const ANSWER: Record<string, string> = { keepA: "앞의 것을 남김", keepB: "뒤의 것을 남김", both: "둘 다 맞음", dismissed: "무시함" };

const TOPIC_LABEL: Record<string, string> = Object.fromEntries(FACT_TOPICS.map((t) => [t.key, t.label]));
const NONE = "none";
const topicName = (key: string | null) => (key ? (TOPIC_LABEL[key] ?? NONE_LABEL) : NONE_LABEL);
const topicTo = (key: string | null) => `'${topicName(key)}'${FACT_TOPICS.find((t) => t.key === key)?.to ?? "으로"}`;

interface TopicJob {
  state: "idle" | "running" | "done" | "stopped" | "error";
  again?: boolean;
  done?: number;
  total?: number;
  calls?: number;
  facts?: number;
  sorted?: number;
  changed?: number;
  left?: number;
  error?: string | null;
  note?: string | null;
}
type TopicBefore = Array<{ id: string; topic: string | null; by: string | null }>;
interface TopicView {
  keys: string[];
  topics: Record<string, string>;
  hand: string[];
  counts: { facts: number; live: number; sorted: number; unsorted: number; hand: number };
  ask: { facts: number; calls: number; againFacts: number; againCalls: number };
  job: TopicJob;
  busy: boolean;
  moved?: number;
  before?: TopicBefore;
}

type Filter = "all" | "guess" | "state" | "edited";
const FILTERS: Array<[Filter, string]> = [
  ["all", "전체"],
  ["guess", "추정만"],
  ["state", "지금 상태만"],
  ["edited", "직접 고친 것만"],
];
const GUESS = /\(추정\)|추정된다|\((?:presumed|likely|guess(?:ed)?|assumed|inferred|speculated)\)/i;
const isEdited = (f: MmFact) => Boolean(f.edited || (f.knowSet?.length ?? 0) > 0 || f.knownLock);
const passes = (f: MmFact, filter: Filter) => filter === "all" || (filter === "guess" ? GUESS.test(f.text) : filter === "state" ? f.state === true : isEdited(f));

type Off = "left" | "behind" | "merged";
const OFF: Array<[Off, string]> = [
  ["left", "답변에서 뺀 것"],
  ["behind", "충돌에서 뒤로 물린 것"],
  ["merged", "합쳐진 것"],
];

const folds = new Map<string, boolean>();

const n = (x: number) => x.toLocaleString("en-US");

export function FactsTab({ focus, conflicts }: { focus: string | null; conflicts: MmConflicts | null }) {
  const { store, info, act, chatId, busy, log } = useMem();
  const [edit, setEdit] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [filling, setFilling] = useState(false);
  const [picking, setPicking] = useState(false);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [moving, setMoving] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<TopicView | null>(null);
  const [tick, setTick] = useState(0);
  const [note, setNote] = useState<{ text: string; undo?: TopicBefore } | null>(null);
  /** The library lives in a shadow root: a person's group is looked up from there, not from the page */
  const lead = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (focus) setEdit(focus);
  }, [focus]);
  useEffect(() => {
    let on = true;
    mm.get<TopicView>(lite(chatId, "/fact-topics"))
      .then((v) => on && setView(v))
      .catch(() => on && setView(null));
    return () => {
      on = false;
    };
  }, [chatId, store]);
  const sorting = view?.job.state === "running";
  useEffect(() => {
    if (!sorting) return;
    let on = true;
    const timer = window.setTimeout(() => {
      mm.get<TopicView>(lite(chatId, "/fact-topics"))
        .then((v) => on && setView(v))
        .catch(() => on && setTick((t) => t + 1));
    }, 1500);
    return () => {
      on = false;
      window.clearTimeout(timer);
    };
  }, [sorting, view, tick, chatId]);

  const data = useMemo(() => {
    const facts = store?.facts ?? [];
    const ids = new Set(facts.map((f) => f.id));
    const superseded = new Set<string>();
    for (const c of conflicts?.conflicts ?? []) {
      if (c.status === "keepA") superseded.add(c.b);
      else if (c.status === "keepB") superseded.add(c.a);
    }
    const excluded = new Set(info?.recallPrefs?.excluded ?? []);
    const pinned = new Set(info?.recallPrefs?.pinned ?? []);
    const hand = new Set(view?.hand ?? []);
    const topicOf = (f: MmFact): string | null => {
      const key = view ? view.topics[f.id] : f.liteTopic;
      return key && TOPIC_LABEL[key] ? key : null;
    };
    const offOf = (f: MmFact): Off | null => (f.replacedBy && ids.has(f.replacedBy) ? "merged" : superseded.has(f.id) ? "behind" : excluded.has(f.id) ? "left" : null);
    const people = new Map<string, Map<string, MmFact[]>>();
    const off = new Map<Off, MmFact[]>();
    const counts: Record<Filter, number> = { all: 0, guess: 0, state: 0, edited: 0 };
    for (const f of facts) {
      const why = offOf(f);
      for (const [key] of FILTERS) if (passes(f, key)) counts[key]++;
      if (!passes(f, filter)) continue;
      if (why) {
        off.set(why, [...(off.get(why) ?? []), f]);
        continue;
      }
      const who = f.about || "그 밖";
      const topic = topicOf(f) ?? NONE;
      const group = people.get(who) ?? new Map<string, MmFact[]>();
      group.set(topic, [...(group.get(topic) ?? []), f]);
      people.set(who, group);
    }
    return { ids, pinned, hand, topicOf, offOf, people, off, counts, offCount: [...off.values()].reduce((sum, list) => sum + list.length, 0) };
  }, [store, conflicts, info, view, filter]);

  if (!store) return <div class="loading">펼치는 중…</div>;

  const tidying = running(info) || view?.busy === true;
  const fact = edit ? store.facts.find((f) => f.id === edit) : null;
  const toggle = (id: string) => {
    const next = new Set(picked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setPicked(next);
  };
  const toggleAll = (list: MmFact[]) => {
    const next = new Set(picked);
    const all = list.every((f) => next.has(f.id));
    for (const f of list) {
      if (all) next.delete(f.id);
      else next.add(f.id);
    }
    setPicked(next);
  };
  const endPicking = () => {
    setPicked(new Set());
    setPicking(false);
    setMoving(false);
  };
  const bulkExclude = async () => {
    const left = new Set(info?.recallPrefs?.excluded ?? []);
    const list = [...picked].filter((id) => !left.has(id));
    const ok = await act(async () => {
      for (const id of list) await mm.post(room(chatId, "/recall-prefs"), { id, action: "exclude" });
    }, `사실 ${list.length}개를 답변에서 뺐어요. 맨 아래 '기억에 들어가지 않는 사실'에 모여 있고, 사실마다 '빼기'를 다시 누르면 돌아와요.`, ["info"]);
    if (ok) endPicking();
  };
  const bulkDelete = async () => {
    if (!(await confirm(`사실 ${picked.size}개를 지울까요?`, { body: deletionNote(store?.facts ?? [], [...picked]), ok: "지우기", danger: true }))) return;
    const list = [...picked];
    const ok = await act(async () => {
      const gone = new Set<string>();
      for (const id of list) if (!gone.has(id)) for (const x of (await mm.del<{ ids?: string[] }>(room(chatId, `/facts/${enc(id)}`))).ids ?? [id]) gone.add(x);
    }, `사실 ${list.length}개를 지웠어요.`, ["store", "info"]);
    if (ok) endPicking();
  };
  const move = async (ids: string[], topic: string | null): Promise<boolean> => {
    let got: TopicView | null = null;
    const ok = await act(async () => {
      got = await mm.post<TopicView>(lite(chatId, "/fact-topics/move"), { ids, topic });
    }, undefined, []);
    const out = got as TopicView | null;
    if (!ok || !out) return false;
    setView(out);
    const before = out.before ?? [];
    const text = !before.length ? "이미 그 주제에 있어요." : ids.length === 1 ? `${ids[0]}의 주제를 ${topicTo(topic)} 옮겼어요.` : `사실 ${n(before.length)}개의 주제를 ${topicTo(topic)} 옮겼어요.`;
    setNote({ text, ...(before.length ? { undo: before } : {}) });
    if (before.length) log(`사실 ${n(before.length)}개의 주제를 ${topicTo(topic)} 옮김`, () => mm.post(lite(chatId, "/fact-topics/move"), { set: before }));
    return true;
  };
  const undoMove = async (before: TopicBefore) => {
    let got: TopicView | null = null;
    const ok = await act(async () => {
      got = await mm.post<TopicView>(lite(chatId, "/fact-topics/move"), { set: before });
    }, undefined, []);
    if (ok && got) {
      setView(got);
      setNote({ text: "옮기기 전으로 되돌렸어요." });
    }
  };
  const sort = async (again: boolean) => {
    if (again && !(await confirm("주제를 전부 다시 나눌까요?", { body: `직접 옮긴 사실은 그대로 두고, 나머지 ${n(view?.ask.againFacts ?? 0)}개를 기억 모델에게 다시 물어요 (${n(view?.ask.againCalls ?? 0)}번). 사실의 글은 바뀌지 않아요.`, ok: "다시 나누기" }))) return;
    let got: TopicView | null = null;
    const ok = await act(async () => {
      got = await mm.post<TopicView>(lite(chatId, "/fact-topics/sort"), again ? { again: true } : {});
    }, undefined, []);
    if (ok && got) {
      setNote(null);
      setView(got);
    }
  };
  const stop = async () => {
    let got: TopicView | null = null;
    const ok = await act(async () => {
      got = await mm.post<TopicView>(lite(chatId, "/fact-topics/stop"), {});
    }, undefined, []);
    if (ok && got) setView(got);
  };

  const row = (f: MmFact, opts: { who?: boolean } = {}) => (
    <FactRow
      key={f.id}
      fact={f}
      off={data.offOf(f)}
      pinned={data.pinned.has(f.id)}
      who={opts.who}
      picking={picking}
      picked={picked.has(f.id)}
      onOpen={() => (picking ? toggle(f.id) : setEdit(f.id))}
    />
  );
  const job = view?.job;
  const filtering = filter !== "all";

  return (
    <>
      <p class="field-hint mem-lead" ref={lead}>사람마다 앞으로도 계속 맞는 설정 · 성격 · 과거 · 관계예요. 사람과 주제마다 접어 두었고, 한 줄을 누르면 고칠 수 있어요.</p>
      <div class="btn-row">
        <button class="btn small" onClick={() => setAdding(true)} disabled={!store.scenes.length}>
          <Icon name="plus" />
          사실 더하기
        </button>
        <button class="btn small" onClick={() => setFilling(true)} disabled={!store.scenes.length}>
          <Icon name="search" />
          인물 찾아 채우기
        </button>
        {store.facts.length > 0 && (
          <button class="btn small" aria-pressed={picking} onClick={() => (picking ? endPicking() : setPicking(true))}>
            <Icon name="check" />
            {picking ? "고르기 끝" : "여럿 고르기"}
          </button>
        )}
      </div>
      {view && store.facts.length > 0 && (
        <div class="mem-panel mem-ft-card" data-topic-job={job?.state ?? "idle"}>
          {sorting ? (
            <>
              <span role="status">
                <b>주제를 나누는 중</b> · 묶음 {n(job?.done ?? 0)}/{n(job?.total ?? 0)} · {n(job?.sorted ?? 0)}개 나눔
              </span>
              <div class="mem-ft-acts">
                <button class="btn small" disabled={busy} onClick={() => void stop()}>
                  멈추기
                </button>
              </div>
            </>
          ) : (
            <>
              <span>
                {view.ask.facts > 0 ? (
                  <>
                    주제가 없는 사실 <b>{n(view.ask.facts)}개</b>
                  </>
                ) : (
                  <>사실을 모두 주제로 나눠 두었어요.</>
                )}
                {view.counts.hand > 0 ? ` · 직접 옮긴 것 ${n(view.counts.hand)}개` : ""}
              </span>
              <div class="mem-ft-acts">
                {view.ask.facts > 0 && (
                  <button class="btn small" disabled={busy || tidying} onClick={() => void sort(false)}>
                    <Icon name="wand" />
                    주제 나누기
                  </button>
                )}
                {view.counts.sorted > 0 && view.ask.againFacts > 0 && (
                  <button class="btn small ghost" disabled={busy || tidying} onClick={() => void sort(true)}>
                    전부 다시 나누기
                  </button>
                )}
              </div>
              {view.ask.facts > 0 && (
                <span class="field-hint">
                  {tidying
                    ? "정리가 끝난 뒤에 누를 수 있어요."
                    : view.counts.sorted > 0
                      ? `기억 모델에게 ${n(view.ask.calls)}번 물어요.`
                      : `기억 모델에게 ${n(view.ask.calls)}번 물어요. 번호와 주제만 받아서 사실의 글은 바뀌지 않아요. 새로 생기는 사실은 정리할 때 저절로 나뉘어요.`}
                </span>
              )}
              {/* 가장 최근 것 하나만: 옮긴 쪽지가 있으면 그것, 없으면 나누기의 결과 */}
              {!note && job && job.state !== "idle" && (
                <span class={`mem-ft-result${job.state === "error" ? " warn" : ""}`} role="status">
                  {jobResult(job)}
                </span>
              )}
            </>
          )}
          {note && (
            <div class="mem-ft-note" role="status">
              <span class="mem-ft-result">{note.text}</span>
              {note.undo && (
                <button class="btn small ghost" disabled={busy} onClick={() => void undoMove(note.undo!)}>
                  되돌리기
                </button>
              )}
            </div>
          )}
        </div>
      )}
      {store.facts.length > 0 && (
        <div class="chips mem-ft-filters" role="group" aria-label="걸러 보기">
          {FILTERS.map(([key, label]) => (
            <button key={key} class="chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {label}
              {key !== "all" && <small>{n(data.counts[key])}</small>}
            </button>
          ))}
        </div>
      )}
      {conflicts && conflicts.conflicts.length > 0 && <ConflictsPanel data={conflicts} />}
      {!store.facts.length && <EmptyNote title="아직 알게 된 사실이 없어요." />}
      {store.facts.length > 0 && !data.people.size && !data.offCount && <EmptyNote title="여기에 맞는 사실이 없어요.">'전체'를 누르면 모두 보여요.</EmptyNote>}
      {[...data.people].map(([who, groups]) => {
        const total = [...groups.values()].reduce((sum, list) => sum + list.length, 0);
        const order = [...FACT_TOPICS.map((t) => t.key as string), NONE].filter((key) => groups.has(key));
        return (
          <PersonFold key={`${who}:${filter}`} id={`${chatId}|person|${who}|${filter}`} title={who} count={n(total)} open={filtering}>
            {order.map((key) => {
              const list = groups.get(key)!;
              return (
                <Fold
                  key={`${key}:${filter}`}
                  id={`${chatId}|${who}|${key}|${filter}`}
                  title={topicName(key === NONE ? null : key)}
                  count={list.length}
                  open={filtering || total <= 12 || order.length === 1}
                  topic={key}
                  tools={
                    picking ? (
                      <button
                        class="btn small ghost mem-ft-all"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleAll(list);
                        }}
                      >
                        {list.every((f) => picked.has(f.id)) ? "모두 풀기" : "모두 고르기"}
                      </button>
                    ) : null
                  }
                >
                  {list.map((f) => row(f))}
                </Fold>
              );
            })}
          </PersonFold>
        );
      })}
      {data.offCount > 0 && (
        <section class="mem-panel mem-ft-off">
          <Fold
            key={`off:${filter}`}
            id={`${chatId}|off|${filter}`}
            title="기억에 들어가지 않는 사실"
            count={data.offCount}
            open={false}
            topic="off"
            hint="답변에서 뺐거나, 충돌에서 뒤로 물렸거나, 다른 사실로 합쳐진 것이에요. 지우지 않고 여기 모아 둬요."
          >
            {OFF.filter(([why]) => data.off.has(why)).map(([why, label]) => (
              <div key={why} class="mem-ft-why" data-off={why}>
                <small>
                  {label} {n(data.off.get(why)!.length)}
                </small>
                {data.off.get(why)!.map((f) => row(f, { who: true }))}
              </div>
            ))}
          </Fold>
        </section>
      )}
      {picking && picked.size > 0 && (
        <div class="mem-bulk mem-ft-bulk" role="region" aria-label="고른 사실">
          <span>{n(picked.size)}개 고름</span>
          <button class="btn small" disabled={busy || tidying} onClick={() => setMoving(true)}>
            주제 옮기기
          </button>
          <button class="btn small" disabled={busy} onClick={() => void bulkExclude()}>
            답변에서 빼기
          </button>
          <button class="btn small danger" disabled={busy} onClick={() => void bulkDelete()}>
            <Icon name="trash" />
            지우기
          </button>
        </div>
      )}
      {moving && (
        <Sheet title={`주제 옮기기 · ${n(picked.size)}개`} onClose={() => setMoving(false)}>
          <p class="field-hint">직접 옮긴 사실은 나중에 주제를 다시 나눠도 그 자리에 있어요.</p>
          <div class="mem-ft-moves">
            {[...FACT_TOPICS.map((t) => t.key as string), NONE].map((key) => (
              <button
                key={key}
                class="btn"
                disabled={busy}
                data-move={key}
                onClick={async () => {
                  if (await move([...picked], key === NONE ? null : key)) endPicking();
                }}
              >
                {topicName(key === NONE ? null : key)}
              </button>
            ))}
          </div>
        </Sheet>
      )}
      {fact && (
        <FactSheet
          key={fact.id}
          fact={fact}
          replaced={Boolean(fact.replacedBy && data.ids.has(fact.replacedBy))}
          topic={view ? data.topicOf(fact) : undefined}
          byHand={data.hand.has(fact.id)}
          locked={tidying}
          onMove={(topic) => move([fact.id], topic)}
          onClose={() => setEdit(null)}
        />
      )}
      {adding && <NewFactSheet onClose={() => setAdding(false)} />}
      {filling && (
        <PersonFillSheet
          onClose={() => setFilling(false)}
          onDone={(about) => {
            // The person the facts went to is opened and scrolled to (their group when nothing is filtered)
            folds.set(`${chatId}|person|${about}|all`, true);
            setFilter("all");
            setFilling(false);
            window.setTimeout(() => {
              const root = lead.current?.getRootNode() as Document | ShadowRoot | undefined;
              root?.querySelector(`[data-fact-person="${CSS.escape(about)}"]`)?.scrollIntoView({ block: "start" });
            }, 60);
          }}
        />
      )}
    </>
  );
}

function jobResult(job: TopicJob): string {
  const sorted = n(job.sorted ?? 0);
  const left = job.left ?? 0;
  if (job.state === "done") return !left ? `방금 ${sorted}개를 나눴어요.` : job.again ? `방금 ${sorted}개를 나눴어요. ${n(left)}개는 답을 받지 못해 그대로 두었어요.` : `방금 ${sorted}개를 나눴어요. ${n(left)}개는 답을 받지 못해 '${NONE_LABEL}'에 있어요 (직접 옮기거나 한 번 더 눌러 보세요).`;
  if (job.state === "stopped") return job.note === "organizing" ? `이 방의 기억 정리가 시작되어 멈췄어요. 그때까지 ${sorted}개를 나눴고, 정리가 끝난 뒤에 다시 누르면 이어서 해요.` : `멈췄어요. 그때까지 ${sorted}개를 나눴어요.`;
  if (job.state === "error") return `기억 모델에게 답을 받지 못했어요: ${job.error || "까닭을 알 수 없어요"} ${(job.sorted ?? 0) > 0 ? `그때까지 나눈 ${sorted}개는 그대로 있어요.` : ""}`.trim();
  return "";
}

function PersonFold(props: { id: string; title: string; count: string; open: boolean; children: ComponentChildren }) {
  const [, redraw] = useState(0);
  const open = folds.get(props.id) ?? props.open;
  return (
    <details
      class="mem-panel mem-fold mem-ft-person"
      data-fact-person={props.title}
      open={open}
      onToggle={(e) => {
        const now = (e.currentTarget as HTMLDetailsElement).open;
        if (now === open) return;
        folds.set(props.id, now);
        redraw((x) => x + 1);
      }}
    >
      <summary class="mem-panel-h">
        <b>{props.title}</b>
        <span class="mem-count">{props.count}</span>
        <Icon name="down" />
      </summary>
      {open && props.children}
    </details>
  );
}

function Fold(props: { id: string; title: string; count: number; open: boolean; topic: string; children: ComponentChildren; tools?: ComponentChildren; hint?: string }) {
  const [, redraw] = useState(0);
  const open = folds.get(props.id) ?? props.open;
  return (
    <details
      class="mem-ft-topic"
      data-topic={props.topic}
      open={open}
      onToggle={(e) => {
        const now = (e.currentTarget as HTMLDetailsElement).open;
        if (now === open) return;
        folds.set(props.id, now);
        redraw((x) => x + 1);
      }}
    >
      <summary>
        <b>{props.title}</b>
        {props.tools}
        <span class="mem-count">{n(props.count)}</span>
        <Icon name="down" />
      </summary>
      {open && props.hint && <p class="field-hint">{props.hint}</p>}
      {open && props.children}
    </details>
  );
}

function FactRow(props: { fact: MmFact; off: Off | null; pinned: boolean; who?: boolean; picking: boolean; picked: boolean; onOpen: () => void }) {
  const shown = useShown();
  const f = props.fact;
  return (
    <div class={`mem-fact mem-fact-c${props.off ? " is-off" : ""}`} data-fact={f.id}>
      {props.picking && (
        <span class="mem-pick" aria-hidden="true">
          <SelectBox on={props.picked} />
        </span>
      )}
      <button class="mem-fact-open" aria-label={props.picking ? `${f.id} 고르기` : `${f.id} 사실 고치기`} aria-pressed={props.picking ? props.picked : undefined} onClick={props.onOpen}>
        <span class="mem-fact-text">{shown(f.text)}</span>
        <span class="mem-fact-meta">
          <span class="mem-fact-id">{f.id}</span>
          {props.who && <Tag>{f.about || "그 밖"}</Tag>}
          {f.state === true && <Tag>지금 상태</Tag>}
          {isEdited(f) && <Tag tone="ok">직접 고침</Tag>}
          {props.pinned && <Tag tone="ok">중요</Tag>}
          {(f.unaware?.length ?? 0) + (f.guess?.length ?? 0) > 0 && <Tag tone="warn">모르는 사람 있음</Tag>}
          {props.off === "merged" && <Tag tone="warn">{f.replacedBy}로 합쳐짐</Tag>}
        </span>
      </button>
    </div>
  );
}

function FactSheet({ fact, replaced, topic, byHand, locked, onMove, onClose }: { fact: MmFact; replaced: boolean; topic: string | null | undefined; byHand: boolean; locked: boolean; onMove: (topic: string | null) => Promise<boolean>; onClose: () => void }) {
  const { act, chatId, info, store, busy } = useMem();
  const group = isGroup(info, store);
  const [text, setText] = useState(fact.text);
  const [knownBy, setKnownBy] = useState(listText(fact.knownBy));
  const [unaware, setUnaware] = useState(listText(fact.unaware));
  const [guess, setGuess] = useState(listText(fact.guess));
  const scene = fact.sceneId ? store?.scenes.find((s) => s.id === fact.sceneId) : null;
  const save = async () => {
    const ok = await act(() => mm.patch(room(chatId, `/facts/${enc(fact.id)}`), { text, ...(group ? { knownBy, unaware, guess } : {}) }), "사실을 저장했어요.", ["store", "info"]);
    if (ok) onClose();
  };
  const remove = async () => {
    if (!(await confirm(`${fact.id} 사실을 지울까요?`, { body: deletionNote(store?.facts ?? [], [fact.id]), ok: "지우기", danger: true }))) return;
    if (await act(() => mm.del(room(chatId, `/facts/${enc(fact.id)}`)), "사실을 지웠어요.", ["store", "info"])) onClose();
  };
  return (
    <Sheet
      title={
        <>
          {fact.id}
          <span class="mem-sub">{fact.about || "그 밖"}</span>
        </>
      }
      onClose={onClose}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void remove()}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn primary" onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      <div class="mem-sheet-tools">
        {!replaced && <MarkButtons id={fact.id} />}
        {scene && <SceneLink scene={scene} label="에서 알게 됨" />}
      </div>
      {replaced && <p class="mem-note">{fact.replacedBy}로 합쳐져서 기억에는 들어가지 않아요. 고치려면 {fact.replacedBy} 를 고쳐 주세요.</p>}
      <TextField label="사실" value={text} onValue={setText} long rows={4} />
      <Ko text={fact.text} />
      {topic !== undefined && (
        <div class="field">
          <span class="field-label">주제</span>
          <div class="chips mem-ft-chips" role="group" aria-label="주제 고르기">
            {FACT_TOPICS.map((t) => (
              <button key={t.key} class="chip" aria-pressed={topic === t.key} disabled={busy || locked} onClick={() => void (topic === t.key ? null : onMove(t.key))}>
                {t.label}
              </button>
            ))}
            <button class="chip" aria-pressed={topic === null} disabled={busy || locked} onClick={() => void (topic === null ? null : onMove(null))}>
              {NONE_LABEL}
            </button>
          </div>
          <span class="field-hint">{locked ? "정리가 끝난 뒤에 옮길 수 있어요." : byHand ? "직접 옮긴 사실이에요. 주제를 다시 나눠도 이 자리에 있어요." : "누르면 바로 옮겨요. 화면에서 나눠 보는 데만 쓰고, 답변에 넣는 기억 글은 바뀌지 않아요."}</span>
        </div>
      )}
      {group ? (
        <>
          <TextField label="아는 사람" value={knownBy} onValue={setKnownBy} placeholder="비워 두면 따로 정하지 않아요" hint="쉼표로 나눠요." />
          <TextField label="아직 모르는 인물" value={unaware} onValue={setUnaware} placeholder="모두 알면 비워요" />
          <TextField label="짐작만 하는 인물" value={guess} onValue={setGuess} placeholder="없으면 비워요" />
        </>
      ) : (
        <>
          <People label="아는 사람" list={fact.knownBy} tone="ok" />
          <People label="모르는 사람" list={fact.unaware} tone="warn" />
          <People label="짐작만" list={fact.guess} />
        </>
      )}
    </Sheet>
  );
}

function ConflictsPanel({ data }: { data: MmConflicts }) {
  const { act, chatId, store } = useMem();
  const title = (id?: string | null) => (id ? (store?.scenes.find((s) => s.id === id) ?? null) : null);
  const answer = (id: string, action: string, done: string) => void act(() => mm.post(room(chatId, `/conflicts/${enc(id)}`), { action }), done, ["conflicts", "info"]);
  return (
    <Section
      title={data.open ? `서로 다른 기록 ${data.open}건` : "서로 다른 기록 (모두 답함)"}
      open={data.open > 0}
      hint="같은 사람 · 대상의 기록 중 어긋나 보이는 거예요. 모델 없이 글만 견준 거라 틀릴 수 있어요. '앞의 것 남기기' · '뒤의 것 남기기'는 남기지 않은 쪽을 기억 칸에서만 빼고(지우지 않아요), '둘 다 맞음' · '무시'는 아무것도 바꾸지 않아요."
    >
      {data.conflicts.map((c) => (
        <div key={c.id} class="mem-conflict">
          <b>
            {c.about}: {c.reason}
          </b>
          <div class="mem-pair">
            {[
              ["앞", c.a, c.aText, c.aScene],
              ["뒤", c.b, c.bText, c.bScene],
            ].map(([side, id, text, scene]) => (
              <div key={side} class="mem-pair-side">
                <small>
                  {side} {id}
                </small>
                <p>{text}</p>
                <SceneLink scene={title(scene)} />
              </div>
            ))}
          </div>
          {c.status === "open" ? (
            <div class="btn-row">
              <button class="btn small" onClick={() => answer(c.id, "keepA", "앞의 것을 남기고 뒤의 것은 기억 칸에서 뺐어요.")}>
                앞의 것 남기기
              </button>
              <button class="btn small" onClick={() => answer(c.id, "keepB", "뒤의 것을 남기고 앞의 것은 기억 칸에서 뺐어요.")}>
                뒤의 것 남기기
              </button>
              <button class="btn small" onClick={() => answer(c.id, "both", "둘 다 맞는 것으로 했어요.")}>
                둘 다 맞음
              </button>
              <button class="btn small ghost" onClick={() => answer(c.id, "dismiss", "이 충돌을 무시했어요.")}>
                무시
              </button>
            </div>
          ) : (
            <p class="field-hint">
              내 답: {ANSWER[c.status] ?? c.status}{" "}
              <button class="btn small ghost" onClick={() => answer(c.id, "reopen", "다시 열었어요.")}>
                다시 열기
              </button>
            </p>
          )}
        </div>
      ))}
    </Section>
  );
}
