// The library panel: seven tab groups (한눈에 · 이야기 · 사실 · 할 일 · 손보기 · 백업 · 설정), search, the room's
// status, and the shell in the original library's look (ticket sidebar, record shelf).
import type { ComponentChildren } from "preact";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { ro } from "../../lib/josa.ts";
import { toast, toastError } from "../../lib/store.ts";
import { withRealToday, type MemoryClock } from "../../../../shared/memory-clock.ts";
import { todayKey } from "../../lib/time.ts";
import { mm, room, running, type MmInfo, type MmStore, type MmThread, type MmTranslations } from "./mm.ts";
import { Ctx, type Jump, type MemoryCtx, type MemTab } from "./parts.tsx";
import { HomeTab, type MmStatus } from "./home.tsx";
import { SceneOverlay, ScenesTab } from "./scenes.tsx";
import { LinesTab, TimelineTab } from "./story.tsx";
import type { MmWorld } from "./people.tsx";
import { NamesTab, type MmNames } from "./names.tsx";
import { SearchTab } from "./search.tsx";
import { NotebookTab, WorldTab } from "./world.tsx";
import { InjectTab } from "./inject.tsx";
import { CurateTab } from "./curate.tsx";
import { QuotesTab } from "./quotes.tsx";
import { ServerNotice, TwinNotice } from "../../host/notices.tsx";
import { EXTRA_KEYS, ExtrasSheet, fullStateOf, originalServer } from "../../host/extras.tsx";
import { FactsTab, type MmConflicts } from "./facts.tsx";
import { PropsTab } from "./props.tsx";
import { LedgerTab, PromisesTab } from "./ledger.tsx";
import { LifeTab } from "./life.tsx";
import { BackupTab, SettingsTab } from "./settings.tsx";

import { setStoryWords, sw } from "./words.ts";

type Part = "info" | "store" | "threads" | "conflicts" | "world" | "names";
type World = MmWorld | null;
type Names = MmNames | null;

const LABEL: Record<MemTab, string> = {
  home: "상태",
  timeline: "시간순",
  lines: "줄기",
  scenes: "장면·챕터",
  quotes: "대사 검수",
  person: "인물별",
  facts: "인물",
  notebook: "수첩",
  world: "상태·장소·물건",
  props: "소품",
  names: "이름 정리",
  ledger: "끝나지 않은 일",
  promises: "약속",
  life: "최근 생활",
  search: "검색",
  curate: "AI 정리",
  inject: "주입 확인",
  backup: "백업",
  settings: "설정",
};
const CONVO_LABEL: Partial<Record<MemTab, string>> = { world: "물건·트래커" };
const TRIM_LABEL: Partial<Record<MemTab, string>> = { world: "장소" };
const TRIM_HIDDEN: MemTab[] = ["notebook"];
const TRIM_HIDDEN_CONVO: MemTab[] = ["notebook", "world"];
type Group = { key: string; label: string; tabs: MemTab[] };
const GROUP_ICON: Record<string, string> = { home: "archive", story: "folder", people: "person", todo: "note", fix: "wand", backup: "download", settings: "settings" };
const GROUPS: Group[] = [
  { key: "home", label: "한눈에", tabs: ["home", "inject"] },
  { key: "story", label: "이야기", tabs: ["timeline", "lines", "scenes"] },
  { key: "people", label: "사실", tabs: ["facts", "world", "props", "notebook"] },
  { key: "todo", label: "할 일", tabs: ["ledger", "promises", "life"] },
  { key: "fix", label: "손보기", tabs: ["quotes", "names", "curate"] },
  { key: "backup", label: "백업", tabs: ["backup"] },
  { key: "settings", label: "설정", tabs: ["settings"] },
];
const TABS: MemTab[] = [...GROUPS.flatMap((g) => g.tabs), "search"];
const groupOf = (tab: MemTab): Group | null => GROUPS.find((g) => g.tabs.includes(tab)) ?? null;
const NEEDS_STORE: MemTab[] = ["scenes", "facts", "ledger", "promises", "timeline", "lines", "person", "search"];
const NEEDS_THREADS: MemTab[] = ["home", "scenes", "ledger", "promises", "timeline", "person", "search"];
const TAB_KEY = "lite-memory-tab";

function savedTab(): MemTab {
  try {
    const t = localStorage.getItem(TAB_KEY) as MemTab | null;
    if (t === "person") return "facts";
    return t && t !== "search" && TABS.includes(t) ? t : "home";
  } catch {
    return "home";
  }
}

export interface LibraryHost {
  rooms: Array<{ id: string; name: string; enabled?: boolean; branch?: { name: string | null } | null }>;
  onRoom: (id: string) => void;
  theme: "light" | "dark";
  onTheme: () => void;
  version: string;
  twin?: boolean;
}

export default function MemoryLibrary({
  chatId,
  roomName,
  clock = "text",
  story = false,
  startTab,
  onClose,
  host,
}: {
  chatId: string;
  roomName?: string;
  host: LibraryHost;
  story?: boolean;
  clock?: MemoryClock;
  startTab?: MemTab;
  onClose: () => void;
}) {
  setStoryWords(story);
  useEffect(() => () => setStoryWords(false), []);
  const [tab, setTabState] = useState<MemTab>(() => startTab ?? savedTab());
  const [focus, setFocus] = useState<Jump | null>(null);
  const [overScene, setOverScene] = useState<string | null>(null);
  const tabRef = useRef(tab);
  tabRef.current = tab;
  const [info, setInfo] = useState<MmInfo | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [store, setStore] = useState<MmStore | null>(null);
  const [threads, setThreads] = useState<MmThread[] | null>(null);
  const [conflicts, setConflicts] = useState<MmConflicts | null>(null);
  const [world, setWorld] = useState<World>(null);
  const [names, setNames] = useState<Names>(null);
  const [status, setStatus] = useState<MmStatus | null>(null);
  const [extras, setExtras] = useState(false);
  const [tr, setTr] = useState<MmTranslations | null>(null);
  const [busy, setBusy] = useState(false);
  const [actions, setActions] = useState<MemoryCtx["actions"]>([]);
  const busyRef = useRef(false);
  const stamps = useRef<{ threads?: unknown; tr?: unknown; scenes?: string }>({});
  const storeStale = useRef(false);
  const bar = useRef<HTMLDivElement>(null);
  const lastIn = useRef<Record<string, MemTab>>({});
  const roomRef = useRef(chatId);
  roomRef.current = chatId;

  const beforeSearch = useRef<MemTab>("home");
  const remember = (next: MemTab) => {
    const group = groupOf(next);
    if (!group) return;
    lastIn.current[group.key] = next;
    try {
      localStorage.setItem(TAB_KEY, next);
    } catch {
    }
  };
  const setTab = (next: MemTab) => {
    setTabState(next);
    setFocus(null);
    remember(next);
  };
  useEffect(() => {
    if (startTab) remember(startTab);
  }, []);

  const shaped = (next: MmInfo): MmInfo => (clock === "real" ? withRealToday(next, todayKey()) : next);
  // Answers can come back out of order. Called before asking; what it returns says afterwards whether to show the answer:
  // not once a later question has been answered, and not in another room.
  const order = useRef<Record<string, { asked: number; shown: number }>>({});
  const asking = (what: string) => {
    const o = (order.current[what] ??= { asked: 0, shown: 0 });
    const turn = ++o.asked;
    return () => {
      if (roomRef.current !== chatId || turn < o.shown) return false;
      o.shown = turn;
      return true;
    };
  };
  const fetchInfo = async () => {
    const show = asking("info");
    const next = shaped(await mm.get<MmInfo>(room(chatId)));
    if (show()) {
      setInfo(next);
      setFailed(null);
    }
    return roomRef.current === chatId ? next : null;
  };
  const fetchStore = async () => {
    storeStale.current = false;
    const show = asking("store");
    const next = await mm.get<MmStore>(room(chatId, "/scenes"));
    if (show()) setStore(next);
  };
  const fetchThreads = async (stamp?: unknown) => {
    const show = asking("threads");
    const next = await mm.get<{ threads: MmThread[] }>(room(chatId, "/threads"));
    if (!show()) return;
    setThreads(next.threads ?? []);
    stamps.current.threads = stamp;
  };
  const fetchConflicts = async () => {
    const show = asking("conflicts");
    const next = await mm.get<MmConflicts>(room(chatId, "/conflicts")).catch(() => null);
    if (show()) setConflicts(next);
  };
  const fetchWorld = async () => {
    const show = asking("world");
    const next = await mm.get<World>(room(chatId, "/world")).catch(() => null);
    if (show()) setWorld(next);
  };
  const fetchNames = async () => {
    const show = asking("names");
    const next = await mm.get<Names>(room(chatId, "/names")).catch(() => null);
    if (show()) setNames(next);
  };
  const fetchStatus = async () => {
    const show = asking("status");
    const next = await mm.get<MmStatus>("/status").catch(() => null);
    if (show()) setStatus(next);
  };
  const fetchTr = async (stamp?: unknown) => {
    const show = asking("tr");
    const next = await mm.get<MmTranslations>(room(chatId, "/translations")).catch((error) => ({ error: error instanceof Error ? error.message : String(error) }) as MmTranslations);
    if (!show()) return;
    setTr(next);
    stamps.current.tr = stamp;
  };

  const reload = async (what: Part[] = ["info", "store", "threads"]) => {
    const jobs: Array<Promise<unknown>> = [];
    let next: MmInfo | null = null;
    if (what.includes("info")) jobs.push(fetchInfo().then((x) => (next = x)));
    if (what.includes("store")) jobs.push(fetchStore());
    if (what.includes("conflicts")) jobs.push(fetchConflicts());
    if (what.includes("world")) jobs.push(fetchWorld());
    if (what.includes("names")) jobs.push(fetchNames());
    await Promise.all(jobs);
    if (what.includes("threads")) await fetchThreads((next as MmInfo | null)?.threadsStamp ?? info?.threadsStamp);
  };

  useEffect(() => {
    setOverScene(null);
    setInfo(null);
    setStore(null);
    setThreads(null);
    setWorld(null);
    setNames(null);
    void (async () => {
      try {
        const first = await fetchInfo();
        void fetchTr(first?.translationStamp);
        void fetchStatus();
        void fetchNames();
        await Promise.all([fetchStore(), fetchThreads(first?.threadsStamp)]);
      } catch (error) {
        setFailed(error instanceof Error ? error.message : String(error));
      }
    })();
  }, [chatId]);
  useEffect(() => {
    if (!overScene || (store && !storeStale.current)) return;
    void fetchStore().catch((error) => {
      toastError(error);
      setOverScene(null);
    });
  }, [overScene]);
  useEffect(() => {
    if (!info) return;
    if (storeStale.current && NEEDS_STORE.includes(tab)) {
      storeStale.current = false;
      void fetchStore();
    }
    if (tab === "facts" || tab === "home") void fetchConflicts();
    if (tab === "home" || tab === "person" || tab === "notebook" || tab === "world" || tab === "search") void fetchWorld();
    if (tab === "person" || tab === "names" || tab === "home") void fetchNames();
    if (tab === "settings" || tab === "home" || tab === "inject") void fetchStatus();
  }, [tab, info === null]);
  useEffect(() => {
    for (const row of bar.current?.querySelectorAll('[role="tablist"]') ?? []) row.querySelector('[aria-selected="true"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [tab]);

  useEffect(() => {
    if (!info) return;
    const was = running(info);
    const fast = was || info.translationPrep?.working || info.displayTranslating;
    const timer = window.setTimeout(async () => {
      if (busyRef.current || document.visibilityState !== "visible") {
        setInfo({ ...info });
        return;
      }
      try {
        const show = asking("info");
        const next = shaped(await mm.get<MmInfo>(room(chatId)));
        if (!show()) return;
        const scenesKey = `${next.scenes?.count}:${next.scenes?.coveredThrough}:${next.scenes?.chapters}:${next.scenes?.facts}`;
        const ended = was && !running(next);
        if (ended || (running(next) && scenesKey !== stamps.current.scenes)) {
          if (ended || NEEDS_STORE.includes(tab)) void fetchStore();
          else storeStale.current = true;
        }
        stamps.current.scenes = scenesKey;
        if (ended || next.threadsStamp !== stamps.current.threads) void fetchThreads(next.threadsStamp);
        if ((tr?.missing ?? 0) > 0 || (next.translationStamp != null && next.translationStamp !== stamps.current.tr)) void fetchTr(next.translationStamp);
        if (ended) {
          if (tab === "home") void fetchWorld();
          if (tab === "facts" || tab === "home") void fetchConflicts();
          void fetchNames();
          const err = next.job?.state === "error" || next.sceneJob?.state === "error";
          const idleNow = (key: "job" | "sceneJob") => info[key]?.state === "running" && (next[key]?.state ?? "idle") === "idle";
          const lost = (["job", "sceneJob"] as const).some((key) => idleNow(key) && !next[key]?.finishedAt);
          const stopped = (["job", "sceneJob"] as const).some((key) => idleNow(key) && Boolean(next[key]?.finishedAt));
          if (lost) toast("서버가 다시 켜져서 정리가 멈췄어요. 정리한 데까지는 그대로 있고, 한눈에 탭에서 '이어서 정리'를 누르면 이어 가요.", "error");
          else if (stopped && !err) toast("정리를 멈췄어요. 정리한 데까지는 그대로 있고, '이어서 정리'를 누르면 이어 가요.", "info");
          else toast(err ? "정리가 멈췄어요. 위에 뜬 오류를 확인해 주세요." : "정리가 끝났어요.", err ? "error" : "info");
        }
        setInfo(next);
      } catch {
        setInfo({ ...info });
      }
    }, fast ? 3000 : 10000);
    return () => window.clearTimeout(timer);
  }, [info, chatId, tab]);

  const trMap = tr?.items ?? {};
  const convo = clock === "real";
  const trim = info?.rpTrim === true;
  const features = info?.features ?? [];
  const featureOn = (key: string) => features.some((f) => f.key === key && f.enabled === true);
  const lean = trim || (originalServer(info) && !EXTRA_KEYS.some(featureOn) && !(convo && featureOn("places")));
  const leanLook = info ? lean : true;
  const full = fullStateOf(status, info);
  const trimHidden = convo ? TRIM_HIDDEN_CONVO : TRIM_HIDDEN;
  const noNotebook = originalServer(info) && !features.some((f) => f.key === "notebook");
  const label = (key: MemTab) => sw(convo ? (CONVO_LABEL[key] ?? LABEL[key]) : leanLook ? (TRIM_LABEL[key] ?? LABEL[key]) : LABEL[key]);
  const shownTab = (key: MemTab) => !(convo && key === "quotes") && !(leanLook && trimHidden.includes(key)) && !(key === "notebook" && noNotebook) && !(key === "props" && (convo || story));
  useEffect(() => {
    if ((lean && trimHidden.includes(tab)) || (noNotebook && tab === "notebook")) setTab("facts");
    else if (convo && tab === "quotes") setTab("names");
    else if (tab === "props" && (convo || story)) setTab("facts");
  }, [lean, noNotebook, tab, trimHidden, convo, story]);
  const ctx = useMemo<MemoryCtx>(
    () => ({
      chatId,
      clock,
      convo,
      story,
      trim,
      lean,
      info,
      store,
      threads,
      busy,
      async act(run, done, what = ["info", "store", "threads"]) {
        setBusy(true);
        busyRef.current = true;
        try {
          await run();
          if (done) toast(done);
          if (what.length) await reload(what);
          return true;
        } catch (error) {
          toastError(error);
          void reload(what.length ? what : ["info"]).catch(() => undefined);
          return false;
        } finally {
          setBusy(false);
          busyRef.current = false;
        }
      },
      reload,
      staleStore() {
        storeStale.current = true;
      },
      jump(to) {
        const next: MemTab = to.tab === "person" ? "facts" : to.tab;
        setOverScene(null);
        setTabState(next);
        setFocus(to);
        remember(next);
      },
      openScene(id) {
        if (tabRef.current !== "scenes") return setOverScene(id);
        setTabState("scenes");
        setFocus({ tab: "scenes", scene: id });
        remember("scenes");
      },
      ko(text) {
        const k = trMap[String(text ?? "").trim()];
        return k && k !== text ? k : null;
      },
      log(text, undo) {
        setActions((list) => [{ at: new Date(), text, undo: undo ?? null }, ...list].slice(0, 8));
      },
      actions,
    }),
    [chatId, clock, convo, story, trim, lean, info, store, threads, busy, tr, actions],
  );

  const busyJob = running(info);
  const jobError = info?.job?.error || info?.sceneJob?.error;
  const job = info?.sceneJob?.state === "running" ? info.sceneJob : info?.job;
  const footer = info ? (
    <div class="mem-foot">
      {busyJob ? (
        <>
          <span class="field-hint mem-foot-text">
            정리하는 중{job?.stage ? `: ${sw(job.stage)}` : ""}
            {job?.total ? ` ${job.done ?? 0}/${job.total}` : ""}
            <span class="typing mem-typing" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </span>
          <button class="btn small" disabled={busy} onClick={() => void ctx.act(() => mm.post(room(chatId, "/stop")), "멈추는 중이에요.", ["info"])}>
            <Icon name="stop" />
            멈추기
          </button>
        </>
      ) : (
        <>
          <span class="field-hint mem-foot-text">{info.scenes?.coveredThrough ? sw`장면은 메시지 ${info.scenes.coveredThrough}번까지 정리했어요` : info.enabled ? "아직 정리한 장면이 없어요" : sw("이 방은 기억을 쓰지 않아요")}</span>
          <button class="btn primary small" disabled={busy || !info.enabled} onClick={() => void ctx.act(() => mm.post(room(chatId, "/start"), { fresh: false }), "정리를 시작했어요.", ["info"])}>
            <Icon name="repeat" />
            이어서 정리
          </button>
        </>
      )}
    </div>
  ) : undefined;

  const seenWorld: World = trim && world ? ({ ...world, characterState: false, keepsakes: false, notebook: false, cards: [], notes: {}, keepList: [], trackers: undefined } as World) : world;
  const seenNames: Names =
    trim && names?.address
      ? ({ ...names, address: { ...names.address, addressBook: false, entries: [], blocked: [], suggestions: (names.address.suggestions ?? []).filter((x) => x.kind === "alias"), applied: (names.address.applied ?? []).filter((x) => x.kind === "alias") } } as Names)
      : names;
  const dupes = (names?.duplicates?.length ?? 0) + (names?.suggestions?.length ?? 0);
  const blankQuotes = !convo && info?.speakerGaps?.pair ? info.speakerGaps.open + info.speakerGaps.asked : 0;
  const countOf = (key: MemTab) => (key === "quotes" ? blankQuotes : key === "names" ? dupes : 0);
  const fixCount = (blankQuotes > 0 ? 1 : 0) + (dupes > 0 ? 1 : 0);
  const openTab = (g: Group) => {
    const first = g.tabs.find(shownTab) ?? g.tabs[0]!;
    setTab(g.key === "home" ? first : (lastIn.current[g.key] ?? first));
  };
  const toggleSearch = () => {
    if (tab === "search") return setTab(beforeSearch.current);
    beforeSearch.current = tab;
    setTab("search");
  };
  const group = groupOf(tab);
  let body: ComponentChildren;
  if (!info) body = failed ? <p class="mem-note warn">기억 서재를 열지 못했어요. {failed}</p> : <div class="loading">펼치는 중…</div>;
  else {
    const f = focus;
    if (tab === "home") body = <HomeTab status={status} world={seenWorld} conflicts={conflicts} dupes={dupes} onBackup={() => setTab("backup")} />;
    else if (tab === "timeline") body = <TimelineTab />;
    else if (tab === "lines") body = <LinesTab focus={f && "line" in f ? f.line : null} />;
    else if (tab === "quotes") body = <QuotesTab key={chatId} />;
    else if (tab === "scenes") body = <ScenesTab focus={f?.tab === "scenes" && "scene" in f ? f : f?.tab === "scenes" && ("chapter" in f || "arc" in f) ? f : null} />;
    else if (tab === "search") body = <SearchTab world={seenWorld} />;
    else if (tab === "notebook") body = shownTab("notebook") ? <NotebookTab world={world} /> : <FactsTab focus={null} conflicts={conflicts} />;
    else if (tab === "world") body = shownTab("world") ? <WorldTab world={seenWorld} /> : <FactsTab focus={null} conflicts={conflicts} />;
    else if (tab === "props") body = shownTab("props") ? <PropsTab key={chatId} /> : <FactsTab focus={null} conflicts={conflicts} />;
    else if (tab === "names") body = <NamesTab names={seenNames} />;
    else if (tab === "curate") body = <CurateTab key={chatId} />;
    else if (tab === "inject") body = <InjectTab status={status} />;
    else if (tab === "facts" || tab === "person") body = <FactsTab focus={f && "fact" in f ? f.fact : null} conflicts={conflicts} />;
    else if (tab === "ledger") body = <LedgerTab focus={f && "thread" in f && f.tab === "ledger" ? f.thread : null} />;
    else if (tab === "promises") body = <PromisesTab focus={f && "thread" in f && f.tab === "promises" ? f.thread : null} />;
    else if (tab === "life") body = <LifeTab />;
    else if (tab === "backup") body = <BackupTab />;
    else body = <SettingsTab status={status} onStatus={fetchStatus} />;
  }

  const trNote =
    tr && ((tr.missing ?? 0) > 0 || tr.error) ? (
      <div class="mem-note">
        <span>
          {tr.error ? `한국어 번역을 마치지 못했어요. ${tr.error}` : tr.working ? "한국어로 번역하는 중이에요." : tr.auto !== false ? "한국어 번역이 남아 있어요." : "저절로 번역하기가 꺼져 있어서 일부가 원래 언어로 보여요."}
          {tr.missing ? ` 남은 것: ${tr.missing}개.` : ""}
        </span>
        <button
          class="btn small"
          disabled={busy}
          onClick={() =>
            void ctx.act(async () => {
              const r = await mm.post<{ alreadyWorking?: boolean; missing?: number }>(room(chatId, "/translations/retry"));
              toast(r.alreadyWorking ? "이미 번역하는 중이에요." : r.missing === 0 ? "남은 번역이 없어요." : "남은 것을 번역하고 있어요.");
              await fetchTr(info?.translationStamp);
            }, undefined, ["info"])
          }
        >
          {tr.auto !== false || tr.error ? "남은 것 다시 번역" : "지금 번역"}
        </button>
      </div>
    ) : null;

  const roomLabel = (r: LibraryHost["rooms"][number]) => (r.branch ? `${r.name} · 갈래${r.branch.name ? ` ${r.branch.name}` : ""}` : r.name) || r.id;
  const isRunning = busyJob;
  const enabled = info?.enabled === true;
  const toggleRoom = () =>
    void ctx.act(
      () => mm.post(room(chatId, enabled ? "/disable" : "/enable")),
      enabled ? sw("이 방에서 기억을 쓰지 않아요. 정리한 기억은 그대로 있어요.") : sw("이 방에서 기억을 켰어요. 처음 켰다면 한눈에에서 '이어서 정리'를 눌러 주세요."),
      ["info"],
    );

  return (
    <Ctx.Provider value={ctx}>
      <div class={`mm-shell${isRunning ? " is-running" : ""}`}>
        <aside class="mm-side">
          <div class="brand">
            <span class="logo" aria-hidden="true">
              <i class="disc" />
              <i class="sleeve" />
            </span>
            <div>
              기억 서재<small>MEMORY MODULE</small>
            </div>
          </div>
          <button class="mm-close-mobile icon-btn" aria-label="기억 서재 닫기" onClick={onClose}>
            <Icon name="close" />
          </button>
          <div class="nav-label">YOUR MEMORIES</div>
          <nav class="mm-nav" role="tablist" aria-label="기억 서재" ref={bar}>
            {GROUPS.map((g) => (
              <button key={g.key} role="tab" aria-selected={group === g} aria-description={g.key === "fix" && fixCount > 0 ? `손볼 화면 ${fixCount}` : undefined} onClick={() => openTab(g)}>
                <Icon name={GROUP_ICON[g.key] ?? "note"} />
                <span>{g.label}</span>
                {g.key === "fix" && fixCount > 0 && (
                  <span class="tab-count" aria-hidden="true">
                    {fixCount}
                  </span>
                )}
              </button>
            ))}
          </nav>
          <div class="side-bottom">
            <label class="room-switch">
              <span>{enabled ? "이 방에서 기억 사용 중" : "이 방에서 사용 안 함"}</span>
              <button class="switch" role="switch" aria-checked={enabled} aria-label="이 방에서 기억 사용" disabled={!info || busy} onClick={toggleRoom} />
            </label>
            <button class="side-refresh" disabled={busy} onClick={() => void ctx.act(async () => undefined, "서버에서 새로 읽었어요.", ["info", "store", "threads"])}>
              <Icon name="refresh" />
              서버에서 새로고침
            </button>
            <small>기억 서재 · 라이트판 v{host.version}</small>
          </div>
        </aside>
        <div class="mm-work">
          <header class="mm-top">
            <select class="mm-room" aria-label="채팅방" value={chatId} onChange={(e) => host.onRoom((e.currentTarget as HTMLSelectElement).value)}>
              {!host.rooms.some((r) => r.id === chatId) && <option value={chatId}>{roomName || chatId}</option>}
              {host.rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {roomLabel(r)}
                  {r.enabled ? " ●" : ""}
                </option>
              ))}
            </select>
            <button class="icon-btn round mem-search-btn" aria-label="검색" aria-pressed={tab === "search"} onClick={toggleSearch}>
              <Icon name="search" />
            </button>
            <button class="icon-btn round" aria-label="화면 밝기 바꾸기" onClick={host.onTheme}>
              <Icon name={host.theme === "dark" ? "sun" : "moon"} />
            </button>
            <button class="icon-btn round mm-close" aria-label="기억 서재 닫기" title="닫기" onClick={onClose}>
              <Icon name="close" />
            </button>
          </header>
          {/* The screens of the chosen tab, when the room shows more than one */}
          {group && group.tabs.filter(shownTab).length > 1 && (
            <div class="mem-subtabs" role="tablist" aria-label={`${group.label}의 화면`}>
              {group.tabs.filter(shownTab).map((key) => (
                <button key={key} role="tab" aria-selected={tab === key} aria-description={countOf(key) > 0 ? `손볼 것 ${countOf(key).toLocaleString("ko-KR")}` : undefined} onClick={() => setTab(key)}>
                  {label(key)}
                  {countOf(key) > 0 && (
                    <span class="tab-count" aria-hidden="true">
                      {countOf(key).toLocaleString("ko-KR")}
                    </span>
                  )}
                </button>
              ))}
              {/* 사실 › + : the original module's left-out features */}
              {group.key === "people" && full && (
                <button class="mm-plus" aria-label="원작 기능 더하기" title="원작 기능 더하기" aria-pressed={full.on} onClick={() => setExtras(true)}>
                  <Icon name="plus" />
                </button>
              )}
            </div>
          )}
          <main class="mm-content">
            <div class="mm-page">
              <div class="eyebrow">
                MEMORY MODULE · {(group?.label ?? "검색").toUpperCase()}
              </div>
              {tab === "home" && (
                <>
                  <ServerNotice server={info?.version} screen={host.version} />
                  <TwinNotice on={!!host.twin} />
                </>
              )}
              {info && !info.enabled && tab !== "settings" && tab !== "backup" && tab !== "home" && (
                <div class="mem-note">
                  <span>{sw("이 방은 아직 기억을 쓰지 않아요. 켜면 답장마다 장면과 장부를 저절로 정리해요. 정리한 기억은 끄더라도 그대로 남아요.")}</span>
                  <button class="btn small primary" disabled={busy} onClick={() => void ctx.act(() => mm.post(room(chatId, "/enable")), sw("이 방에서 기억을 켰어요. 처음 켰다면 한눈에에서 '이어서 정리'를 눌러 주세요."), ["info"])}>
                    기억 쓰기 켜기
                  </button>
                </div>
              )}
              {jobError && tab !== "home" && (
                <p class="mem-note warn" role="alert">
                  기억 정리를 마치지 못했어요. {jobError}
                </p>
              )}
              {trNote}
              {body}
            </div>
          </main>
          {(tab === "scenes" || (busyJob && tab !== "home")) && footer && <div class="mm-foot">{footer}</div>}
        </div>
        {/* The record shelf on wide screens: what this room holds, as records */}
        <aside class="mm-rail" aria-label="이 방의 기억">
          <div class="rail-title">이 방의 기억</div>
          {(
            [
              ["scenes", info?.scenes?.count, "장면", info?.scenes?.coveredThrough ? sw`메시지 ${info.scenes.coveredThrough}번까지` : null],
              ["facts", info?.scenes?.facts, "알게 된 것", null],
              ["ledger", info?.threadStats?.open, "끝나지 않은 일", null],
            ] as Array<[MemTab, number | undefined, string, string | null]>
          ).map(([to, n, what, more]) => {
            const shown = (n ?? 0).toLocaleString("ko-KR");
            return (
              <button key={to} class="rail-stat" disabled={!info} onClick={() => ctx.jump({ tab: to } as Jump)}>
                <b class={shown.length > 3 ? "long" : undefined}>{shown}</b>
                <small>
                  {what}
                  {more && <span>{more}</span>}
                </small>
              </button>
            );
          })}
          <div class="rail-divider" />
          <div class="rail-note">
            <Icon name="sparkle" />
            <b>기억은 서버에 있어요</b>
            <p>여기서 고친 내용은 서버의 기억 모듈에 바로 저장되고, 다음 답장부터 쓰여요.</p>
          </div>
          <small class="rail-footer">기억 서재 · 라이트판 v{host.version}</small>
        </aside>
      </div>
      {/* A scene opened from another screen: over that screen; closing it leaves the screen as it was */}
      {overScene && <SceneOverlay id={overScene} onClose={() => setOverScene(null)} />}
      {extras && full && <ExtrasSheet full={full} onClose={() => setExtras(false)} onChanged={fetchStatus} />}
    </Ctx.Provider>
  );
}
