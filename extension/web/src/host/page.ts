// The Marinara page around the library: which room is open, the launcher button, the selection buttons in the chat,
// and the panel's place and size on a wide screen. The launcher, its spot and the panel's spot are kept under the
// same names the original library used, so they carry over in either direction.
import { LAUNCH_ICON, LAUNCHER_CSS } from "./launcher-art.ts";

export const LAUNCH_POS_KEY = "memory-module-launch-pos";
export const PANEL_GEO_KEY = "memory-module-panel-geometry";
export const THEME_KEY = "memory-module-theme";
const LAST_ROOM_KEY = "memory-module-lite-room";

/**
 * The chat open in this tab. Marinara 2.5.4 keeps it in the tab's own address (?chat=…), so two tabs can have different
 * rooms open; older ones only write down the chat opened last in any tab.
 */
export function activeChatId(): string {
  try {
    const named = new URLSearchParams(location.search).get("chat")?.trim();
    if (named && /^[\w-]{1,128}$/.test(named)) return named;
    return localStorage.getItem("marinara-active-chat-id") || "";
  } catch {
    return "";
  }
}

export function lastRoom(): string {
  try {
    return localStorage.getItem(LAST_ROOM_KEY) || "";
  } catch {
    return "";
  }
}

export function rememberRoom(id: string): void {
  try {
    localStorage.setItem(LAST_ROOM_KEY, id);
  } catch {
    // a room that is not remembered is picked again next time
  }
}

export function savedTheme(): "light" | "dark" {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // the system's choice below
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function saveTheme(theme: "light" | "dark"): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // kept for this page only
  }
}

/* ---------- launcher ---------- */

type Spot = { x: number; y: number } | null;

function placeLaunch(launch: HTMLElement, pos: Spot): void {
  // Hidden in another extension's drawer: left as it is
  if (!pos || launch.dataset.exdHidden !== undefined) return;
  const w = launch.offsetWidth || 50;
  const h = launch.offsetHeight || 50;
  const x = Math.min(Math.max(pos.x * innerWidth - w / 2, 6), innerWidth - w - 6);
  const y = Math.min(Math.max(pos.y * innerHeight - h / 2, 6), innerHeight - h - 6);
  launch.style.left = `${Math.round(x)}px`;
  launch.style.top = `${Math.round(y)}px`;
  launch.style.right = "auto";
  launch.style.bottom = "auto";
}

/** The launcher can be dragged anywhere; its spot is a share of the screen, so it survives resizing. Double click: back home. */
function makeDraggable(launch: HTMLElement): () => void {
  let pos: Spot = null;
  try {
    pos = JSON.parse(localStorage.getItem(LAUNCH_POS_KEY) || "null");
  } catch {
    pos = null;
  }
  if (pos && !(pos.x >= 0 && pos.x <= 1 && pos.y >= 0 && pos.y <= 1)) pos = null;
  placeLaunch(launch, pos);
  let drag: { id: number; sx: number; sy: number; dx: number; dy: number } | null = null;
  let moved = false;
  launch.addEventListener("pointerdown", (e) => {
    // A click passed on by a drawer extension is just a click
    if (e.button !== 0 || !e.isTrusted) return;
    const r = launch.getBoundingClientRect();
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top };
    moved = false;
    try {
      launch.setPointerCapture(e.pointerId);
    } catch {
      // dragging still works without capture
    }
  });
  launch.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
    if (!moved) {
      moved = true;
      launch.classList.add("dragging");
    }
    pos = { x: (e.clientX - drag.dx + launch.offsetWidth / 2) / innerWidth, y: (e.clientY - drag.dy + launch.offsetHeight / 2) / innerHeight };
    placeLaunch(launch, pos);
  });
  const end = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    launch.classList.remove("dragging");
    if (moved) {
      try {
        localStorage.setItem(LAUNCH_POS_KEY, JSON.stringify(pos));
      } catch {
        // kept for this page only
      }
    }
  };
  launch.addEventListener("pointerup", end);
  launch.addEventListener("pointercancel", end);
  launch.addEventListener(
    "click",
    (e) => {
      if (moved) {
        moved = false;
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    true,
  );
  const onResize = () => placeLaunch(launch, pos);
  addEventListener("resize", onResize);
  launch.addEventListener("dblclick", () => {
    pos = null;
    try {
      localStorage.removeItem(LAUNCH_POS_KEY);
    } catch {
      // nothing to forget
    }
    for (const k of ["left", "top", "right", "bottom"]) launch.style.removeProperty(k);
  });
  return () => removeEventListener("resize", onResize);
}

/**
 * The launcher: a plain button right under <body>, outside the shadow root, marked for drawer extensions
 * (id memory-module-launcher, data-drawer-launcher) as the original library made it.
 */
export function makeLauncher(onClick: () => void): { button: HTMLButtonElement; dispose: () => void } {
  if (!document.getElementById("memory-module-launcher-style")) {
    const style = document.createElement("style");
    style.id = "memory-module-launcher-style";
    style.textContent = LAUNCHER_CSS;
    (document.head || document.documentElement).append(style);
  }
  const button = document.createElement("button");
  button.type = "button";
  button.id = "memory-module-launcher";
  button.dataset.edition = "lite";
  button.setAttribute("data-drawer-launcher", "");
  button.setAttribute("aria-label", "기억 서재 열기");
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-expanded", "false");
  button.title = "기억 서재 (끌어서 옮길 수 있습니다 · 두 번 누르면 제자리)";
  button.innerHTML = LAUNCH_ICON;
  button.addEventListener("click", onClick);
  (document.body || document.documentElement).append(button);
  const undrag = makeDraggable(button);
  return {
    button,
    dispose: () => {
      undrag();
      button.remove();
    },
  };
}

/* ---------- the original library, when it is on as well ---------- */

/** The original library's own launcher (another extension), if it is on this page. */
export function twinLauncher(): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>("#memory-module-launcher")) if (el.dataset.edition !== "lite") return el;
  return null;
}

/* ---------- selection in the chat ---------- */

export interface Picked {
  chatId: string;
  parts: Array<{ sourceId: string; text: string }>;
}

/** What is selected in Marinara's chat: the text of each message it touches ([data-message-id]). */
export function readSelection(): { picked: Picked; rect: DOMRect } | null {
  const chatId = activeChatId();
  const sel = window.getSelection?.();
  if (!chatId || !sel || sel.isCollapsed || sel.rangeCount !== 1) return null;
  const range = sel.getRangeAt(0);
  const element = (n: Node | null) => (n?.nodeType === 1 ? (n as Element) : (n?.parentElement ?? null));
  const first = element(range.startContainer)?.closest?.("[data-message-id]");
  const last = element(range.endContainer)?.closest?.("[data-message-id]");
  if (!first || !last) return null;
  const parts: Picked["parts"] = [];
  for (const node of document.querySelectorAll<HTMLElement>("[data-message-id]")) {
    if (!node.dataset.messageId || !range.intersectsNode(node)) continue;
    const r = range.cloneRange();
    r.selectNodeContents(node);
    if (node === first) r.setStart(range.startContainer, range.startOffset);
    if (node === last) r.setEnd(range.endContainer, range.endOffset);
    const text = r.toString().trim();
    if (text) parts.push({ sourceId: node.dataset.messageId, text });
  }
  const boxes = range.getClientRects();
  const rect = boxes[boxes.length - 1];
  if (!rect || !parts.length || parts.length > 30 || parts.reduce((n, p) => n + p.text.length, 0) > 50000) return null;
  return { picked: { chatId, parts }, rect };
}

/* ---------- panel place and size (wide screens) ---------- */

export const PANEL_MIN_W = 520;
export const PANEL_MIN_H = 360;
export const PANEL_NARROW = 720;

export interface Geo {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A saved place kept fully inside the window (at least the smallest size); null when unusable or the window is too small. */
export function clampGeo(g: Geo | null, vw: number, vh: number): Geo | null {
  if (!g || ![g.x, g.y, g.w, g.h].every(Number.isFinite) || !(g.w > 0) || !(g.h > 0)) return null;
  if (!Number.isFinite(vw) || !Number.isFinite(vh) || vw < PANEL_MIN_W || vh < PANEL_MIN_H) return null;
  const w = Math.round(Math.min(vw, Math.max(PANEL_MIN_W, g.w)));
  const h = Math.round(Math.min(vh, Math.max(PANEL_MIN_H, g.h)));
  return { x: Math.round(Math.min(Math.max(0, g.x), vw - w)), y: Math.round(Math.min(Math.max(0, g.y), vh - h)), w, h };
}

export function loadGeo(): Geo | null {
  try {
    const g = JSON.parse(localStorage.getItem(PANEL_GEO_KEY) || "null");
    return g && typeof g === "object" ? { x: Number(g.x), y: Number(g.y), w: Number(g.w), h: Number(g.h) } : null;
  } catch {
    return null;
  }
}

export function saveGeo(g: Geo | null): void {
  try {
    if (g) localStorage.setItem(PANEL_GEO_KEY, JSON.stringify(g));
    else localStorage.removeItem(PANEL_GEO_KEY);
  } catch {
    // kept for this page only
  }
}
