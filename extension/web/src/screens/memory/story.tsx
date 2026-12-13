// 이야기 › 시간순 · 줄기: scenes by in-story date (calendar, time of day) and threads of scenes that follow one matter.
import { useEffect, useMemo, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { toast } from "../../lib/store.ts";
import { afterOf, lite, lineKey, mm, partOf, room, running, sceneDaysOf, storyLines, TL_PART_MIN, TL_PARTS, type MmScene, type StoryLine } from "./mm.ts";
import { applyKoFixes, EmptyNote, KoFix, MoreButton, SceneLink, SceneLinks, Select, Tag, TextField, useMem, useShown, type KoFixes } from "./parts.tsx";
import { sw } from "./words.ts";

interface Day {
  key: string;
  day: string;
  list: MmScene[];
  iso: string | null;
  ymd: { y: number; m: number; d: number } | null;
  yearless: boolean;
}
const NO_DAY = "날짜 모름";
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

export function TimelineTab() {
  const { store, threads, chatId, info, act, busy, clock } = useMem();
  const shown = useShown();
  const [pick, setPick] = useState<{ run: string | null; month: string | null; part: string | null }>({ run: null, month: null, part: null });
  const [fix, setFix] = useState<{ date: string; from: string; to: string; near: boolean; guess?: boolean } | null>(null);
  useEffect(() => {
    setPick({ run: null, month: null, part: null });
    setFix(null);
  }, [chatId]);

  const scenes = useMemo(() => (store?.scenes ?? []).filter((s) => !s.ooc), [store]);
  const known = info?.storyDate ?? null;
  const dayOf = useMemo(() => sceneDaysOf(scenes, known), [scenes, known]);
  const days = useMemo(() => {
    const out: Day[] = [];
    for (const scene of scenes) {
      const at = dayOf.get(scene.id) ?? null;
      const day = at?.label ?? NO_DAY;
      const iso = at?.iso ?? null;
      if (!out.length || out.at(-1)!.day !== day) out.push({ key: scene.id, day, list: [], iso, ymd: at ? { y: at.y, m: at.m, d: at.d } : null, yearless: Boolean(at?.yearless) });
      out.at(-1)!.list.push(scene);
    }
    return out;
  }, [scenes, dayOf]);
  const lines = useMemo(() => storyLines(store), [store]);

  if (!store) return <div class="loading">펼치는 중…</div>;
  if (!scenes.length) return <EmptyNote title="아직 장면이 없어요.">장면이 정리되면 작중 날짜별로 이어서 보여 줘요.</EmptyNote>;

  const chapterOf = new Map<string, { id: string; title: string }>();
  for (const c of store.chapters ?? []) for (const id of c.scenes ?? []) chapterOf.set(id, c);
  const at = pick.run ? days.findIndex((d) => d.list.some((scene) => scene.id === pick.run)) : -1;
  const i = at >= 0 ? at : days.length - 1;
  const d = days[i]!;
  const parts = TL_PARTS.map((p) => ({ ...p, list: d.list.filter((scene) => partOf(scene) === p.key) })).filter((p) => p.list.length);
  const partsOn = d.list.length > TL_PART_MIN && parts.length > 1;
  const part = partsOn ? (parts.find((p) => p.key === pick.part) ?? null) : null;
  const list = part ? part.list : d.list;
  const go = (run: string) => {
    setPick({ run, month: null, part: null });
    setFix(null);
    document.querySelector(".sheet:has(.mem-tabs) .sheet-body")?.scrollTo({ top: 0 });
  };
  const tidying = running(info);
  const fixable = clock !== "real";
  const sameDay = d.iso ? days.filter((x) => x.iso === d.iso) : [];
  const at0 = fix ? Math.max(0, d.list.findIndex((scene) => scene.id === fix.from)) : 0;
  const at1 = fix ? Math.max(at0, d.list.findIndex((scene) => scene.id === fix.to)) : d.list.length - 1;
  const firstScene = d.list[at0]!;
  const lastScene = d.list[at1]!;
  const dates = info?.dates;
  const pinned =
    (dates?.fixes ?? []).filter((f) => f.number >= firstScene.start && f.number <= lastScene.end).length +
    (dates?.pins ?? []).filter((p) => p.to >= firstScene.start && p.from <= lastScene.end).length;
  const openFix = () => {
    if (fix) return setFix(null);
    const own = d.iso;
    const near = own ? null : ((i > 0 ? days[i - 1]!.iso : null) ?? (i < days.length - 1 ? days[i + 1]!.iso : null) ?? null);
    setFix({ date: own ?? near ?? "", from: d.list[0]!.id, to: d.list.at(-1)!.id, near: !own && !!near, guess: d.yearless });
  };
  const sceneWord = (scene: MmScene) => {
    const raw = dayOf.get(scene.id)?.raw;
    const rest = (raw ? String(scene.time ?? "").replace(raw, "") : String(scene.time ?? "")).replace(/\s+/g, " ").trim();
    return `${scene.id}${rest ? ` · ${rest.length > 22 ? `${rest.slice(0, 22)}…` : rest}` : ""}`;
  };
  const pin = (date: string | null) =>
    void act(
      async () => {
        const r = await mm.post<{ messages: number; redated: number; stamped: number }>(lite(chatId, "/dates/pin"), { from: firstScene.id, to: lastScene.id, date });
        toast(
          date
            ? sw`장면 ${(r.redated + r.stamped).toLocaleString()}개의 날짜를 맞췄어요 (메시지 ${r.messages.toLocaleString()}개에 날짜를 정했어요).`
            : r.messages
              ? `정해 둔 날짜를 거뒀어요 (장면 ${r.redated.toLocaleString()}개가 트래커 · 본문의 날짜로 돌아갔어요).`
              : "이 범위에는 정해 둔 날짜가 없어요.",
        );
        setPick({ run: firstScene.id, month: null, part: null });
        setFix(null);
      },
      undefined,
      ["info", "store"],
    );
  let lastChapter = i > 0 ? (chapterOf.get(days[i - 1]!.list.at(-1)!.id) ?? null) : null;

  return (
    <>
      <p class="field-hint mem-lead">{sw("작중 날짜별로 장면을 이어 보여 줘요. 장면에서 시작된 일이 그 뒤 어떻게 됐는지와 그 장면의 줄기도 같이 보여요. 장면 번호를 누르면 장면·챕터에서 열려요.")}</p>
      <Calendar days={days} shownDay={d} month={pick.month} onDay={go} onMonth={(month) => setPick({ ...pick, month })} />
      {partsOn && (
        <div class="mem-chips" role="group" aria-label="하루의 때">
          <button class="chip" aria-pressed={!part} onClick={() => setPick({ ...pick, part: null })}>
            하루 전체 <small>{d.list.length}</small>
          </button>
          {parts.map((p) => (
            <button key={p.key} class="chip" aria-pressed={part?.key === p.key} onClick={() => setPick({ ...pick, part: p.key })}>
              {p.label} <small>{p.list.length}</small>
            </button>
          ))}
        </div>
      )}
      <section class="mem-day" aria-label={d.day}>
        <div class="mem-day-stamp">
          <b>{d.day}</b>
          <span class="mem-count">장면 {list.length}</span>
          {part && <Tag>{part.label}</Tag>}
          {fixable && (
            <button class="btn small ghost" aria-expanded={fix !== null} onClick={openFix}>
              <Icon name="edit" />
              날짜 고치기
            </button>
          )}
        </div>
        {sameDay.length > 1 && (
          <div class="mem-chips" role="group" aria-label="이 날짜의 묶음">
            {sameDay.map((x) => (
              <button key={x.key} class="chip" aria-pressed={x === d} onClick={() => go(x.key)}>
                {x.list[0]!.id}
                {x.list.length > 1 ? `~${x.list.at(-1)!.id}` : ""} <small>{x.list.length}</small>
              </button>
            ))}
          </div>
        )}
        {fix !== null && (
          <div class="mem-note mem-day-fix">
            <span>
              장면 {(at1 - at0 + 1).toLocaleString()}개({firstScene.id}
              {lastScene.id !== firstScene.id ? `~${lastScene.id}` : ""}{sw(", 메시지 ")}{firstScene.start}~{lastScene.end})를 한 날짜로 맞춰요. 트래커나 본문에 적힌 날짜보다 여기서 정한 날짜가 먼저예요. 기억 모델은 부르지 않아요.
            </span>
            {d.list.length > 1 && (
              <div class="mem-grid">
                <Select
                  label="이 장면부터"
                  value={firstScene.id}
                  options={d.list.map((scene) => [scene.id, sceneWord(scene)] as [string, string])}
                  onChange={(from) => setFix({ ...fix, from, to: d.list.findIndex((scene) => scene.id === from) > at1 ? from : fix.to })}
                />
                <Select label="이 장면까지" value={lastScene.id} options={d.list.slice(at0).map((scene) => [scene.id, sceneWord(scene)] as [string, string])} onChange={(to) => setFix({ ...fix, to })} />
              </div>
            )}
            <label class="field">
              <span class="field-label">맞출 날짜</span>
              <input class="input" type="date" value={fix.date} onInput={(e) => setFix({ ...fix, date: (e.target as HTMLInputElement).value, near: false, guess: false })} />
              {fix.near && <span class="field-hint">날짜가 없는 묶음이라 가까운 묶음의 날짜를 넣어 뒀어요. 맞는 날짜로 바꿔 주세요.</span>}
              {fix.guess && <span class="field-hint">연도가 적혀 있지 않아 요일에 맞는 해를 넣어 뒀어요. 맞는 해로 바꿔 주세요.</span>}
            </label>
            {tidying && <span>{sw("지금 이 방의 기억을 정리하는 중이에요. 정리가 끝난 뒤에 할 수 있어요.")}</span>}
            <div class="btn-row">
              <button class="btn small primary" disabled={busy || tidying || !/^\d{4}-\d{2}-\d{2}$/.test(fix.date)} onClick={() => pin(fix.date)}>
                이 날짜로
              </button>
              {pinned > 0 && (
                <button class="btn small" disabled={busy || tidying} onClick={() => pin(null)}>
                  정해 둔 날짜 거두기
                </button>
              )}
              <button class="btn small ghost" onClick={() => setFix(null)}>
                닫기
              </button>
            </div>
          </div>
        )}
        <div class="mem-list">
          {list.map((scene) => {
            const c = chapterOf.get(scene.id) ?? null;
            const head = c && c !== lastChapter ? c : null;
            lastChapter = c ?? lastChapter;
            const time = String(scene.time ?? "").replace(dayOf.get(scene.id)?.raw ?? "", "").trim();
            const star = scene.events.some((e) => e.importance === "critical");
            const after = afterOf(scene, threads ?? [], store);
            const own = lines.filter((l) => l.scenes.includes(scene.id));
            return (
              <div key={scene.id} class="mem-tl">
                {head && (
                  <div class="mem-tl-chapter">
                    <Tag>{head.id}</Tag>
                    <span>{shown(head.title)}</span>
                  </div>
                )}
                <div class="mem-card mem-tl-scene">
                  <div class="mem-tl-head">
                    <SceneLink scene={scene} />
                    <span class="mem-meta">
                      {time && <span>{time}</span>}
                      {scene.place && <span>{shown(scene.place)}</span>}
                      {star && <Tag tone="ink">결정적</Tag>}
                    </span>
                  </div>
                  {(scene.elsewhere?.length ?? 0) > 0 && <span class="field-hint">따로 있던 사람: {scene.elsewhere!.map((name) => shown(name)).join(", ")}</span>}
                  <p class="mem-tl-sum">{shown(scene.summary)}</p>
                  {after.map((a) => (
                    <p key={a.t.id} class="mem-tl-after">
                      <Tag tone={a.now ? "ok" : undefined}>{a.now ? "지금" : "그 뒤"}</Tag>
                      <span class="mem-tl-text">
                        <b>{shown(a.t.title)}</b> {shown(a.text)}
                      </span>
                      {a.end && a.end.id !== scene.id && <SceneLink scene={a.end} />}
                    </p>
                  ))}
                  {own.length > 0 && (
                    <span class="mem-tags">
                      {own.map((l) => (
                        <LineChip key={l.name} line={l} />
                      ))}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <div class="btn-row mem-tl-steps">
        {i > 0 && (
          <button class="btn small" onClick={() => go(days[i - 1]!.key)}>
            <Icon name="back" />
            {days[i - 1]!.day}
          </button>
        )}
        {i < days.length - 1 && (
          <button class="btn small" onClick={() => go(days[i + 1]!.key)}>
            {days[i + 1]!.day}
            <Icon name="next" />
          </button>
        )}
      </div>
    </>
  );
}

function LineChip({ line }: { line: StoryLine }) {
  const { jump } = useMem();
  const shown = useShown();
  return (
    <button class="chip mem-line-chip" onClick={() => jump({ tab: "lines", line: line.name })}>
      <small>줄기</small> {shown(line.name)}
    </button>
  );
}

function Calendar({ days, shownDay, month, onDay, onMonth }: { days: Day[]; shownDay: Day; month: string | null; onDay: (run: string) => void; onMonth: (month: string) => void }) {
  const dated = days.flatMap((d) => (d.ymd ? [{ d, ymd: d.ymd }] : []));
  const undated = days.filter((d) => !d.ymd);
  const extra =
    undated.length > 0 ? (
      <div class="mem-chips">
        {undated.map((d) => (
          <button key={d.key} class="chip" aria-pressed={d === shownDay} onClick={() => onDay(d.key)}>
            {d.day} <small>{d.list.length}</small>
          </button>
        ))}
      </div>
    ) : null;
  if (!dated.length) return extra;
  const months = [...new Set(dated.map((x) => `${x.ymd.y}-${x.ymd.m}`))];
  const shownYmd = shownDay.ymd;
  const current = month && months.includes(month) ? month : shownYmd ? `${shownYmd.y}-${shownYmd.m}` : months.at(-1)!;
  const [y, m] = current.split("-").map(Number) as [number, number];
  const mi = months.indexOf(current);
  const here = dated.filter((x) => x.ymd.y === y && x.ymd.m === m);
  const byDate = new Map(here.map((x) => [x.ymd.d, x.d]));
  const yearless = here.every((x) => x.d.yearless);
  const at = (month: number, day: number) => {
    const date = new Date(2000, 0, 1);
    date.setFullYear(y, month, day);
    return date;
  };
  const first = at(m - 1, 1).getDay();
  const count = at(m, 0).getDate();
  return (
    <div class="mem-cal">
      <div class="mem-cal-head">
        <button class="btn icon small" aria-label="앞 달" disabled={mi <= 0} onClick={() => months[mi - 1] && onMonth(months[mi - 1]!)}>
          <Icon name="back" />
        </button>
        {yearless ? (
          <b>
            {m}월 <small class="mem-cal-yearless">연도 없음</small>
          </b>
        ) : (
          <b>
            {y}년 {m}월
          </b>
        )}
        <button class="btn icon small" aria-label="다음 달" disabled={mi >= months.length - 1} onClick={() => months[mi + 1] && onMonth(months[mi + 1]!)}>
          <Icon name="next" />
        </button>
      </div>
      <div class="mem-cal-grid">
        {WEEK.map((w) => (
          <span key={w} class="mem-cal-week">
            {w}
          </span>
        ))}
        {Array.from({ length: first }, (_, k) => (
          <span key={`b${k}`} />
        ))}
        {Array.from({ length: count }, (_, k) => {
          const n = k + 1;
          const d = byDate.get(n);
          return d ? (
            <button key={n} class="mem-cal-day" aria-pressed={d === shownDay} aria-label={`${d.day}, 장면 ${d.list.length}개`} onClick={() => onDay(d.key)}>
              {n}
              <small>{d.list.length}</small>
            </button>
          ) : (
            <span key={n} class="mem-cal-off">
              {n}
            </span>
          );
        })}
      </div>
      {extra}
    </div>
  );
}

export function LinesTab({ focus }: { focus: string | null }) {
  const { store, info, act, chatId } = useMem();
  const shown = useShown();
  const [edit, setEdit] = useState<string | null>(null);
  const lines = useMemo(() => storyLines(store), [store]);
  useEffect(() => {
    if (!focus) return;
    const key = lineKey(focus);
    requestAnimationFrame(() => document.querySelector(`[data-line="${CSS.escape(key)}"]`)?.scrollIntoView({ block: "center" }));
  }, [focus, lines.length]);

  if (!store) return <div class="loading">펼치는 중…</div>;
  const scenes = store.scenes.filter((s) => !s.ooc);
  const bare = scenes.filter((s) => !(s.lines ?? []).length && !(store.lineFillTried ?? []).includes(s.id)).length;
  const filled = store.scenes.some((s) => s.linesFilled);
  const running = info?.sceneJob?.state === "running";
  const editing = edit ? (lines.find((l) => lineKey(l.name) === edit) ?? null) : null;

  const fill = (redo: boolean) =>
    void act(
      async () => {
        const r = await mm.post<{ started?: boolean }>(room(chatId, "/lines/fill"), redo ? { redo: true } : {});
        if (!redo && !r.started) throw new Error("채울 장면이 없어요.");
      },
      redo ? "채운 줄기를 지우고 다시 만드는 중이에요. 조금 뒤에 보여요." : "줄기를 채우는 중이에요. 조금 뒤에 보여요.",
      ["info", "store"],
    );

  return (
    <>
      <p class="field-hint mem-lead">
        {sw("떨어진 장면이라도 같은 일을 따라가면 한 줄기로 묶고, 줄기마다 지금 어디까지 왔는지 한 줄을 둬요. 장면을 정리할 때 같이 적어서 모델 호출이 따로 늘지 않아요. 답장에는 요즘 줄기와 떠오른 장면의 줄기가 들어가요. ⋮ 를 누르면 고치거나 지워요.")}
      </p>
      {bare >= 3 ? (
        <div class="mem-note">
          <span>
            줄기가 없는 장면이 {bare}개 있어요(줄기 기능이 생기기 전에 정리한 장면). 장면 요약만 읽어서 채워요. 원문은 읽지 않고, 모델 호출은 {Math.ceil(bare / 30)}번쯤이에요. 다음 장면 정리 때도 저절로 채워요.
          </span>
          <button class="btn small primary" disabled={running} onClick={() => fill(false)}>
            지금 채우기
          </button>
        </div>
      ) : filled ? (
        <div class="mem-note">
          <span>앞 장면의 줄기는 장면 요약만 읽어 채운 것이에요. 이상하면 다시 만들 수 있어요(손으로 고친 줄기는 그대로 둬요).</span>
          <button
            class="btn small"
            disabled={running}
            onClick={async () => {
              if (await confirm("채운 줄기를 다시 만들까요?", { body: "장면 요약만 읽어 채운 줄기를 지우고 새로 채워요. 장면을 정리할 때 적힌 줄기와 손으로 고친 줄기는 그대로예요. 정리 모델을 써요.", ok: "다시 만들기" })) fill(true);
            }}
          >
            채운 줄기 다시 만들기
          </button>
        </div>
      ) : null}
      {lines.length ? (
        <div class="mem-list">
          {lines.map((l) => (
            <div key={lineKey(l.name)} class="mem-card mem-line" data-line={lineKey(l.name)}>
              <div class="mem-card-main mem-line-main">
                <b class="mem-title">{shown(l.name)}</b>
                <span class="mem-meta">
                  <span>장면 {l.scenes.length}개</span>
                </span>
                <LineScenes ids={l.scenes} />
                {l.now ? (
                  <p class="mem-tl-after">
                    <Tag tone="ok">지금</Tag>
                    <span class="mem-tl-text">{shown(l.now)}</span>
                    {l.nowScene && <small class="field-hint">{l.nowScene} 기준</small>}
                  </p>
                ) : (
                  <span class="field-hint">지금 상태가 아직 없어요.</span>
                )}
              </div>
              <MoreButton label={`${l.name} 줄기 고치기`} onClick={() => setEdit(lineKey(l.name))} />
            </div>
          ))}
        </div>
      ) : (
        <EmptyNote title="아직 줄기가 없어요.">새로 정리되는 장면에 줄기가 붙어요. 이미 정리된 장면은 위의 '지금 채우기'가 뜨면 채울 수 있어요.</EmptyNote>
      )}
      {editing && <LineSheet key={lineKey(editing.name)} line={editing} onClose={() => setEdit(null)} />}
    </>
  );
}

const LINE_SCENES = 6;
function LineScenes({ ids }: { ids: string[] }) {
  const [all, setAll] = useState(false);
  if (ids.length <= LINE_SCENES || all) return <SceneLinks ids={ids} />;
  return (
    <>
      <button class="btn small mem-line-more" onClick={() => setAll(true)}>
        앞의 장면 {ids.length - LINE_SCENES}개 더 보기
      </button>
      <SceneLinks ids={ids.slice(-LINE_SCENES)} />
    </>
  );
}

function LineSheet({ line, onClose }: { line: StoryLine; onClose: () => void }) {
  const { act, chatId, ko, info } = useMem();
  const [name, setName] = useState(line.name);
  const [now, setNow] = useState(line.now ?? "");
  const [fixes, setFixes] = useState<KoFixes>({});
  const running = info?.sceneJob?.state === "running";
  const dirty = name !== line.name || now !== (line.now ?? "") || Object.keys(fixes).length > 0;
  const save = async () => {
    const ok = await act(async () => mm.post(room(chatId, "/lines/edit"), { ...(await applyKoFixes(chatId, ko, fixes, { name, now })), from: line.name }), "줄기를 저장했어요.", ["store"]);
    if (ok) onClose();
  };
  const remove = async () => {
    if (!(await confirm(`'${line.name}' 줄기를 지울까요?`, { body: `이 줄기가 붙은 장면 ${line.scenes.length}개에서 줄기 표시만 지워요. 장면은 그대로예요.`, ok: "지우기", danger: true }))) return;
    const ok = await act(() => mm.post(lite(chatId, "/lines/delete"), { name: line.name }), "줄기를 지웠어요.", ["store"]);
    if (ok) onClose();
  };
  return (
    <Sheet
      title="줄기 고치기"
      onClose={onClose}
      dirty={dirty}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" disabled={running} onClick={() => void remove()}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn primary" disabled={!name.trim() || running} onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      {running && <p class="mem-note">지금 장면을 정리하는 중이에요. 끝난 뒤에 고칠 수 있어요.</p>}
      <TextField label="줄기 이름" value={name} onValue={setName} maxLength={30} hint={`이 줄기가 붙은 장면 ${line.scenes.length}개가 모두 바뀌어요.`} />
      <KoFix src={line.name} fixes={fixes} onFixes={setFixes} />
      <TextField label="지금 어디까지 왔는지" value={now} onValue={setNow} long rows={3} maxLength={300} />
      <KoFix src={line.now} fixes={fixes} onFixes={setFixes} />
      <span class="field-label">이 줄기의 장면</span>
      <LineScenes ids={line.scenes} />
    </Sheet>
  );
}
