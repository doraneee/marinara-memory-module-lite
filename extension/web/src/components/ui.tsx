// Sheets, confirm dialogs, toasts and small inputs used by the library screens.
import { signal } from "@preact/signals";
import type { ComponentChildren } from "preact";
import { useLayoutEffect, useRef } from "preact/hooks";
import { dismissToast, toasts } from "../lib/store.ts";
import { Icon } from "./Icon.tsx";
import { onEscape } from "./keys.ts";

const openSheets: symbol[] = [];

export function Sheet(props: {
  title: ComponentChildren;
  onClose: () => void;
  children: ComponentChildren;
  full?: boolean;
  cover?: boolean;
  actions?: ComponentChildren;
  footer?: ComponentChildren;
  lock?: boolean;
  layer?: string;
  dirty?: boolean | "auto";
}) {
  const me = useRef(Symbol("sheet")).current;
  const touched = useRef(false);
  const asking = useRef(false);
  const latest = useRef(props);
  latest.current = props;
  const close = () => {
    const now = latest.current;
    const dirty = now.dirty === "auto" ? touched.current : now.dirty === true;
    if (!dirty) return now.onClose();
    if (asking.current) return;
    asking.current = true;
    void confirm("저장하지 않고 닫을까요?", { body: "고친 내용이 사라져요.", ok: "닫기", danger: true }).then((ok) => {
      asking.current = false;
      if (ok) latest.current.onClose();
    });
  };
  useLayoutEffect(() => {
    openSheets.push(me);
    const off = onEscape(() => {
      if (openSheets.at(-1) === me) close();
    });
    return () => {
      off();
      const at = openSheets.lastIndexOf(me);
      if (at >= 0) openSheets.splice(at, 1);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const touch = () => {
    touched.current = true;
  };
  return (
    <div
      class={`sheet-backdrop${props.layer ? ` ${props.layer}` : ""}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div class={`sheet${props.full ? " full" : ""}${props.cover ? " is-cover" : ""}`} role="dialog" aria-modal="true">
        <div class="sheet-head">
          <div class="sheet-title">{props.title}</div>
          {props.actions}
          {!props.lock && (
            <button class="icon-btn" aria-label="닫기" onClick={close}>
              <Icon name="close" />
            </button>
          )}
        </div>
        <div class="sheet-body" onInput={props.dirty === "auto" ? touch : undefined} onChange={props.dirty === "auto" ? touch : undefined}>
          {props.children}
        </div>
        {props.footer && <div class="sheet-foot">{props.footer}</div>}
      </div>
    </div>
  );
}

export interface ActionItem {
  label: string;
  icon: string;
  onSelect: () => void;
  danger?: boolean;
  hidden?: boolean;
  badge?: number;
  hint?: string;
}

export function ActionSheet({ title, items, onClose }: { title: ComponentChildren; items: ActionItem[]; onClose: () => void }) {
  return (
    <Sheet title={title} onClose={onClose}>
      <ul class="action-list">
        {items
          .filter((item) => !item.hidden)
          .map((item) => (
            <li key={item.label}>
              <button
                class={item.danger ? "danger" : ""}
                onClick={() => {
                  onClose();
                  item.onSelect();
                }}
              >
                <Icon name={item.icon} />
                {item.label}
                {item.badge ? <span class="act-badge">{item.badge}</span> : null}
                {item.hint ? <span class="act-hint">{item.hint}</span> : null}
              </button>
            </li>
          ))}
      </ul>
    </Sheet>
  );
}

interface ConfirmState {
  title: string;
  body?: string;
  ok: string;
  danger?: boolean;
  resolve: (value: boolean) => void;
}
const confirmState = signal<ConfirmState | null>(null);

export function confirm(title: string, options: { body?: string; ok?: string; danger?: boolean } = {}): Promise<boolean> {
  return new Promise((resolve) => {
    confirmState.value = { title, body: options.body, ok: options.ok ?? "확인", danger: options.danger, resolve };
  });
}

export function ConfirmHost() {
  const state = confirmState.value;
  if (!state) return null;
  const close = (value: boolean) => {
    confirmState.value = null;
    state.resolve(value);
  };
  return (
    <Sheet title={state.title} onClose={() => close(false)} layer="is-confirm">
      {state.body && <p style={{ color: "var(--ink-2)", lineHeight: 1.6, marginBottom: "16px" }}>{state.body}</p>}
      <div class="btn-row" style={{ justifyContent: "flex-end" }}>
        <button class="btn ghost" onClick={() => close(false)}>
          취소
        </button>
        <button class={`btn ${state.danger ? "danger" : "primary"}`} onClick={() => close(true)}>
          {state.ok}
        </button>
      </div>
    </Sheet>
  );
}

export function Toasts() {
  return (
    <div class="toast-wrap" aria-live="polite">
      {toasts.value.map((item) => (
        <div key={item.id} class={`toast${item.kind === "error" ? " error" : ""}${item.action ? " has-action" : ""}`} role={item.kind === "error" ? "alert" : "status"}>
          <span>{item.text}</span>
          {item.action && (
            <button
              class="toast-act"
              onClick={() => {
                dismissToast(item.id);
                item.action!.run();
              }}
            >
              {item.action.label}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function keepLabelClick(event: MouseEvent) {
  const label = event.currentTarget as HTMLLabelElement;
  const hit = (event.target as Element | null)?.closest("button, a, input, select, textarea, summary, label, [contenteditable]");
  if (label.control instanceof HTMLButtonElement && (!hit || hit === label)) event.preventDefault();
}

export function Field(props: { label: ComponentChildren; hint?: ComponentChildren; children: ComponentChildren; aside?: ComponentChildren }) {
  return (
    <label class="field" onClick={keepLabelClick}>
      <span class="field-label">
        <span>{props.label}</span>
        {props.aside}
      </span>
      {props.children}
      {props.hint && <div class="field-hint">{props.hint}</div>}
    </label>
  );
}

export function Toggle(props: { label: ComponentChildren; hint?: ComponentChildren; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <div class="toggle-row">
      <div class="toggle-text">
        <div>{props.label}</div>
        {props.hint && <div class="toggle-hint">{props.hint}</div>}
      </div>
      <button class="switch" role="switch" aria-checked={props.checked} aria-label={typeof props.label === "string" ? props.label : undefined} onClick={() => props.onChange(!props.checked)} />
    </div>
  );
}

export function Segmented<T extends string>(props: { value: T; options: Array<[T, string]>; onChange: (value: T) => void; label: string }) {
  return (
    <div class="segmented" role="group" aria-label={props.label}>
      {props.options.map(([value, text]) => (
        <button key={value} type="button" aria-pressed={props.value === value} onClick={() => props.onChange(value)}>
          {text}
        </button>
      ))}
    </div>
  );
}

export function pickFile(accept: string): Promise<File | null> {
  return pickFiles(accept, false).then((files) => files[0] ?? null);
}

let activePicker: HTMLInputElement | null = null;

export function pickFiles(accept: string, multiple = true): Promise<File[]> {
  return new Promise((resolve) => {
    activePicker?.remove();
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.multiple = multiple;
    input.tabIndex = -1;
    input.setAttribute("aria-hidden", "true");
    input.style.cssText = "position:fixed;left:-1000px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;";
    (document.body || document.documentElement).appendChild(input);
    activePicker = input;
    let done = false;
    const finish = (files: File[]) => {
      if (done) return;
      done = true;
      input.remove();
      if (activePicker === input) activePicker = null;
      resolve(files);
    };
    const picked = () => finish(Array.from(input.files ?? []));
    input.addEventListener("change", picked);
    input.addEventListener("input", picked);
    input.addEventListener("cancel", () => finish([]));
    input.click();
  });
}

export function CheckBox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button class={`ck-box${checked ? " on" : ""}`} role="checkbox" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}>
      {checked && (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      )}
    </button>
  );
}

export function CheckLine({ label, sub, checked, onChange }: { label: string; sub?: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <div class="ck-line">
      <CheckBox label={label} checked={checked} onChange={onChange} />
      <span>
        {label}
        {sub && <small>{sub}</small>}
      </span>
    </div>
  );
}
