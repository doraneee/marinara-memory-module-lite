// 이야기 › 장면·챕터: arcs, chapters and scene cards; editing a scene (events, lines, recollections, later reveals).
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { toast } from "../../lib/store.ts";
import {
  lite,
  enc,
  FACT_TOPICS,
  IMPORTANCE,
  isGroup,
  KIND,
  lines,
  listText,
  mm,
  NONE_LABEL,
  quoteLine,
  REMEMBERS,
  room,
  threadsIn,
  type MmArc,
  type MmChapter,
  type MmEvent,
  type MmQuote,
  type MmRecollection,
  type MmScene,
} from "./mm.ts";
import { EmptyNote, Ko, MarkButtons, MoreButton, Select, Tag, TextField, useMem, useShown } from "./parts.tsx";
import { rangeWords, sw } from "./words.ts";

const PAGE = 40;

export function ScenesTab({ focus }: { focus: { scene?: string; chapter?: string; arc?: string } | null }) {
  const { store, info, threads, act, chatId } = useMem();
  const shown = useShown();
  const [group, setGroup] = useState<string | null>(null);
  const [count, setCount] = useState(PAGE);
  const [open, setOpen] = useState<string | null>(null);
  const [edit, setEdit] = useState<{ kind: "scene" | "chapter" | "arc"; id: string } | null>(null);
  const [toc, setToc] = useState(false);
  const chapters = store?.chapters ?? [];
  const arcs = store?.arcs ?? [];
  const chapterOf = (id: string) => chapters.find((c) => c.scenes.includes(id)) ?? null;

  useEffect(() => {
    if (!focus || !store) return;
    if (focus.scene) {
      setGroup(chapterOf(focus.scene)?.id ?? "");
      setEdit({ kind: "scene", id: focus.scene });
    } else if (focus.chapter) {
      setGroup(focus.chapter);
      setEdit({ kind: "chapter", id: focus.chapter });
    } else if (focus.arc) setEdit({ kind: "arc", id: focus.arc });
  }, [focus, store === null]);

  if (!store) return <div class="loading">펼치는 중…</div>;
  if (!store.scenes.length)
    return <EmptyNote title="아직 장면이 없어요.">{sw("AI 에게 보내는 기록 밖으로 밀려난 메시지가 생기면 장면으로 정리해요. '이어서 정리'로 바로 정리할 수도 있어요.")}</EmptyNote>;

  const current = group ?? (chapters.length ? "" : "");
  const chapter = chapters.find((c) => c.id === current) ?? null;
  const inGroup = chapter ? store.scenes.filter((s) => chapter.scenes.includes(s.id)) : store.scenes.filter((s) => !chapterOf(s.id));
  const listed = [...inGroup].reverse();
  const firstInside = info?.scenes?.firstInside ?? null;
  const number = new Map(store.scenes.map((s, i) => [s.id, i + 1]));
  const scene = edit?.kind === "scene" ? store.scenes.find((s) => s.id === edit.id) : null;
  const editChapter = edit?.kind === "chapter" ? chapters.find((c) => c.id === edit.id) : null;
  const editArc = edit?.kind === "arc" ? arcs.find((a) => a.id === edit.id) : null;
  const running = info?.sceneJob?.state === "running";

  const at = chapter ? chapters.indexOf(chapter) : chapters.length;
  const older = at > 0 ? (chapters[at - 1] ?? null) : null;
  const recentCount = store.scenes.filter((s) => !chapterOf(s.id)).length;
  const newer = chapter ? (chapters[at + 1]?.id ?? (recentCount > 0 ? "" : null)) : null;
  const arcOf = (id: string) => arcs.find((a) => a.chapters.includes(id)) ?? null;
  const chapterArc = chapter ? arcOf(chapter.id) : null;

  const rebuildChapters = async () => {
    if (!(await confirm(sw("챕터만 다시 묶을까요?"), { body: sw("장면 · 사실 · 장부는 그대로 두고 챕터와 큰 흐름만 새로 묶어요. 챕터 · 큰 흐름을 직접 고친 것은 사라지고, 정리 모델을 써요."), ok: "다시 묶기" }))) return;
    setGroup("");
    await act(() => mm.post(room(chatId, "/chapters/rebuild")), sw("챕터를 다시 묶기 시작했어요."));
  };

  return (
    <>
      <p class="field-hint mem-lead">⋮ 를 누르면 장면을 고치거나 지워요. '원문으로 보는 중' 장면은 AI 가 아직 원문으로 읽고 있어서 기억 칸에는 들어가지 않아요.{chapters.length ? sw(" 오래된 장면은 챕터로 묶여 챕터 요약으로 들어가요.") : ""}</p>
      {/* 챕터 고르기: 큰 흐름 · 챕터 칩을 다 늘어놓으면 긴 방에서 화면이 칩으로 가득해서, 한 줄에 지금 챕터만 두고 앞뒤로 넘긴다.
          가운데(지금 챕터)나 '목차'를 누르면 큰 흐름마다 묶은 목차 창이 열린다 (큰 흐름 고치기 · 챕터만 다시 묶기도 그 창에) */}
      {chapters.length > 0 && (
        <div class="mem-chbar" role="group" aria-label={sw("챕터 고르기")}>
          <div class="mem-chbar-row">
            <button class="mem-chbar-step" aria-label={sw("앞 챕터")} disabled={!older} onClick={() => older && setGroup(older.id)}>
              <Icon name="back" />
            </button>
            <button class="mem-chbar-now" aria-label={sw("챕터 목차 열기")} onClick={() => setToc(true)}>
              {chapter ? (
                <>
                  <span class="mem-chbar-title">
                    <b>{chapter.id}</b> {shown(chapter.title)}
                  </span>
                  <span class="mem-chbar-meta">
                    {chapterArc ? `${chapterArc.id} ${shown(chapterArc.title)}` : sw("큰 흐름 전")} · {at + 1}/{chapters.length}
                  </span>
                </>
              ) : (
                <>
                  <span class="mem-chbar-title">
                    <b>{sw("최근 장면")}</b>
                  </span>
                  <span class="mem-chbar-meta">{sw(`챕터로 묶기 전 · 장면 ${recentCount}개`)}</span>
                </>
              )}
            </button>
            <button class="mem-chbar-step" aria-label={sw("다음 챕터")} disabled={newer === null} onClick={() => newer !== null && setGroup(newer)}>
              <Icon name="next" />
            </button>
          </div>
          <div class="btn-row">
            <button class="btn small" onClick={() => setToc(true)}>
              <Icon name="toc" />
              {sw("목차")}
            </button>
            <button class="btn small" disabled={!chapter} onClick={() => setGroup("")}>
              {sw("최근 장면으로")}
            </button>
          </div>
        </div>
      )}
      {chapter && (
        <div class="mem-card mem-chapter">
          <span class="mem-date scene" aria-hidden="true">
            <b>{chapter.id}</b>
            <span>{sw("챕터")}</span>
          </span>
          <button class="mem-card-main" aria-expanded={open === chapter.id} onClick={() => setOpen(open === chapter.id ? null : chapter.id)}>
            <b class="mem-title">{shown(chapter.title)}</b>
            <span class="mem-meta">
              <span>
                {chapter.scenes[0]}~{chapter.scenes.at(-1)}
              </span>
              {chapter.time && <span>{chapter.time}</span>}
              {chapter.edited && <span>고침</span>}
              {chapter.stale && <span>다시 요약 대기</span>}
            </span>
            <span class={`mem-sum${open === chapter.id ? " open" : ""}`}>{shown(chapter.summary)}</span>
          </button>
          <MoreButton label={sw`${chapter.id} 챕터 고치기`} onClick={() => setEdit({ kind: "chapter", id: chapter.id })} />
        </div>
      )}
      <div class="mem-rows">
        {listed.length === 0 && <p class="field-hint">이 묶음에는 장면이 없어요.</p>}
        {listed.slice(0, count).map((s) => {
          const outside = firstInside == null || s.start < firstInside;
          const linked = threads ? threadsIn(s, threads).length : 0;
          const facts = store.facts.filter((f) => f.sceneId === s.id).length;
          const isOpen = open === s.id;
          return (
            <div key={s.id} class={`mem-card${outside ? "" : " is-live"}`}>
              <span class="mem-date scene" aria-hidden="true">
                <b>{number.get(s.id)}</b>
                <span>{s.id}</span>
              </span>
              <button class="mem-card-main" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : s.id)}>
                <b class="mem-title">{shown(s.title) || "이름 없는 장면"}</b>
                <span class="mem-meta">
                  <span>
                    {rangeWords(s.start, s.end)}
                  </span>
                  {s.time && <span>{s.time}</span>}
                  {s.place && <span>{s.place}</span>}
                  {s.weather && <span>{s.weather}</span>}
                  {s.edited && <span>고침</span>}
                </span>
                <span class={`mem-sum${isOpen ? " open" : ""}`}>{shown(s.summary)}</span>
                <span class="mem-tags">
                  {!outside && <Tag tone="ink">원문으로 보는 중</Tag>}
                  {s.events.length > 0 && <Tag>사건 {s.events.length}</Tag>}
                  {s.recollections.length > 0 && <Tag>회상 {s.recollections.length}</Tag>}
                  {linked > 0 && <Tag>이어진 일 {linked}</Tag>}
                  {facts > 0 && <Tag>알게 된 것 {facts}</Tag>}
                  {info?.recallPrefs?.pinned.includes(s.id) && <Tag tone="ok">중요</Tag>}
                  {info?.recallPrefs?.excluded.includes(s.id) && <Tag tone="warn">뺌</Tag>}
                </span>
              </button>
              <MoreButton label={`${s.id} 장면 고치기`} onClick={() => setEdit({ kind: "scene", id: s.id })} />
            </div>
          );
        })}
        {listed.length > count && (
          <button class="btn small" onClick={() => setCount((n) => n + PAGE)}>
            장면 {listed.length - count}개 더 보기
          </button>
        )}
      </div>
      {toc && (
        <ChapterToc
          chapters={chapters}
          arcs={arcs}
          current={current}
          recentCount={recentCount}
          recentFirst={store.scenes.find((s) => !chapterOf(s.id))?.id ?? null}
          running={running}
          onPick={(id) => {
            setGroup(id);
            setToc(false);
          }}
          onArc={(id) => {
            setToc(false);
            setEdit({ kind: "arc", id });
          }}
          onRebuild={() => {
            setToc(false);
            void rebuildChapters();
          }}
          onClose={() => setToc(false)}
        />
      )}
      {scene && <SceneSheet key={scene.id} scene={scene} onClose={() => setEdit(null)} />}
      {editChapter && <ChapterSheet key={editChapter.id} chapter={editChapter} onClose={() => setEdit(null)} />}
      {editArc && <ArcSheet key={editArc.id} arc={editArc} onClose={() => setEdit(null)} />}
    </>
  );
}

function ChapterToc(props: {
  chapters: MmChapter[];
  arcs: MmArc[];
  current: string;
  recentCount: number;
  recentFirst: string | null;
  running: boolean;
  onPick: (id: string) => void;
  onArc: (id: string) => void;
  onRebuild: () => void;
  onClose: () => void;
}) {
  const shown = useShown();
  const [q, setQ] = useState("");
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: "center" });
  }, []);
  const key = (text: string) => text.replace(/\s+/g, "").toLowerCase();
  const want = key(q);
  const hit = (c: MmChapter) => !want || key(`${c.id} ${shown(c.title)} ${c.title}`).includes(want);
  const inArc = new Set(props.arcs.flatMap((a) => a.chapters));
  const groups = [
    ...props.arcs.map((a) => ({ id: a.id, arc: a as MmArc | null, label: `${a.id} ${shown(a.title)}`, items: props.chapters.filter((c) => a.chapters.includes(c.id)) })),
    { id: "-", arc: null as MmArc | null, label: props.arcs.length ? sw("아직 큰 흐름에 안 묶인 챕터") : sw("챕터"), items: props.chapters.filter((c) => !inArc.has(c.id)) },
  ]
    .map((g) => ({ ...g, items: g.items.filter(hit) }))
    .filter((g) => g.items.length > 0);
  return (
    <Sheet
      title={sw("챕터 목차")}
      onClose={props.onClose}
      actions={
        <button class="btn small" disabled={props.current === ""} onClick={() => props.onPick("")}>
          {sw("최근 장면으로")}
        </button>
      }
      footer={
        <button class="btn small" disabled={props.running} onClick={props.onRebuild}>
          <Icon name="repeat" />
          {sw("챕터만 다시 묶기")}
        </button>
      }
    >
      {props.arcs.length > 0 && <p class="field-hint">{sw("큰 흐름은 오래된 챕터 여러 개를 한 번 더 묶은 거예요. 기억 칸의 '지난 이야기 흐름' 맨 앞에 늘 들어가요. 묶음 이름 옆 ⋮ 로 고쳐요.")}</p>}
      <label class="field">
        <span class="field-label">{sw("챕터 찾기")}</span>
        <input class="input" value={q} placeholder="번호나 제목" onInput={(e) => setQ((e.target as HTMLInputElement).value)} />
      </label>
      <div class="mem-toc" ref={list}>
        {groups.map((g) => (
          <section key={g.id} class="mem-toc-group" aria-label={g.label}>
            <div class="mem-toc-head">
              <span class="field-label">{g.label}</span>
              {g.arc && <MoreButton label={sw`${g.arc.id} 큰 흐름 고치기`} onClick={() => props.onArc(g.arc!.id)} />}
            </div>
            {g.items.map((c) => (
              <button key={c.id} class="mem-toc-row" aria-current={c.id === props.current ? "true" : undefined} onClick={() => props.onPick(c.id)}>
                <b class="mem-toc-id">{c.id}</b>
                <span class="mem-toc-title">{shown(c.title)}</span>
                <span class="mem-count" aria-label={`장면 ${c.scenes.length}개`}>
                  {c.scenes.length}
                </span>
              </button>
            ))}
          </section>
        ))}
        {!want && (
          <button class="mem-toc-row" aria-current={props.current === "" ? "true" : undefined} onClick={() => props.onPick("")}>
            <b class="mem-toc-id">{props.recentFirst ? `${props.recentFirst}~` : "—"}</b>
            <span class="mem-toc-title">{sw("최근 장면 (챕터로 묶기 전)")}</span>
            <span class="mem-count" aria-label={`장면 ${props.recentCount}개`}>
              {props.recentCount}
            </span>
          </button>
        )}
        {want && !groups.length && <p class="field-hint">{sw("찾는 챕터가 없어요.")}</p>}
      </div>
    </Sheet>
  );
}

export function SceneOverlay({ id, onClose }: { id: string; onClose: () => void }) {
  const { store } = useMem();
  const scene = store?.scenes.find((s) => s.id === id) ?? null;
  useEffect(() => {
    if (!store || scene) return;
    toast("그 장면을 찾지 못했어요. 지워졌거나 다시 정리됐을 수 있어요.", "error");
    onClose();
  }, [store, scene]);
  return scene ? <SceneSheet key={scene.id} scene={scene} onClose={onClose} /> : null;
}

type QuoteDraft = MmQuote & { drop?: boolean; byText: string; toText: string };
type EventDraft = Omit<MmEvent, "quotes"> & { drop?: boolean; isNew?: boolean; quotes: QuoteDraft[] };
type RecDraft = MmRecollection & { drop?: boolean; isNew?: boolean };

function draftOf(scene: MmScene) {
  return {
    title: scene.title ?? "",
    time: scene.time ?? "",
    place: scene.place ?? "",
    weather: scene.weather ?? "",
    summary: scene.summary ?? "",
    present: listText(scene.present),
    events: scene.events.map((e): EventDraft => ({ ...e, quotes: e.quotes.map((q) => ({ ...q, byText: q.by ?? "", toText: q.to ?? "" })) })),
    recs: scene.recollections.map((r): RecDraft => ({ ...r })),
    looseDrop: new Set<string>(),
    later: (scene.later ?? []).map((x, i) => ({ i, what: x.what, when: x.when ?? "", by: x.by ?? null, drop: false })),
  };
}

function SceneSheet({ scene, onClose }: { scene: MmScene; onClose: () => void }) {
  const { act, chatId, info, store, threads, jump } = useMem();
  const shown = useShown();
  const [d, setD] = useState(() => draftOf(scene));
  const [addingFact, setAddingFact] = useState(false);
  const set = (patch: Partial<typeof d>) => setD((prev) => ({ ...prev, ...patch }));
  const setEvent = (i: number, patch: Partial<EventDraft>) => set({ events: d.events.map((e, j) => (j === i ? { ...e, ...patch } : e)) });
  const setQuote = (i: number, qi: number, patch: Partial<QuoteDraft>) => setEvent(i, { quotes: d.events[i]!.quotes.map((q, j) => (j === qi ? { ...q, ...patch } : q)) });
  const setRec = (i: number, patch: Partial<RecDraft>) => set({ recs: d.recs.map((r, j) => (j === i ? { ...r, ...patch } : r)) });
  const personas = info?.personas ?? [];
  const group = isGroup(info, store);
  const linked = threads ? threadsIn(scene, threads) : [];
  const facts = store?.facts.filter((f) => f.sceneId === scene.id) ?? [];
  const laterChanged = d.later.some((x) => x.drop || x.what !== scene.later?.[x.i]?.what || (x.when || null) !== (scene.later?.[x.i]?.when ?? null));

  const save = async () => {
    const body = {
      title: d.title,
      time: d.time,
      place: d.place,
      weather: d.weather,
      summary: d.summary,
      ...(group ? { present: d.present } : {}),
      events: d.events
        .filter((e) => !e.drop)
        .map(({ drop: _d, isNew: _n, ...e }) => ({
          ...e,
          quotes: e.quotes
            .filter((q) => !q.drop)
            .map(({ drop: _q, byText, toText, ...q }) => {
              const by = byText.trim() || null;
              const to = toText.trim() || null;
              if (to !== (q.to ?? null)) {
                const { toGuess: _g, ...sure } = q;
                return { ...sure, by, to };
              }
              return { ...q, by, to };
            }),
        })),
      recollections: d.recs.filter((r) => !r.drop).map(({ drop: _d, isNew: _n, ...r }) => r),
    };
    const extra = d.looseDrop.size || laterChanged ? { looseDrop: [...d.looseDrop], ...(laterChanged ? { later: d.later.filter((x) => !x.drop).map((x) => ({ i: x.i, what: x.what, when: x.when })) } : {}) } : null;
    const ok = await act(async () => {
      await mm.patch(room(chatId, `/scenes/${enc(scene.id)}`), body);
      if (extra) await mm.post(lite(chatId, `/scenes/${enc(scene.id)}/extra`), extra);
    }, "장면을 저장했어요.", ["store", "info", "threads"]);
    if (ok) onClose();
  };
  const remove = async () => {
    const ok = await confirm(`${scene.id} 장면을 지울까요?`, {
      body: sw("이 장면의 메시지는 앞 장면(첫 장면이면 뒤 장면)이 넘겨받고, 이 장면의 사건 · 대사 · 회상과 여기서 알게 된 사실은 사라져요. 되돌릴 수 없어요."),
      ok: "지우기",
      danger: true,
    });
    if (ok && (await act(() => mm.del(lite(chatId, `/scenes/${enc(scene.id)}`)), `${scene.id} 장면을 지웠어요.`, ["store", "info", "threads"]))) onClose();
  };

  return (
    <Sheet
      title={
        <>
          {scene.id}
          <span class="mem-sub">
            {rangeWords(scene.start, scene.end)}
          </span>
        </>
      }
      onClose={onClose}
      full
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void remove()}>
            <Icon name="trash" />
            장면 지우기
          </button>
          <button class="btn primary" onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      <div class="mem-sheet-tools">
        {scene.edited && <Tag tone="ok">직접 고침</Tag>}
        <MarkButtons id={scene.id} />
      </div>
      <ScenePick scene={scene} />
      <TextField label="제목" value={d.title} onValue={(title) => set({ title })} />
      <Ko text={scene.title} />
      <div class="mem-grid">
        <TextField label="작중 시간" value={d.time} onValue={(time) => set({ time })} />
        <TextField label="장소" value={d.place} onValue={(place) => set({ place })} />
        <TextField label="날씨" value={d.weather} onValue={(weather) => set({ weather })} placeholder="예: 비, 첫눈 (모르면 비워요)" />
      </div>
      <TextField label="요약" value={d.summary} onValue={(summary) => set({ summary })} long rows={4} />
      <Ko text={scene.summary} />
      {group && (
        <TextField
          label="그 자리에 있던 사람"
          value={d.present}
          onValue={(present) => set({ present })}
          placeholder="쉼표로 나눠요"
          hint={
            <>
              없던 사람은 이 장면 일을 모르는 것으로 기억해요.
              {(scene.heardLater ?? []).length > 0 && ` 나중에 들은 사람: ${scene.heardLater!.map((h) => (h.from ? `${h.who}(${h.from}에게)` : h.who)).join(", ")}.`}
            </>
          }
        />
      )}
      {(scene.extras ?? []).length > 0 && <p class="field-hint">주변 인물: {scene.extras!.join(", ")}</p>}

      {d.later.length > 0 && (
        <div class="mem-block">
          <h3 class="section-label">나중에 밝혀진 것</h3>
          {d.later.map((x, i) => (
            <div key={x.i} class={`mem-sub-card${x.drop ? " is-dropped" : ""}`}>
              <TextField label="밝혀진 것" value={x.what} onValue={(what) => set({ later: d.later.map((y, j) => (j === i ? { ...y, what } : y)) })} long rows={2} />
              <TextField label="언제" value={x.when} onValue={(when) => set({ later: d.later.map((y, j) => (j === i ? { ...y, when } : y)) })} />
              {x.by && <p class="field-hint">밝힌 사람: {x.by}</p>}
              <button class="btn small ghost" onClick={() => set({ later: d.later.map((y, j) => (j === i ? { ...y, drop: !y.drop } : y)) })}>
                {x.drop ? "되살리기" : "빼기"}
              </button>
            </div>
          ))}
        </div>
      )}

      {(linked.length > 0 || facts.length > 0) && (
        <div class="mem-block">
          <h3 class="section-label">이 장면과 이어진 기록</h3>
          <div class="mem-links">
            {linked.map(({ t, how }) => (
              <button key={t.id} class="mem-link" onClick={() => jump({ tab: t.kind === "promise" ? "promises" : "ledger", thread: t.id })}>
                <span class="mem-link-id">{t.plan ? "작가 계획" : KIND[t.kind]}</span>
                <span class="mem-link-title">{shown(t.title)}</span>
                <small>
                  이 장면에서 {how}
                  {t.status !== "open" && how !== "끝남" ? ", 지금은 닫힘" : ""}
                </small>
              </button>
            ))}
            {facts.map((f) => (
              <button key={f.id} class="mem-link" onClick={() => jump({ tab: "facts", fact: f.id })}>
                <span class="mem-link-id">사실</span>
                <span class="mem-link-title">
                  {f.about ? `${f.about}: ` : ""}
                  {shown(f.text)}
                </span>
                <small>{f.id}</small>
              </button>
            ))}
          </div>
        </div>
      )}
      <div class="btn-row">
        <button class="btn small" onClick={() => setAddingFact(true)}>
          <Icon name="plus" />이 장면에 사실 더하기
        </button>
      </div>

      <div class="mem-block">
        <h3 class="section-label">사건</h3>
        {d.events.length === 0 && <p class="field-hint">사건이 없어요.</p>}
        {d.events.map((e, i) => (
          <div key={i} class={`mem-sub-card${e.drop ? " is-dropped" : ""}`}>
            <TextField label="사건 (누가 누구에게 무엇을 어떻게)" value={e.text} onValue={(text) => setEvent(i, { text })} long rows={2} />
            {!e.isNew && <Ko text={scene.events[i]?.text} />}
            <div class="mem-grid">
              <TextField label="작중 시각" value={e.time ?? ""} onValue={(time) => setEvent(i, { time })} placeholder="예: 02:22" />
              <Select label="중요도" value={e.importance ?? "major"} options={Object.entries(IMPORTANCE) as Array<[NonNullable<MmEvent["importance"]>, string]>} onChange={(importance) => setEvent(i, { importance })} />
            </div>
            <TextField label="계기 (원문에 있을 때만)" value={e.why ?? ""} onValue={(why) => setEvent(i, { why })} />
            {[...e.quotes.entries()]
              .sort(([, a], [, b]) => (a.number ?? 0) - (b.number ?? 0) || (a.sentence ?? 0) - (b.sentence ?? 0))
              .map(([qi, q]) => {
                const line = quoteLine(q);
                return (
                  <div key={qi} class={`mem-quote${q.drop ? " is-dropped" : ""}`}>
                    <small>
                      {line.who} #{q.number}.{q.sentence}
                    </small>
                    <blockquote>{line.text}</blockquote>
                    {!q.translation && <Ko text={q.text} />}
                    <div class="mem-grid">
                      <TextField label="말한 사람" value={q.byText} onValue={(byText) => setQuote(i, qi, { byText })} placeholder="모르면 비워요" />
                      <TextField label={q.toGuess ? "들은 사람 (추정, 고치면 확정)" : "들은 사람"} value={q.toText} onValue={(toText) => setQuote(i, qi, { toText })} placeholder="모르면 비워요" />
                    </div>
                    <button class="btn small ghost" onClick={() => setQuote(i, qi, { drop: !q.drop })}>
                      {q.drop ? "대사 되살리기" : "대사 빼기"}
                    </button>
                  </div>
                );
              })}
            <button class="btn small ghost" onClick={() => setEvent(i, { drop: !e.drop })}>
              {e.drop ? "되살리기" : e.isNew ? "이 사건 지우기" : "이 사건 빼기"}
            </button>
          </div>
        ))}
        <button class="btn small" onClick={() => set({ events: [...d.events, { text: "", time: "", why: "", importance: "major", quotes: [], isNew: true }] })}>
          <Icon name="plus" />
          사건 더하기
        </button>
      </div>

      {(scene.loose ?? []).length > 0 && (
        <div class="mem-block">
          <h3 class="section-label">연결 미확정 대사</h3>
          <p class="field-hint">이 장면의 대사지만 어느 사건에 붙을지 확실하지 않아 따로 두었어요. 사건을 고쳐 저장하면 다시 맞춰 봐요.</p>
          {[...(scene.loose ?? [])]
            .sort((a, b) => (a.number ?? 0) - (b.number ?? 0) || (a.sentence ?? 0) - (b.sentence ?? 0))
            .map((q) => {
              const key = `${q.number}.${q.sentence}`;
              const dropped = d.looseDrop.has(key);
              const line = quoteLine(q);
              return (
                <div key={key} class={`mem-quote${dropped ? " is-dropped" : ""}`}>
                  <small>
                    {line.who} #{key}
                  </small>
                  <blockquote>{line.text}</blockquote>
                  {!q.translation && <Ko text={q.text} />}
                  <button
                    class="btn small ghost"
                    onClick={() => {
                      const next = new Set(d.looseDrop);
                      if (dropped) next.delete(key);
                      else next.add(key);
                      set({ looseDrop: next });
                    }}
                  >
                    {dropped ? "대사 되살리기" : "대사 빼기"}
                  </button>
                </div>
              );
            })}
        </div>
      )}

      <div class="mem-block">
        <h3 class="section-label">회상</h3>
        {d.recs.length === 0 && <p class="field-hint">회상이 없어요.</p>}
        {d.recs.map((r, i) => {
          const persona = personas.includes(r.who);
          return (
            <div key={i} class={`mem-sub-card${r.drop ? " is-dropped" : ""}`}>
              <div class="mem-grid">
                <TextField label="인물" value={r.who} onValue={(who) => setRec(i, { who })} />
                <Select label="기억 정도" value={r.remembers} options={Object.entries(REMEMBERS) as Array<[MmRecollection["remembers"], string]>} onChange={(remembers) => setRec(i, { remembers })} />
              </div>
              <TextField label="이유 (잠, 열, 술 같은 것)" value={r.why ?? ""} onValue={(why) => setRec(i, { why })} />
              {persona ? (
                <p class="field-hint">내 캐릭터는 속마음을 적지 않아요. 한 말과 행동은 사건에 있어요.</p>
              ) : (
                <>
                  <TextField label="그때 (그 인물이 실제로 한 말 · 행동 · 느낌)" value={r.text ?? ""} onValue={(text) => setRec(i, { text })} long rows={2} />
                  {!r.isNew && <Ko text={scene.recollections[i]?.text} />}
                </>
              )}
              {r.remembers === "partial" && <TextField label="남은 기억 (흐릿하게만 기억할 때)" value={r.kept ?? ""} onValue={(kept) => setRec(i, { kept })} />}
              <button class="btn small ghost" onClick={() => setRec(i, { drop: !r.drop })}>
                {r.drop ? "되살리기" : r.isNew ? "이 회상 지우기" : "이 회상 빼기"}
              </button>
            </div>
          );
        })}
        <button class="btn small" onClick={() => set({ recs: [...d.recs, { who: "", remembers: "full", why: "", text: "", kept: "", isNew: true }] })}>
          <Icon name="plus" />
          회상 더하기
        </button>
      </div>
      <p class="field-hint">{sw("저장하면 '직접 고침'으로 남아 다시 정리해도 그대로예요. 처음부터 다시 정리하거나 그 장면의 메시지가 바뀌면 사라져요.")}</p>
      {addingFact && <NewFactSheet sceneId={scene.id} onClose={() => setAddingFact(false)} />}
    </Sheet>
  );
}

export function NewFactSheet({ sceneId, onClose }: { sceneId?: string; onClose: () => void }) {
  const { act, chatId, store, info } = useMem();
  const [topic, setTopic] = useState<string | null>(null);
  const group = isGroup(info, store);
  const people = [...new Set([...(info?.personas ?? []), ...(info?.cast ?? [])])];
  const [scene, setScene] = useState(sceneId ?? store?.scenes.at(-1)?.id ?? "");
  const [about, setAbout] = useState("");
  const [text, setText] = useState("");
  const [knownBy, setKnownBy] = useState("");
  const [unaware, setUnaware] = useState("");
  const [guess, setGuess] = useState("");
  const save = async () => {
    if (!text.trim()) return;
    const ok = await act(async () => {
      const made = await mm.post<{ id?: string }>(room(chatId, "/facts"), { sceneId: scene, about, text, ...(group ? { knownBy, unaware, guess } : {}) });
      if (topic && made?.id) await mm.post(lite(chatId, "/fact-topics/move"), { ids: [made.id], topic }).catch(() => undefined);
    }, "사실을 더했어요.", ["store", "info"]);
    if (ok) onClose();
  };
  return (
    <Sheet title="사실 더하기" onClose={onClose}>
      {!sceneId && (
        <Select label="알게 된 장면" value={scene} options={(store?.scenes ?? []).map((s) => [s.id, `${s.id} ${s.title}`] as [string, string]).reverse()} onChange={setScene} />
      )}
      <label class="field">
        <span class="field-label">누구에 대한 것</span>
        <input class="input" list="mem-people" value={about} onInput={(e) => setAbout((e.target as HTMLInputElement).value)} placeholder="비워도 돼요" />
        <datalist id="mem-people">
          {people.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
      </label>
      <TextField label="사실" value={text} onValue={setText} long rows={3} maxLength={1000} hint="앞으로도 계속 맞는 설정 · 성격 · 과거 · 관계를 적어요." />
      <div class="field">
        <span class="field-label">주제</span>
        <div class="chips mem-ft-chips" role="group" aria-label="주제 고르기">
          {FACT_TOPICS.map((t) => (
            <button key={t.key} type="button" class="chip" aria-pressed={topic === t.key} onClick={() => setTopic(topic === t.key ? null : t.key)}>
              {t.label}
            </button>
          ))}
        </div>
        <span class="field-hint">고르지 않으면 '{NONE_LABEL}'에 들어가요.</span>
      </div>
      {group && (
        <>
          <TextField label="아는 사람" value={knownBy} onValue={setKnownBy} placeholder="쉼표로 나눠요" />
          <TextField label="아직 모르는 인물" value={unaware} onValue={setUnaware} placeholder="모두 알면 비워요" />
          <TextField label="짐작만 하는 인물" value={guess} onValue={setGuess} placeholder="없으면 비워요" />
        </>
      )}
      <button class="btn primary block" disabled={!text.trim() || !scene} onClick={() => void save()}>
        더하기
      </button>
    </Sheet>
  );
}

function SummarySheet(props: {
  title: string;
  sub: string;
  item: MmChapter | MmArc;
  turnsLabel: string;
  keepLabel: string;
  summaryLabel: string;
  marks: boolean;
  onSave: (body: { title: string; summary: string; turns: string[]; keep: string[] }) => Promise<boolean>;
  onRemove: () => Promise<boolean>;
  onClose: () => void;
}) {
  const { item } = props;
  const [title, setTitle] = useState(item.title);
  const [summary, setSummary] = useState(item.summary);
  const [turns, setTurns] = useState((item.turns ?? []).join("\n"));
  const [keep, setKeep] = useState((item.keep ?? []).join("\n"));
  return (
    <Sheet
      title={
        <>
          {props.title}
          <span class="mem-sub">{props.sub}</span>
        </>
      }
      onClose={props.onClose}
      full
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void props.onRemove().then((ok) => ok && props.onClose())}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn primary" onClick={() => void props.onSave({ title, summary, turns: lines(turns), keep: lines(keep) }).then((ok) => ok && props.onClose())}>
            저장
          </button>
        </div>
      }
    >
      <div class="mem-sheet-tools">
        {item.edited && <Tag tone="ok">직접 고침</Tag>}
        {"stale" in item && item.stale && <Tag tone="warn">다시 요약 대기</Tag>}
        {props.marks && <MarkButtons id={item.id} />}
      </div>
      <TextField label="제목" value={title} onValue={setTitle} />
      <Ko text={item.title} />
      <TextField label={props.summaryLabel} value={summary} onValue={setSummary} long rows={5} />
      <Ko text={item.summary} />
      <TextField label={props.turnsLabel} value={turns} onValue={setTurns} long rows={3} hint="한 줄에 하나씩 적어요." />
      <TextField label={props.keepLabel} value={keep} onValue={setKeep} long rows={3} hint="한 줄에 하나씩 적어요." />
    </Sheet>
  );
}

function ChapterSheet({ chapter, onClose }: { chapter: MmChapter; onClose: () => void }) {
  const { act, chatId } = useMem();
  return (
    <SummarySheet
      title={sw`${chapter.id} 챕터`}
      sub={`${chapter.scenes[0]}~${chapter.scenes.at(-1)}${chapter.time ? `, ${chapter.time}` : ""}`}
      item={chapter}
      summaryLabel={sw("챕터 요약 (기억 칸의 '지난 이야기 흐름'에 들어가요)")}
      turnsLabel="전환점"
      keepLabel="꼭 기억할 세부 사항 (날짜 · 기한 · 조건 같은 것)"
      marks
      onClose={onClose}
      onSave={(body) => act(() => mm.patch(room(chatId, `/chapters/${enc(chapter.id)}`), body), sw("챕터를 저장했어요."), ["store", "info"])}
      onRemove={async () =>
        (await confirm(sw`${chapter.id} 챕터를 지울까요?`, { body: sw("장면은 그대로 남고, 기억 칸에는 그 장면들이 하나씩 들어가요. 이 챕터를 묶은 큰 흐름도 없어져요."), ok: "지우기", danger: true })) &&
        act(() => mm.del(lite(chatId, `/chapters/${enc(chapter.id)}`)), sw`${chapter.id} 챕터를 지웠어요.`, ["store", "info"])
      }
    />
  );
}

function ArcSheet({ arc, onClose }: { arc: MmArc; onClose: () => void }) {
  const { act, chatId } = useMem();
  return (
    <SummarySheet
      title={`${arc.id} 큰 흐름`}
      sub={`${arc.chapters[0]}~${arc.chapters.at(-1)}${arc.time ? `, ${arc.time}` : ""}`}
      item={arc}
      summaryLabel="요약"
      turnsLabel="그 시기를 바꾼 일"
      keepLabel="지금까지 영향을 주는 세부 사항"
      marks={false}
      onClose={onClose}
      onSave={(body) => act(() => mm.patch(room(chatId, `/arcs/${enc(arc.id)}`), body), "큰 흐름을 저장했어요.", ["store", "info"])}
      onRemove={async () =>
        (await confirm(`${arc.id} 큰 흐름을 지울까요?`, { body: sw("챕터는 그대로 남아요."), ok: "지우기", danger: true })) && act(() => mm.del(lite(chatId, `/arcs/${enc(arc.id)}`)), `${arc.id} 큰 흐름을 지웠어요.`, ["store", "info"])
      }
    />
  );
}

export function useSceneTitle() {
  const { store } = useMem();
  const shown = useShown();
  return useMemo(() => (id?: string | null) => {
    const s = id ? store?.scenes.find((x) => x.id === id) : null;
    return s ? shown(s.title) : "";
  }, [store]);
}

export { toast };

function ScenePick({ scene }: { scene: MmScene }) {
  const { info, act, chatId } = useMem();
  const pick = info?.trackerPick as { sceneDates?: Record<string, string>; items?: Array<{ id: string; label: string; type: string; people?: string[] }>; people?: string[] } | undefined;
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ trackerId: "", label: "", p1: "", p2: "" });
  if (!pick) return null;
  const date = pick.sceneDates?.[scene.id];
  if (!date)
    return (
      <span class="field-hint">이 장면에는 작중 날짜가 없어서 날짜·주기 트래커의 시작일로 쓸 수 없어요.</span>
    );
  const apply = async () => {
    const people = [f.p1, f.p2].map((x) => x.trim()).filter(Boolean);
    const ok = await act(
      () => mm.post(room(chatId, "/trackers"), { action: "fromScene", sceneId: scene.id, id: f.trackerId, label: f.label, scope: people.length === 0 ? "room" : people.length === 1 ? "person" : "pair", people }),
      "이 장면의 날짜를 시작일로 적었어요.",
      ["info", "world"],
    );
    if (ok) {
      setOpen(false);
      setF({ trackerId: "", label: "", p1: "", p2: "" });
    }
  };
  return (
    <div class="mem-scenepick">
      <button class="btn small" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name="calendar-note" />이 장면부터 세기
      </button>
      {open && (
        <div class="mem-sub-card mem-scenepick-box">
          <span>
            <b>{date}</b>부터 세요.
          </span>
          <Select
            label="트래커"
            value={f.trackerId}
            options={[["", "'며칠째' 트래커 새로 만들기"], ...(pick.items ?? []).map((t) => [t.id, `${[...(t.people ?? []), t.label].join(" ")} (${t.type === "cycle" ? "주기: 시작일로 적기" : "시작일 바꾸기"})`] as [string, string])]}
            onChange={(trackerId) => setF({ ...f, trackerId })}
          />
          {!f.trackerId && (
            <>
              <TextField label="이름" value={f.label} onValue={(label) => setF({ ...f, label })} placeholder="예: 만난 지" />
              <div class="mem-grid">
                <label class="field">
                  <span class="field-label">첫째 사람</span>
                  <input class="input" list="mem-scene-people" value={f.p1} placeholder="비우면 방 전체" onInput={(e) => setF({ ...f, p1: (e.target as HTMLInputElement).value })} />
                </label>
                <label class="field">
                  <span class="field-label">둘째 사람</span>
                  <input class="input" list="mem-scene-people" value={f.p2} placeholder="둘이면 같이 적기" onInput={(e) => setF({ ...f, p2: (e.target as HTMLInputElement).value })} />
                </label>
              </div>
              <datalist id="mem-scene-people">
                {(pick.people ?? []).map((n) => (
                  <option key={n} value={n} />
                ))}
              </datalist>
            </>
          )}
          <div class="btn-row">
            <button class="btn small primary" disabled={!f.trackerId && !f.label.trim()} onClick={() => void apply()}>
              적용
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
