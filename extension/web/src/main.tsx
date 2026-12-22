// 기억 서재 (라이트판) for Marinara: the library screen as a personal extension. All memory lives in the server's memory
// module (/api/memory-module); this only shows it and sends the user's changes back.
import { render } from "preact";
import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { signal } from "@preact/signals";
import MemoryLibrary, { type LibraryHost } from "./screens/memory/MemoryLibrary.tsx";
import { PickChoice } from "./host/pick.tsx";
import type { MemTab } from "./screens/memory/parts.tsx";
import { ConfirmHost, Toasts } from "./components/ui.tsx";
import { relayEscape } from "./components/keys.ts";
import { api } from "./lib/api.ts";
import { toast, toastError } from "./lib/store.ts";
import { activeChatId, clampGeo, lastRoom, loadGeo, makeLauncher, PANEL_NARROW, readSelection, rememberRoom, saveGeo, savedTheme, saveTheme, twinLauncher, type Geo, type Picked } from "./host/page.ts";
import ART_CSS from "./styles/art.css";
import BASE_CSS from "./styles/base.css";
import UI_CSS from "./styles/ui.css";
import MEMORY_CSS from "./styles/memory.css";
import THEME_CSS from "./styles/theme.css";

declare const __VERSION__: string;
declare global {
  interface Window {
    memoryModuleLibrary?: { open: () => void; close: () => void; toggle: () => void; isOpen: () => boolean; launcher: HTMLElement; edition?: string; version?: string; dispose?: () => void };
  }
}
declare const marinara: { onCleanup?: (fn: () => void) => void } | undefined;

type Room = LibraryHost["rooms"][number];

const state = {
  open: signal(false),
  chatId: signal(""),
  rooms: signal<Room[]>([]),
  theme: signal<"light" | "dark">(savedTheme()),
  startTab: signal<MemTab | undefined>(undefined),
  pick: signal<Picked | null>(null),
  twin: signal(false),
};

let launcherButton: HTMLButtonElement | null = null;

async function loadRooms(): Promise<Room[]> {
  try {
    const list = await api.get<Room[]>("/memory-module/chats");
    const rooms = Array.isArray(list) ? list : [];
    state.rooms.value = rooms;
    return rooms;
  } catch (error) {
    toastError(error);
    return state.rooms.value;
  }
}

/** The room to show: the chat open in Marinara, else the one shown last, else the newest. */
async function pickRoom(): Promise<void> {
  const rooms = await loadRooms();
  const known = (id: string) => !!id && rooms.some((r) => r.id === id);
  const active = activeChatId();
  const next = active || (known(lastRoom()) ? lastRoom() : "") || rooms[0]?.id || "";
  state.chatId.value = next;
}

function openLibrary(tab?: MemTab): void {
  state.startTab.value = tab;
  state.twin.value = !!twinLauncher();
  state.open.value = true;
  void pickRoom();
}

function closeLibrary(): void {
  state.open.value = false;
  state.startTab.value = undefined;
}

function Panel() {
  const panel = useRef<HTMLElement>(null);
  const [geo, setGeo] = useState<Geo | null>(() => loadGeo());
  const [wide, setWide] = useState(() => innerWidth > PANEL_NARROW);
  useEffect(() => {
    const refit = () => setWide(innerWidth > PANEL_NARROW);
    addEventListener("resize", refit);
    return () => removeEventListener("resize", refit);
  }, []);
  const placed = wide ? clampGeo(geo, innerWidth, innerHeight) : null;
  const style = placed ? { left: `${placed.x}px`, top: `${placed.y}px`, width: `${placed.w}px`, height: `${placed.h}px`, transform: "none" } : undefined;

  // Moving by the top bar, sizing by the edges (wide screens only); the spot is kept like the original library's.
  const drag = (mode: "move" | "r" | "b" | "rb") => (e: PointerEvent) => {
    if (e.button !== 0 || !wide) return;
    if (mode === "move" && (e.target as Element | null)?.closest?.("button,select,input,textarea,a,label,summary")) return;
    const el = panel.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const start = { x: e.clientX, y: e.clientY, g: { x: r.left, y: r.top, w: r.width, h: r.height } };
    const target = e.currentTarget as HTMLElement;
    try {
      target.setPointerCapture(e.pointerId);
    } catch {
      // moving still works without capture
    }
    let last: Geo | null = null;
    const move = (ev: PointerEvent) => {
      const g = { ...start.g };
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y;
      if (mode === "move") {
        g.x += dx;
        g.y += dy;
      } else {
        if (mode !== "b") g.w = Math.min(g.w + dx, innerWidth - g.x);
        if (mode !== "r") g.h = Math.min(g.h + dy, innerHeight - g.y);
      }
      last = clampGeo(g, innerWidth, innerHeight);
      if (last) setGeo(last);
    };
    const up = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
      target.removeEventListener("pointercancel", up);
      if (last) saveGeo(last);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
    target.addEventListener("pointercancel", up);
    if (mode === "move") e.preventDefault();
  };
  useEffect(() => {
    const top = panel.current?.querySelector<HTMLElement>(".mm-top");
    if (!top) return;
    const down = drag("move");
    top.addEventListener("pointerdown", down);
    return () => top.removeEventListener("pointerdown", down);
  });

  const chatId = state.chatId.value;
  const rooms = state.rooms.value;
  const host: LibraryHost = {
    rooms,
    onRoom: (id) => {
      // The tab the library was opened on was for the room it was opened in
      state.startTab.value = undefined;
      state.chatId.value = id;
      rememberRoom(id);
    },
    theme: state.theme.value,
    onTheme: () => {
      state.theme.value = state.theme.value === "dark" ? "light" : "dark";
      saveTheme(state.theme.value);
    },
    version: __VERSION__,
    twin: state.twin.value,
  };
  return (
    <>
      <div id="backdrop" onClick={closeLibrary} />
      <section id="panel" ref={panel} role="dialog" aria-label="기억 서재" aria-modal="true" style={style} data-placed={placed ? "true" : undefined}>
        {chatId ? (
          <MemoryLibrary key={chatId} chatId={chatId} roomName={rooms.find((r) => r.id === chatId)?.name} startTab={state.startTab.value} onClose={closeLibrary} host={host} />
        ) : (
          <div class="mm-none">
            <p>기억을 볼 채팅방이 없어요. 마리나라에서 채팅방을 연 뒤 다시 눌러 주세요.</p>
            <button class="btn" onClick={closeLibrary}>
              닫기
            </button>
          </div>
        )}
        {placed && (
          <>
            <div class="resize-edge resize-r" aria-hidden="true" onPointerDown={drag("r")} />
            <div class="resize-edge resize-b" aria-hidden="true" onPointerDown={drag("b")} />
            <div class="resize-grip" title="끌어서 크기 바꾸기" aria-hidden="true" onPointerDown={drag("rb")} />
          </>
        )}
      </section>
    </>
  );
}

/** "기억으로 정리" and "소품으로 남기기" beside a selection in Marinara's chat. */
function SelectionBar({ root }: { root: ShadowRoot }) {
  const [at, setAt] = useState<{ picked: Picked; x: number; y: number } | null>(null);
  useEffect(() => {
    let timer = 0;
    const changed = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (state.open.value || state.pick.value) return setAt(null);
        // A selection inside the library itself is not the chat's
        const sel = window.getSelection?.();
        if (sel?.anchorNode && root.host.contains(sel.anchorNode)) return setAt(null);
        const found = readSelection();
        if (!found) return setAt(null);
        const r = found.rect;
        // Above the selection, or below it when there is no room above; always on the screen
        const y = r.top - 52 >= 8 ? r.top - 52 : r.bottom + 8;
        setAt({ picked: found.picked, x: Math.max(8, Math.min(innerWidth - 260, r.right - 240)), y: Math.max(8, Math.min(innerHeight - 60, y)) });
      }, 120);
    };
    const hide = () => setAt(null);
    document.addEventListener("selectionchange", changed);
    addEventListener("scroll", hide, true);
    return () => {
      document.removeEventListener("selectionchange", changed);
      removeEventListener("scroll", hide, true);
      clearTimeout(timer);
    };
  }, []);
  if (!at || state.open.value) return null;
  const keep = (e: Event) => e.preventDefault();
  // One button, as in the original library; the sheet it opens chooses 기억 정리 or 소품 정리
  const open = () => {
    const picked = at.picked;
    setAt(null);
    if (activeChatId() !== picked.chatId) return toast("채팅방이 바뀌었어요. 다시 골라 주세요.", "error");
    state.pick.value = picked;
  };
  return (
    <div class="mm-pick" style={{ left: `${at.x}px`, top: `${at.y}px` }} onMouseDown={keep} onTouchStart={keep}>
      <button class="btn small primary" onClick={open}>
        기억으로 정리
      </button>
    </div>
  );
}

function App({ root }: { root: ShadowRoot }) {
  const theme = state.theme.value;
  useEffect(() => {
    (root.host as HTMLElement).setAttribute("data-theme", theme);
    launcherButton?.setAttribute("data-theme", theme);
  }, [theme]);
  const open = state.open.value;
  const pick = state.pick.value;
  const covered = open || !!pick;
  // The button on the page is out of the way while the library or the sheet for picked text is open: it would lie over
  // their own text and buttons.
  useLayoutEffect(() => {
    if (!launcherButton) return;
    launcherButton.setAttribute("aria-expanded", String(open));
    launcherButton.style.visibility = covered ? "hidden" : "";
  }, [open, covered]);
  return (
    <>
      {open && <Panel />}
      {pick && (
        <PickChoice
          picked={pick}
          onClose={() => (state.pick.value = null)}
          onShow={(tab) => {
            state.pick.value = null;
            state.chatId.value = pick.chatId;
            openLibrary(tab);
          }}
        />
      )}
      <SelectionBar root={root} />
      <ConfirmHost />
      <Toasts />
    </>
  );
}

function install(): () => void {
  const element = document.createElement("div");
  element.id = "memory-library-lite";
  element.setAttribute("style", "position:fixed!important;inset:0!important;z-index:2147483646!important;pointer-events:none!important;display:block!important;");
  const root = element.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `${ART_CSS}\n${BASE_CSS}\n${UI_CSS}\n${MEMORY_CSS}\n${THEME_CSS}`;
  const mount = document.createElement("div");
  mount.id = "mm-root";
  root.append(style, mount);
  (document.body || document.documentElement).append(element);

  // Keys typed in the library stay in it (Marinara's shortcuts must not fire); Esc closes the top sheet or the library.
  const keyGuard = (e: Event) => {
    const ke = e as KeyboardEvent;
    if (ke.type === "keydown" && ke.key === "Escape" && !ke.isComposing) {
      ke.preventDefault();
      if (!relayEscape(ke) && state.open.value) closeLibrary();
    }
    e.stopPropagation();
  };
  for (const type of ["keydown", "keypress", "keyup"]) root.addEventListener(type, keyGuard);
  const pageKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || e.isComposing || e.defaultPrevented) return;
    if (relayEscape(e)) return;
    if (state.open.value) closeLibrary();
  };
  document.addEventListener("keydown", pageKey);

  const launcher = makeLauncher(() => (state.open.value ? closeLibrary() : openLibrary()));
  launcherButton = launcher.button;
  const api = { open: () => openLibrary(), close: closeLibrary, toggle: () => (state.open.value ? closeLibrary() : openLibrary()), isOpen: () => state.open.value, launcher: launcher.button, edition: "lite", version: __VERSION__ };
  // The original library, when its extension is on too (before or after this one): its launcher is hidden and the
  // page's handle (window.memoryModuleLibrary, used by drawer extensions) stays this one's.
  const hideTwin = () => {
    const twin = twinLauncher();
    if (twin && twin.style.display !== "none") twin.style.display = "none";
    if (launcherButton && !launcherButton.isConnected) (document.body || document.documentElement).append(launcherButton);
    if (twin && window.memoryModuleLibrary !== api) window.memoryModuleLibrary = api;
  };
  window.memoryModuleLibrary = api;
  hideTwin();
  const watcher = new MutationObserver(hideTwin);
  watcher.observe(document.body || document.documentElement, { childList: true });

  render(<App root={root} />, mount);
  window.dispatchEvent(new CustomEvent("memory-module:ready", { detail: { launcher: launcher.button } }));
  return () => {
    watcher.disconnect();
    document.removeEventListener("keydown", pageKey);
    render(null, mount);
    launcher.dispose();
    element.remove();
    if (window.memoryModuleLibrary === api) delete window.memoryModuleLibrary;
  };
}

(() => {
  // Turned off and on again in the same page: the earlier copy goes first.
  window.memoryModuleLibrary?.dispose?.();
  const dispose = install();
  if (window.memoryModuleLibrary) window.memoryModuleLibrary.dispose = dispose;
  try {
    if (typeof marinara === "object" && typeof marinara?.onCleanup === "function") marinara.onCleanup(dispose);
  } catch {
    // no host API: the page reload cleans up
  }
})();
