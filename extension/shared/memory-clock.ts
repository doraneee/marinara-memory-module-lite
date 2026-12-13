// The in-story clock of a room: where the dates and times of messages come from, for deadlines and routines.
export type MemoryClock = "real" | "watch" | "text";

export interface ClockDeadline {
  date: string;
  days: number;
  state: "ahead" | "today" | "overdue" | "shelved" | "unknown";
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const dayMs = (day: string) => Date.parse(`${day}T00:00:00Z`);

export function deadlinesOn<T extends ClockDeadline>(deadlines: T[], today: string): T[] {
  if (!DAY.test(today)) return deadlines;
  return deadlines.map((d) => {
    if (!DAY.test(d.date)) return d;
    const days = Math.round((dayMs(d.date) - dayMs(today)) / 86400000);
    const state: ClockDeadline["state"] = d.state === "shelved" && days < 0 ? "shelved" : days < 0 ? "overdue" : days === 0 ? "today" : "ahead";
    return { ...d, days, state };
  });
}

export function withRealToday<D extends ClockDeadline, T extends { storyDate?: string | null; deadlines?: D[]; dates?: { today?: string | null } | null }>(info: T, today: string): T {
  if (!DAY.test(today)) return info;
  const known = typeof info.storyDate === "string" && DAY.test(info.storyDate) ? info.storyDate : null;
  const now = known && known > today ? known : today;
  return {
    ...info,
    storyDate: now,
    ...(info.deadlines ? { deadlines: deadlinesOn(info.deadlines, now) } : {}),
    ...(info.dates ? { dates: { ...info.dates, today: now } } : {}),
  };
}

const WEEK_KO = ["일", "월", "화", "수", "목", "금", "토"];
const WEEK_TAIL = "(?:\\s*\\(\\s*[일월화수목금토]\\s*\\)|\\s*[일월화수목금토]요일)?";
const DAY_SHORT = new RegExp(`^\\s*(\\d{4}|\\d{2})[-./](\\d{1,2})[-./](\\d{1,2})${WEEK_TAIL}`);
const DAY_LONG = new RegExp(`^\\s*(\\d{1,4})\\s*년\\s*(\\d{1,2})\\s*월\\s*(\\d{1,2})\\s*일(?!\\s*[차째])${WEEK_TAIL}`);
function utcDay(y: number, m: number, d: number): Date | null {
  if (!Number.isInteger(y) || y < 1 || y > 9999) return null;
  const at = new Date(Date.UTC(2000, 0, 1));
  at.setUTCFullYear(y, m - 1, d);
  return at.getUTCFullYear() === y && at.getUTCMonth() === m - 1 && at.getUTCDate() === d ? at : null;
}
const two = (v: number) => String(v).padStart(2, "0");
function dayLabel(y: number, m: number, d: number, week: number): string {
  if (y >= 2000 && y <= 2099) return `${two(y % 100)}-${two(m)}-${two(d)} (${WEEK_KO[week]})`;
  return `${y}년 ${m}월 ${d}일 (${WEEK_KO[week]})`;
}

export interface StoryDay {
  y: number;
  m: number;
  d: number;
  iso: string;
  label: string;
  raw: string;
  yearless?: true;
}
export function storyDayOf(time: string | null | undefined): StoryDay | null {
  const text = String(time ?? "");
  const hit = text.match(DAY_SHORT) ?? text.match(DAY_LONG);
  if (!hit) return null;
  const y = hit[1]!.length === 2 ? 2000 + Number(hit[1]) : Number(hit[1]);
  const m = Number(hit[2]);
  const d = Number(hit[3]);
  const date = utcDay(y, m, d);
  if (!date) return null;
  return { y, m, d, iso: `${String(y).padStart(4, "0")}-${two(m)}-${two(d)}`, label: dayLabel(y, m, d, date.getUTCDay()), raw: hit[0].trim() };
}

const WEEK_OF: Record<string, number> = { 일: 0, 월: 1, 화: 2, 수: 3, 목: 4, 금: 5, 토: 6 };
const MONTH_DAY = /^\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일(?!\s*[차째])(?:\s*\(\s*([일월화수목금토])\s*\)|\s*([일월화수목금토])요일|\s+([일월화수목금토])(?=$|[\s,·~)]))?/;
export interface StoryMonthDay {
  m: number;
  d: number;
  week: number | null;
  raw: string;
}
export function storyMonthDayOf(time: string | null | undefined): StoryMonthDay | null {
  const text = String(time ?? "");
  if (storyDayOf(text)) return null;
  const hit = text.match(MONTH_DAY);
  if (!hit) return null;
  const m = Number(hit[1]);
  const d = Number(hit[2]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const w = hit[3] ?? hit[4] ?? hit[5];
  return { m, d, week: w ? WEEK_OF[w]! : null, raw: hit[0].trim() };
}
export function storyDaysOf(times: Array<string | null | undefined>, known: string | null = null, near = new Date().getUTCFullYear()): Array<StoryDay | null> {
  const full = times.map((time) => storyDayOf(time));
  const loose = times.map((time, i) => (full[i] ? null : storyMonthDayOf(time)));
  if (!loose.some(Boolean)) return full;
  const today = storyDayOf(known);
  const weekOf = (y: number, m: number, d: number) => utcDay(y, m, d)?.getUTCDay() ?? -1;
  const years: Array<number | null> = times.map(() => null);
  let prev: StoryDay | null = null;
  for (let i = 0; i < times.length; ) {
    if (full[i]) prev = full[i]!;
    if (!loose[i]) {
      i++;
      continue;
    }
    const run: number[] = [];
    let j = i;
    for (; j < times.length && !full[j]; j++) if (loose[j]) run.push(j);
    const shifts: number[] = [];
    let shift = 0;
    run.forEach((k, n) => {
      if (n > 0 && loose[k]!.m < loose[run[n - 1]!]!.m - 5) shift++;
      shifts.push(shift);
    });
    const head = loose[run[0]!]!;
    const tail = loose[run.at(-1)!]!;
    const next = j < times.length ? full[j]! : today;
    let start: number;
    if (prev) start = prev.y + (head.m < prev.m - 5 ? 1 : 0);
    else if (next) start = next.y - (tail.m > next.m + 5 ? 1 : 0) - shift;
    else {
      const written = run.flatMap((k, n) => (loose[k]!.week !== null ? [{ ...loose[k]!, shift: shifts[n]! }] : []));
      start = near;
      let best = -1;
      if (written.length)
        for (let k = 0; k <= 30; k++)
          for (const y of k ? [near - k, near + k] : [near]) {
            const hits = written.filter((x) => weekOf(y + x.shift, x.m, x.d) === x.week).length;
            if (hits > best) {
              best = hits;
              start = y;
            }
          }
    }
    run.forEach((k, n) => (years[k] = start + shifts[n]!));
    i = j;
  }
  return times.map((_, i) => {
    if (full[i]) return full[i]!;
    const x = loose[i];
    const y = years[i];
    if (!x || y === null || y === undefined) return null;
    const date = utcDay(y, x.m, x.d);
    if (!date) return null;
    return { y, m: x.m, d: x.d, iso: `${String(y).padStart(4, "0")}-${two(x.m)}-${two(x.d)}`, label: `${x.m}월 ${x.d}일 (${WEEK_KO[date.getUTCDay()]})`, raw: x.raw, yearless: true as const };
  });
}

const PART_WORDS: Array<[RegExp, string]> = [
  [/새벽|동틀/, "dawn"],
  [/늦은 밤|한밤|심야|자정|밤/, "night"],
  [/저녁|노을|해 질|해질/, "evening"],
  [/점심|정오|한낮|낮|오후/, "afternoon"],
  [/아침|오전/, "morning"],
];
export function storyPartOf(time: string | null | undefined): number | "dawn" | "morning" | "afternoon" | "evening" | "night" | "unknown" {
  const text = String(time ?? "");
  const clock = text.match(/(\d{1,2}):\d{2}/);
  if (clock) return Number(clock[1]);
  let best: { at: number; key: string } | null = null;
  for (const [re, key] of PART_WORDS) {
    const at = text.search(re);
    if (at >= 0 && (!best || at < best.at)) best = { at, key };
  }
  return (best?.key ?? "unknown") as ReturnType<typeof storyPartOf>;
}
