// 검색: words in this room's scenes, lines, chapters, arcs, facts and threads (closed ones too).
import { useMemo, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { KIND, quoteLine, type MmStore, type MmThread } from "./mm.ts";
import { EmptyNote, Select, Tag, useMem, useShown } from "./parts.tsx";
import { personNames, type MmWorld } from "./people.tsx";
import { sw } from "./words.ts";

type Kind = "scene" | "quote" | "chapter" | "arc" | "fact" | "thread";
const KINDS: Array<[Kind, string]> = [
  ["scene", "장면"],
  ["quote", "대사"],
  ["chapter", "챕터"],
  ["arc", "큰 흐름"],
  ["fact", "사실"],
  ["thread", "끝나지 않은 일과 닫힌 기록"],
];
const SEARCH_TEXT = new Set(["title", "summary", "text", "why", "time", "place", "weather", "what", "kept", "detail", "cause", "need", "about", "who", "toward", "by", "to", "how", "turns", "keep", "present"]);
const SEARCH_NESTED = new Set(["events", "quotes", "loose", "recollections", "later", "learned", "latest", "closed", "evidence", "clues"]);
const MAX_SHOWN = 200;

interface Record_ {
  id: string;
  title?: string;
  about?: string;
  text?: string;
  who?: string | null;
  toward?: string | null;
  present?: string[];
  people?: string[];
  [key: string]: unknown;
}

export function SearchTab({ world }: { world: MmWorld | null }) {
  const { store, threads, info, ko, jump } = useMem();
  const shown = useShown();
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | Kind>("all");
  const [who, setWho] = useState("all");
  const people = useMemo(() => personNames(store, info, world), [store, info, world]);

  const withKo = (text: string) => {
    const k = ko(text);
    return k ? `${text} ${k}` : text;
  };
  const textOf = (value: unknown): string => {
    if (value == null) return "";
    if (Array.isArray(value)) return value.map(textOf).filter(Boolean).join(" ");
    if (typeof value !== "object") return withKo(String(value));
    const parts: string[] = [];
    for (const [k, v] of Object.entries(value)) {
      if (v == null) continue;
      if (SEARCH_TEXT.has(k)) parts.push(Array.isArray(v) ? v.filter((x) => typeof x === "string").map(withKo).join(" ") : typeof v === "string" ? withKo(v) : "");
      else if (SEARCH_NESTED.has(k)) parts.push(textOf(v));
    }
    return parts.filter(Boolean).join(" ").replace(/\s+/g, " ");
  };

  const results = useMemo(() => {
    const q = query.toLocaleLowerCase();
    if (!q || !store) return [];
    const groups: Array<[string, Kind, Record_[]]> = [
      ["장면", "scene", store.scenes as unknown as Record_[]],
      ["대사", "quote", quoteRecords(store, ko)],
      [sw("챕터"), "chapter", (store.chapters ?? []) as unknown as Record_[]],
      ["큰 흐름", "arc", (store.arcs ?? []) as unknown as Record_[]],
      ["사실", "fact", store.facts as unknown as Record_[]],
      ["끝나지 않은 일", "thread", (threads ?? []) as unknown as Record_[]],
    ];
    const out: Array<{ label: string; kind: Kind; record: Record_; excerpt: string }> = [];
    for (const [label, k, records] of groups) {
      if (kind !== "all" && kind !== k) continue;
      for (const record of records) {
        const text = k === "quote" ? String(record.text ?? "") : textOf(record);
        if (who !== "all") {
          const fields = [record.who, record.toward, record.about, ...(record.present ?? []), ...(record.people ?? [])].filter(Boolean).map(String);
          if (!fields.some((f) => f.includes(who)) && !text.includes(who)) continue;
        }
        const at = text.toLocaleLowerCase().indexOf(q);
        if (at < 0) continue;
        const start = Math.max(0, at - 45);
        out.push({ label, kind: k, record, excerpt: `${start ? "…" : ""}${text.slice(start, at + q.length + 110)}${text.length > at + q.length + 110 ? "…" : ""}` });
      }
    }
    return out;
  }, [query, kind, who, store, threads, ko]);

  if (!store) return <div class="loading">펼치는 중…</div>;

  const open = (k: Kind, record: Record_) => {
    if (k === "scene" || k === "quote") jump({ tab: "scenes", scene: record.id });
    else if (k === "chapter") jump({ tab: "scenes", chapter: record.id });
    else if (k === "arc") jump({ tab: "scenes", arc: record.id });
    else if (k === "fact") jump({ tab: "facts", fact: record.id });
    else jump({ tab: (record as unknown as MmThread).kind === "promise" ? "promises" : "ledger", thread: record.id });
  };
  const labelOf = (k: Kind, record: Record_) => (k === "thread" ? ((record as unknown as MmThread).status === "open" ? (KIND[(record as unknown as MmThread).kind] ?? "끝나지 않은 일") : "닫힌 기록") : sw(KINDS.find(([key]) => key === k)![1]));

  return (
    <>
      <p class="field-hint mem-lead">
        {sw("이 방의 장면, 대사, 챕터, 큰 흐름, 사실, 끝나지 않은 일과 닫힌 기록에서 적은 글자를 찾아요. 영어나 중국어 기억은 한국어 번역으로도 찾아요(번역이 아직 없으면 원문으로만). 결과를 누르면 그 기록으로 가요.")}
      </p>
      <form
        class="mem-search"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(draft.trim());
        }}
      >
        <label class="field">
          <span class="field-label">찾을 말</span>
          <input class="input" type="search" value={draft} placeholder="이름, 대사, 장소 같은 것" autocomplete="off" enterkeyhint="search" onInput={(e) => setDraft((e.target as HTMLInputElement).value)} />
        </label>
        <div class="btn-row">
          <button class="btn primary" type="submit" disabled={!draft.trim()}>
            <Icon name="search" />
            찾기
          </button>
          <button
            class="btn"
            type="button"
            disabled={!draft && !query}
            onClick={() => {
              setDraft("");
              setQuery("");
            }}
          >
            지우기
          </button>
        </div>
        <div class="mem-search-filters">
          <Select label="종류" value={kind} options={[["all", "모든 종류"], ...KINDS.map(([k, name]): [Kind, string] => [k, sw(name)])]} onChange={setKind} />
          <Select label="인물" value={who} options={[["all", "모든 인물"], ...people.map((n) => [n, shown(n)] as [string, string])]} onChange={setWho} />
        </div>
      </form>
      <p class="field-hint" role="status">
        {query ? `'${query}'${results.length ? ` 찾은 것 ${results.length.toLocaleString("ko-KR")}개${results.length > MAX_SHOWN ? ` (앞의 ${MAX_SHOWN}개만 보여요. 종류나 인물로 좁혀 보세요)` : ""}` : ""}` : "찾을 말을 적고 '찾기'를 눌러 주세요."}
      </p>
      {query && !results.length && <EmptyNote title="맞는 기억이 없어요.">띄어쓰기를 바꾸거나 더 짧은 말로 찾아보세요.</EmptyNote>}
      {results.length > 0 && (
        <div class="mem-list">
          {results.slice(0, MAX_SHOWN).map(({ kind: k, record, excerpt }, i) => (
            <button key={`${k}:${record.id}:${i}`} class="mem-card mem-hit" onClick={() => open(k, record)}>
              <span class="mem-hit-head">
                <Tag tone={k === "thread" && (record as unknown as MmThread).status !== "open" ? undefined : k === "thread" ? "warn" : undefined}>{labelOf(k, record)}</Tag>
                <b class="mem-title">{shown(String(record.title || record.about || record.id))}</b>
              </span>
              <span class="mem-hit-text">{excerpt}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function quoteRecords(store: MmStore, ko: (text: string | null | undefined) => string | null): Record_[] {
  const out: Record_[] = [];
  // Lines not tied to one of the scene's events are lines of the scene as well
  for (const scene of store.scenes)
    for (const q of [...(scene.events ?? []).flatMap((e) => e.quotes ?? []), ...(scene.loose ?? [])]) {
      const l = quoteLine(q);
      const korean = q.translation ? null : ko(q.text);
      out.push({ id: scene.id, title: `${scene.id} ${l.who}`, text: korean ? `${l.text} (${korean})` : l.text, people: [q.by, q.to].filter((x): x is string => Boolean(x)) });
    }
  return out;
}
