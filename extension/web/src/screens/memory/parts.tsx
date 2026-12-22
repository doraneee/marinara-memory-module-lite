// Small parts shared by the library screens: the room context, cards, tags, scene links.
import { createContext, type ComponentChildren } from "preact";
import { useContext, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import type { MemoryClock } from "../../../../shared/memory-clock.ts";
import { mm, room, type MmInfo, type MmScene, type MmStore, type MmThread } from "./mm.ts";

export type MemTab =
  | "home"
  | "timeline"
  | "lines"
  | "scenes"
  | "quotes"
  | "person"
  | "facts"
  | "notebook"
  | "world"
  | "props"
  | "names"
  | "ledger"
  | "promises"
  | "life"
  | "search"
  | "curate"
  | "inject"
  | "backup"
  | "settings";
export type Jump =
  | { tab: "scenes"; scene?: string; chapter?: string; arc?: string }
  | { tab: "ledger" | "promises"; thread: string }
  | { tab: "facts"; fact: string }
  | { tab: "person"; person: string }
  | { tab: "lines"; line: string }
  | { tab: MemTab };

export interface MemoryCtx {
  chatId: string;
  clock: MemoryClock;
  convo: boolean;
  trim: boolean;
  lean: boolean;
  story: boolean;
  info: MmInfo | null;
  store: MmStore | null;
  threads: MmThread[] | null;
  busy: boolean;
  act: (run: () => Promise<unknown>, done?: string, reload?: Array<"info" | "store" | "threads" | "conflicts" | "world" | "names">) => Promise<boolean>;
  reload: (what?: Array<"info" | "store" | "threads" | "conflicts" | "world" | "names">) => Promise<void>;
  staleStore: () => void;
  jump: (to: Jump) => void;
  openScene: (id: string) => void;
  ko: (text: string | null | undefined) => string | null;
  log: (text: string, undo?: () => Promise<unknown>) => void;
  actions: Array<{ at: Date; text: string; undo?: (() => Promise<unknown>) | null }>;
}

/** Something on the library's own page: it lives in a shadow root, where document.querySelector does not look. */
export const inLibrary = (selector: string): Element | null => document.getElementById("memory-library-lite")?.shadowRoot?.querySelector(selector) ?? null;

export const Ctx = createContext<MemoryCtx>(null as unknown as MemoryCtx);
export const useMem = () => useContext(Ctx);

export function useShown() {
  const { ko } = useMem();
  return (text: string | null | undefined) => ko(text) || text || "";
}

export function Ko({ text }: { text: string | null | undefined }) {
  const { ko } = useMem();
  const k = ko(text);
  return k && k !== text ? <span class="field-hint mem-ko">{k}</span> : null;
}

export function Tag({ children, tone }: { children: ComponentChildren; tone?: "warn" | "ok" | "ink" }) {
  return <span class={`mem-tag${tone ? ` ${tone}` : ""}`}>{children}</span>;
}

export function MoreButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button class="mem-more" aria-label={label} onClick={onClick}>
      <Icon name="more" />
    </button>
  );
}

export function Section(props: { title: ComponentChildren; count?: number | string; children: ComponentChildren; open?: boolean; hint?: ComponentChildren; tools?: ComponentChildren }) {
  const head = (
    <>
      <b>{props.title}</b>
      {props.count !== undefined && <span class="mem-count">{props.count}</span>}
    </>
  );
  if (props.open === undefined)
    return (
      <section class="mem-panel">
        <div class="mem-panel-h">
          {head}
          {props.tools}
        </div>
        {props.hint && <p class="field-hint">{props.hint}</p>}
        {props.children}
      </section>
    );
  return (
    <details class="mem-panel mem-fold" open={props.open}>
      <summary class="mem-panel-h">
        {head}
        {/* 접는 상자도 머리의 표를 보여 준다 (접힌 채로도 '작중 날짜'의 오늘이 보이게) */}
        {props.tools}
        <Icon name="down" />
      </summary>
      {props.hint && <p class="field-hint">{props.hint}</p>}
      {props.children}
    </details>
  );
}

const boxFolds = new Map<string, boolean>();
export function FoldBox(props: { id: string; title: ComponentChildren; count?: ComponentChildren; countLabel?: string; open?: boolean; class?: string; attrs?: Record<string, string>; children: ComponentChildren }) {
  const [, redraw] = useState(0);
  const open = boxFolds.get(props.id) ?? props.open ?? false;
  return (
    <details
      class={`mem-panel mem-fold mem-foldbox${props.class ? ` ${props.class}` : ""}`}
      {...(props.attrs ?? {})}
      open={open}
      onToggle={(e) => {
        const now = (e.currentTarget as HTMLDetailsElement).open;
        if (now === open) return;
        boxFolds.set(props.id, now);
        redraw((x) => x + 1);
      }}
    >
      <summary class="mem-panel-h">
        {props.title}
        {props.count !== undefined && props.count !== null && (
          <span class="mem-count" title={props.countLabel} aria-label={props.countLabel}>
            {props.count}
          </span>
        )}
        <Icon name="down" />
      </summary>
      {open && props.children}
    </details>
  );
}

export function MarkButtons({ id }: { id: string }) {
  const { info, act, chatId } = useMem();
  const pinned = info?.recallPrefs?.pinned.includes(id) ?? false;
  const left = info?.recallPrefs?.excluded.includes(id) ?? false;
  const mark = (action: "pin" | "exclude") =>
    void act(() => mm.post(room(chatId, "/recall-prefs"), { id, action }), action === "pin" ? (pinned ? "중요 표시를 풀었어요." : "중요로 표시했어요. 기억 칸에 먼저 들어가요.") : left ? "다시 기억 칸에 넣어요." : "기억 칸에서 뺐어요. 기록은 그대로 있어요.", ["info"]);
  return (
    <span class="mem-marks">
      <button class={`chip${pinned ? " on" : ""}`} aria-pressed={pinned} onClick={() => mark("pin")} title="정해진 크기 안에서 기억 칸에 먼저 넣어요">
        <Icon name="pin" />
        중요
      </button>
      <button class={`chip${left ? " on" : ""}`} aria-pressed={left} onClick={() => mark("exclude")} title="자동으로는 기억 칸에 넣지 않아요 (기록은 남아요)">
        빼기
      </button>
    </span>
  );
}

export function SceneLink({ scene, label }: { scene: Pick<MmScene, "id" | "title"> | null | undefined; label?: string }) {
  const { openScene } = useMem();
  const shown = useShown();
  if (!scene) return null;
  return (
    <button class="mem-link" onClick={() => openScene(scene.id)}>
      <span class="mem-link-id">{scene.id}</span>
      <span class="mem-link-title">{shown(scene.title)}</span>
      {label && <small>{label}</small>}
    </button>
  );
}

export function EmptyNote({ title, children }: { title: string; children?: ComponentChildren }) {
  return (
    <div class="mem-empty">
      <b>{title}</b>
      {children && <span class="field-hint">{children}</span>}
    </div>
  );
}

export function People({ label, list, tone }: { label: string; list?: string[] | null; tone?: "warn" | "ok" }) {
  if (!list?.length) return null;
  return (
    <span class="mem-people">
      <small>{label}</small>
      {list.map((name) => (
        <Tag key={name} tone={tone}>
          {name}
        </Tag>
      ))}
    </span>
  );
}

export function TextField(props: { label: string; value: string; onValue: (v: string) => void; placeholder?: string; hint?: ComponentChildren; long?: boolean; rows?: number; maxLength?: number }) {
  return (
    <label class="field">
      <span class="field-label">{props.label}</span>
      {props.long ? (
        <textarea class="textarea mem-area" rows={props.rows ?? 3} value={props.value} placeholder={props.placeholder} maxLength={props.maxLength} onInput={(e) => props.onValue((e.target as HTMLTextAreaElement).value)} />
      ) : (
        <input class="input" value={props.value} placeholder={props.placeholder} maxLength={props.maxLength} onInput={(e) => props.onValue((e.target as HTMLInputElement).value)} />
      )}
      {props.hint && <span class="field-hint">{props.hint}</span>}
    </label>
  );
}

export function Select<T extends string>(props: { label: string; value: T; options: Array<[T, string]>; onChange: (v: T) => void; hint?: ComponentChildren }) {
  return (
    <label class="field">
      <span class="field-label">{props.label}</span>
      <select class="select" value={props.value} onChange={(e) => props.onChange((e.target as HTMLSelectElement).value as T)}>
        {props.options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
      {props.hint && <span class="field-hint">{props.hint}</span>}
    </label>
  );
}

export type KoFixes = Record<string, string>;

export function KoFix({ src, fixes, onFixes }: { src: string | null | undefined; fixes: KoFixes; onFixes: (next: KoFixes) => void }) {
  const { ko } = useMem();
  const key = String(src ?? "").trim();
  const k = ko(src);
  if (!k || !key) return null;
  return (
    <label class="field mem-kofix">
      <span class="field-label">한국어</span>
      <textarea class="textarea mem-area" rows={2} value={fixes[key] ?? k} onInput={(e) => onFixes({ ...fixes, [key]: (e.target as HTMLTextAreaElement).value })} />
      <span class="field-hint">고치면 저장할 때 원래 언어(영어 · 중국어) 기억도 같이 고쳐져요.</span>
    </label>
  );
}

function eachText(value: unknown, key: string | null, seen: (text: string) => void): void {
  if (key === "quotes" || key === "loose") return;
  if (typeof value === "string") seen(value.trim());
  else if (Array.isArray(value)) for (const item of value) eachText(item, null, seen);
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) eachText(v, k, seen);
}

export async function applyKoFixes<T>(chatId: string, ko: (text: string | null | undefined) => string | null, fixes: KoFixes, body: T): Promise<T> {
  const held = new Set<string>();
  eachText(body, null, (text) => held.add(text));
  const pending = Object.entries(fixes)
    .map(([en, after]) => ({ en, ko: after.trim() }))
    .filter((x) => x.ko && held.has(x.en) && x.ko !== (ko(x.en) ?? "").trim());
  if (!pending.length) return body;
  const result = await mm.post<{ items?: Array<{ en?: string }> }>(room(chatId, "/translations/back"), { items: pending });
  const next = new Map<string, string>();
  (result.items ?? []).forEach((x, i) => {
    if (pending[i] && x?.en) next.set(pending[i]!.en, x.en);
  });
  const swap = (value: unknown, key: string | null): unknown => {
    if (key === "quotes" || key === "loose") return value;
    if (typeof value === "string") return next.get(value.trim()) ?? value;
    if (Array.isArray(value)) return value.map((item) => swap(item, null));
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, swap(v, k)]));
    return value;
  };
  return swap(body, null) as T;
}

export function SceneLinks({ ids, label }: { ids: Array<string | null | undefined>; label?: string }) {
  const { store } = useMem();
  const list = ids.filter((id): id is string => Boolean(id));
  if (!list.length) return null;
  return (
    <span class="mem-links">
      {list.map((id) => (
        <SceneLink key={id} scene={store?.scenes.find((s) => s.id === id) ?? { id, title: "" }} label={label} />
      ))}
    </span>
  );
}
