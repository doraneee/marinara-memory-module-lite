// Calls to the memory module's routes (/api/memory-module) and the shapes they return.
import { storyDaysOf, storyPartOf, type StoryDay } from "../../../../shared/memory-clock.ts";
import { api } from "../../lib/api.ts";

const BASE = "/memory-module";
export const mm = {
  get: <T>(path: string) => api.get<T>(`${BASE}${path}`),
  post: <T>(path: string, body: unknown = {}) => api.post<T>(`${BASE}${path}`, body),
  patch: <T>(path: string, body: unknown) => api.patch<T>(`${BASE}${path}`, body),
  del: <T>(path: string) => api.del<T>(`${BASE}${path}`),
};
export const room = (chatId: string, rest = "") => `/chats/${encodeURIComponent(chatId)}${rest}`;
export const lite = (chatId: string, rest = "") => `/lite/chats/${encodeURIComponent(chatId)}${rest}`;
export const enc = encodeURIComponent;
type Conn = { id: string; name: string; model?: string };
export async function connectionList(): Promise<Conn[]> {
  const shape = (rows: unknown): Conn[] =>
    (Array.isArray(rows) ? rows : [])
      .filter((c): c is Conn => !!c && typeof (c as Conn).id === "string")
      .map((c) => ({ id: c.id, name: String(c.name ?? c.id), ...(c.model ? { model: String(c.model) } : {}) }));
  try {
    const list = await api.get<unknown>("/connections");
    const rows = Array.isArray(list) ? list : (list as { connections?: unknown } | null)?.connections;
    if (Array.isArray(rows)) return shape(rows);
  } catch {
  }
  const r = await mm.get<{ list?: unknown }>("/lite/connections");
  return shape(r?.list);
}

export interface MmQuote {
  messageId?: string;
  number: number;
  sentence: number;
  text: string;
  kind?: string;
  by?: string | null;
  to?: string | null;
  toGuess?: boolean;
  translation?: string;
  manual?: boolean;
}
export interface MmEvent {
  text: string;
  time?: string | null;
  why?: string | null;
  importance?: "critical" | "major" | "minor";
  quotes: MmQuote[];
  with?: string[];
}
export interface MmRecollection {
  who: string;
  text?: string | null;
  remembers: "full" | "partial" | "none";
  why?: string | null;
  kept?: string | null;
}
export interface MmScene {
  id: string;
  start: number;
  end: number;
  time?: string | null;
  place?: string | null;
  weather?: string | null;
  title: string;
  summary: string;
  events: MmEvent[];
  loose?: MmQuote[];
  recollections: MmRecollection[];
  present?: string[];
  heardLater?: Array<{ who: string; from?: string | null }>;
  extras?: string[];
  later?: Array<{ what: string; when?: string | null; by?: string | null }>;
  edited?: boolean;
  ooc?: boolean;
  lines?: Array<{ name: string; now?: string | null; edited?: boolean }>;
  linesFilled?: boolean;
  elsewhere?: string[];
}
export interface MmFact {
  id: string;
  about: string;
  text: string;
  sceneId?: string | null;
  unaware?: string[];
  guess?: string[];
  knownBy?: string[];
  edited?: boolean;
  knowSet?: string[];
  knownLock?: boolean;
  replacedBy?: string | null;
  sources?: string[];
  state?: boolean;
  liteTopic?: string;
  liteTopicBy?: string;
}
export const FACT_TOPICS = [
  { key: "body", label: "겉모습·몸", to: "으로" },
  { key: "mind", label: "성격·속마음", to: "으로" },
  { key: "habit", label: "버릇·말투", to: "로" },
  { key: "taste", label: "좋아함·싫어함", to: "으로" },
  { key: "past", label: "과거", to: "로" },
  { key: "bond", label: "관계·약속", to: "으로" },
  { key: "life", label: "생활·물건", to: "으로" },
] as const;
export const NONE_LABEL = "아직 안 나눈 것";
export interface MmChapter {
  id: string;
  scenes: string[];
  title: string;
  summary: string;
  turns?: string[];
  keep?: string[];
  time?: string | null;
  edited?: boolean;
  stale?: boolean;
}
export interface MmArc {
  id: string;
  chapters: string[];
  title: string;
  summary: string;
  turns?: string[];
  keep?: string[];
  time?: string | null;
  edited?: boolean;
}
export interface MmStore {
  scenes: MmScene[];
  facts: MmFact[];
  chapters?: MmChapter[];
  arcs?: MmArc[];
  personas?: string[];
  cast?: string[];
  lineFillTried?: string[];
}
export type ThreadKind = "promise" | "emotion" | "state" | "secret" | "pending";
export interface MmThread {
  id: string;
  kind: ThreadKind;
  status: string;
  title: string;
  who?: string | null;
  toward?: string | null;
  detail?: string | null;
  cause?: string | null;
  need?: string | null;
  period?: { from: string; to: string } | null;
  due?: { date?: string | null; time?: string | null } | null;
  unaware?: string[];
  guess?: string[];
  evidence?: MmQuote[];
  clues?: MmQuote[];
  openedAt?: { number: number } | null;
  latest?: { text: string; at?: string; number?: number; by?: string; scene?: string } | null;
  closed?: { how?: string; evidence?: MmQuote[]; at?: { number: number } | null; by?: string } | null;
  plan?: boolean;
  mystery?: string;
  mergedInto?: string;
  updatedAt?: string;
}
export interface MmDeadline {
  id: string;
  title: string;
  date: string;
  time?: string | null;
  who?: string | null;
  state: "ahead" | "today" | "overdue" | "shelved" | "unknown";
  days: number;
}
export interface MmJob {
  state?: string;
  liteWait?: { messages: number; replies: number; chars: number } | null;
  stage?: string | null;
  done?: number;
  total?: number;
  error?: string | null;
  finishedAt?: string | null;
}
export interface MmRoutine {
  key: string;
  who: string;
  what: string;
  displayWhat?: string;
  at?: string | null;
  text?: string | null;
  substitute?: boolean;
  claimed?: boolean;
}
export interface MmFeature {
  key: string;
  label: string;
  description: string;
  global: boolean;
  room: "default" | "on" | "off";
  enabled?: boolean;
}
export interface MmInfo {
  version?: string | null;
  enabled: boolean;
  health?: { failed?: string[]; broken?: Array<{ file: string; reason?: string; error?: string; backup?: string }> };
  chatLang?: string | null;
  writeLanguage?: string;
  roomWriteLanguage?: string;
  speechMarks?: Array<{ from: number; marks: Record<string, string> }>;
  setup?: { lore?: string; rules?: string };
  routinePeople?: string[];
  translationPrep?: { target: string; total: number; left: number; working: boolean; error?: string | null };
  job?: MmJob;
  sceneJob?: MmJob & { attributionDiagnostics?: unknown[] };
  liteHold?: { at: string; number: number | null; scenes: number; facts: number; edits: number } | null;
  notebookJob?: MmJob;
  attributionRuns?: number;
  rpTrim?: boolean;
  speakerGaps?: { pair: boolean; open: number; asked: number; missed?: number } | null;
  organizeFails?: Array<{ what: string; target: string; error: string; at: string; count: number }>;
  attributionStamp?: unknown;
  speakerTags?: boolean;
  planAnswers?: boolean;
  selectedCount?: number;
  selectedStamp?: unknown;
  speakerNames?: boolean;
  mode?: "character" | "simulator";
  dates?: {
    today?: string | null;
    fixes?: Array<{ id: string; number: number; date: string; time?: string | null }>;
    pins?: Array<{ pin: string; date: string; from: number; to: number; count: number }>;
    fromText?: boolean;
    baseYear?: number | null;
  };
  organize?: { npcCoverage?: string; quoteMode?: string; detailLevel?: string };
  routine?: string;
  routineItems?: MmRoutine[];
  routineSetting?: { global: boolean; room: string; enabled: boolean };
  features?: MmFeature[];
  attributionCheck?: { global?: string; room?: string; mode?: string };
  liteRecall?: { global?: string; room?: string; mode?: string };
  liteConnection?: { global?: string | null; room?: string };
  restoreUndo?: { at: string } | null;
  routineGaps?: Array<{ from: number; to: number }>;
  storyNow?: string | null;
  personas?: string[];
  cast?: string[];
  vectors?: { model: string; indexed: number; total: number; error?: string | null } | null;
  recall?: {
    mode?: string;
    used?: string;
    ms?: number;
    at?: string;
    error?: string | null;
    picks?: Array<{ id: string; title?: string | null; why?: string }>;
    semantic?: Array<{ id: string; score: number; strong?: boolean; title?: string | null }>;
    semanticError?: string | null;
    raw?: Array<{ number: number }>;
    toc?: RecallToc | null;
  };
  summary?: { needsRebuild?: boolean; rebuildFrom?: number | null; lastTidy?: { closed: number; merged: number; updated?: number; feelingsResolved?: number; oldWaiting?: number } | null };
  scenes?: { count: number; chapters: number; facts: number; coveredThrough: number | null; firstInside: number | null };
  threadStats?: { open: number };
  threadsStamp?: unknown;
  storyDate?: string | null;
  deadlines?: MmDeadline[];
  rendered?: string;
  recallPrefs?: { pinned: string[]; excluded: string[] };
  trackerPick?: unknown;
  translationStamp?: number;
  displayTranslating?: boolean;
  lastNumber?: number | null;
}

export interface MmTranslations {
  items?: Record<string, string>;
  missing?: number;
  error?: string | null;
  working?: boolean;
  auto?: boolean;
}

export const KIND: Record<ThreadKind, string> = { emotion: "감정", state: "상태", promise: "약속", secret: "비밀", pending: "미해결" };
export const KIND_ORDER: ThreadKind[] = ["promise", "emotion", "state", "secret", "pending"];
export const REMEMBERS: Record<MmRecollection["remembers"], string> = { full: "온전히 기억", partial: "흐릿하게만 기억", none: "기억 못 함" };
export const IMPORTANCE: Record<NonNullable<MmEvent["importance"]>, string> = { critical: "결정적", major: "중요", minor: "작음" };
export const JOB_STATE: Record<string, string> = { idle: "쉬는 중", running: "정리 중", done: "끝남", error: "오류" };
export const ROUTINE_LABEL: Record<string, string> = { meal: "식사", wash: "씻기", groom: "꾸밈", sleep: "잠듦", wake: "깸", medicine: "약" };
export const OLD_AFTER = 50;

export const running = (info: MmInfo | null) => info?.job?.state === "running" || info?.sceneJob?.state === "running" || info?.notebookJob?.state === "running";
export const tokensOf = (text = "") => Math.round(text.length / 1.5);

export interface MmUsage {
  calls: number;
  input: number;
  output: number;
  estimated?: number;
  thoughts?: number;
}
const kTok = (n: number) => (n >= 10000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n || 0));
export function usageWords(u: MmUsage): string {
  const notes = [u.thoughts ? `생각 ${kTok(u.thoughts)} 포함` : "", u.estimated ? "일부 어림" : ""].filter(Boolean);
  return `입력 ${kTok(u.input)}, 출력 ${kTok(u.output)} 토큰${notes.length ? ` (${notes.join(", ")})` : ""}`;
}

export interface RecallToc {
  kind: "short" | "full";
  why?: string;
  all?: number;
  shown?: number;
  full?: number;
  chars?: number;
  prompt?: number;
}
const TOC_WHY: Record<string, string> = {
  setting: "설정대로 전체 목차를 읽었어요",
  small: "지난 장면이 많지 않아서 목차를 통째로 읽었어요",
  "no-meaning": "뜻으로 찾기(임베딩)를 쓸 수 없어서 전체 목차를 읽었어요",
  "thin-index": "뜻으로 찾기 색인이 덜 차서 전체 목차를 읽었어요",
};
export function recallTocWords(toc?: RecallToc | null, known = false): string {
  if (!toc) return "";
  const count = (n?: number) => (n ?? 0).toLocaleString("ko-KR");
  const read = toc.prompt ? ` (읽은 글 ${count(toc.prompt)}자)` : "";
  if (toc.kind === "short") return `${known ? "그" : `지난 장면 ${count(toc.all)}개`} 가운데 가까운 ${count(toc.shown)}개와 챕터 제목만 읽었어요${read}.`;
  return `${TOC_WHY[toc.why ?? ""] ?? "가까운 후보를 추리지 못해서 전체 목차를 읽었어요"}${read}.`;
}

export function isGroup(info: MmInfo | null, store: MmStore | null): boolean {
  const personas = store?.personas ?? info?.personas ?? [];
  return (info?.cast ?? store?.cast ?? []).filter((name) => !personas.includes(name)).length >= 2;
}

export const listText = (list?: string[] | null) => (list ?? []).join(", ");
export const lines = (text: string) => text.split("\n").map((line) => line.trim()).filter(Boolean);

export function quoteLine(q: MmQuote): { who: string; text: string } {
  const who = q.by ? `${q.by}${q.to ? ` → ${q.to}${q.toGuess ? "(추정)" : ""}` : ""}` : q.kind === "narration" ? "서술" : "누군지 모름";
  return { who, text: q.translation ? `${q.text} (${q.translation})` : q.text };
}

export function sceneOf(store: MmStore | null, number: number | undefined | null): MmScene | null {
  if (!store || typeof number !== "number") return null;
  return store.scenes.find((s) => number >= s.start && number <= s.end) ?? null;
}

export function threadsIn(scene: MmScene, threads: MmThread[]): Array<{ t: MmThread; how: "시작" | "바뀜" | "끝남" }> {
  const inside = (n?: number | null) => typeof n === "number" && scene.start <= n && n <= scene.end;
  const out: Array<{ t: MmThread; how: "시작" | "바뀜" | "끝남" }> = [];
  for (const t of threads) {
    const how = inside(t.openedAt?.number)
      ? "시작"
      : (t.closed?.evidence ?? []).some((p) => inside(p.number))
        ? "끝남"
        : [...(t.evidence ?? []), ...(t.clues ?? [])].some((p) => inside(p.number)) || inside(t.latest?.number)
          ? "바뀜"
          : "";
    if (how) out.push({ t, how });
  }
  return out;
}

export function lastMention(t: MmThread): number {
  const nums = [...(t.evidence ?? []), ...(t.clues ?? [])].map((p) => p.number).filter((n) => typeof n === "number");
  if (typeof t.latest?.number === "number" && !(t.latest.by === "check" || t.latest.scene)) nums.push(t.latest.number);
  return nums.length ? Math.max(...nums) : (t.openedAt?.number ?? 0);
}

export function storyReach(info: MmInfo | null, threads: MmThread[]): number {
  let n = info?.scenes?.coveredThrough ?? 0;
  for (const t of threads) for (const p of [...(t.evidence ?? []), ...(t.clues ?? [])]) if ((p.number ?? 0) > n) n = p.number;
  return n;
}

export function deadlineLabel(d: MmDeadline): string {
  if (d.state === "shelved") return `${-d.days}일 지남, 보관 중`;
  if (d.state === "overdue") return `${-d.days}일 지남`;
  if (d.state === "today") return "오늘";
  if (d.state === "ahead") return `D-${d.days}`;
  return "작중 날짜 모름";
}

export function saveJson(name: string, text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function sceneDaysOf(scenes: Array<Pick<MmScene, "id" | "time">>, known?: string | null): Map<string, StoryDay | null> {
  const list = storyDaysOf(
    scenes.map((scene) => scene.time),
    known ?? null,
  );
  return new Map(scenes.map((scene, k) => [scene.id, list[k] ?? null]));
}
export const lineKey = (name: string | null | undefined): string =>
  String(name ?? "")
    .toLowerCase()
    .replace(/[\s"'“”‘’「」『』.,!?·~\-_()]/g, "");
export interface StoryLine {
  name: string;
  scenes: string[];
  now: string | null;
  nowScene: string | null;
}
export function storyLines(store: MmStore | null): StoryLine[] {
  const map = new Map<string, StoryLine>();
  const order = new Map<string, number>();
  (store?.scenes ?? []).forEach((scene, i) => order.set(scene.id, i));
  for (const scene of store?.scenes ?? []) {
    if (scene.ooc) continue;
    for (const l of scene.lines ?? []) {
      const key = lineKey(l.name);
      if (!key) continue;
      const line = map.get(key) ?? { name: l.name, scenes: [], now: null, nowScene: null };
      line.scenes.push(scene.id);
      if (l.now) {
        line.now = l.now;
        line.nowScene = scene.id;
      }
      map.set(key, line);
    }
  }
  return [...map.values()].sort((a, b) => (order.get(b.scenes.at(-1) ?? "") ?? -1) - (order.get(a.scenes.at(-1) ?? "") ?? -1));
}
export interface SceneAfter {
  t: MmThread;
  text: string;
  now: boolean;
  end: MmScene | null;
}
export function afterOf(scene: MmScene, threads: MmThread[], store: MmStore | null): SceneAfter[] {
  const inside = (n: unknown) => typeof n === "number" && scene.start <= n && n <= scene.end;
  const out: SceneAfter[] = [];
  for (const t of threads) {
    if (t.plan || t.mergedInto || !inside(t.openedAt?.number ?? t.evidence?.[0]?.number)) continue;
    if (t.status !== "open" && t.closed?.how && !/에 합침/.test(t.closed.how)) out.push({ t, text: t.closed.how, now: false, end: sceneOf(store, t.closed.at?.number ?? t.closed.evidence?.[0]?.number) });
    else if (t.status === "open" && t.latest?.text && (t.latest.number ?? 0) > scene.end) out.push({ t, text: t.latest.text, now: true, end: sceneOf(store, t.latest.number) });
  }
  return out.slice(0, 3);
}
export const TL_PART_MIN = 8;
export const TL_PARTS = [
  { key: "dawn", label: "새벽", from: 0, to: 5 },
  { key: "morning", label: "오전", from: 6, to: 11 },
  { key: "afternoon", label: "오후", from: 12, to: 17 },
  { key: "evening", label: "저녁", from: 18, to: 20 },
  { key: "night", label: "밤", from: 21, to: 23 },
  { key: "unknown", label: "시각 모름", from: -1, to: -1 },
] as const;
export function partOf(scene: Pick<MmScene, "time">): string {
  const hour = storyPartOf(scene.time);
  if (typeof hour === "string") return hour;
  return (TL_PARTS.find((p) => hour >= p.from && hour <= p.to) ?? TL_PARTS[TL_PARTS.length - 1]!).key;
}

export const COPY_FIRST = "되돌릴 수 있게 하려면 먼저 백업 탭에서 '지금 사본 남기기'를 눌러 주세요.";
