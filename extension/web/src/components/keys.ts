// Esc inside the library: the library keeps every key from the Marinara page (its shortcuts must not fire while
// typing here), so the sheets hear Esc through this small relay instead of window.

/** Enter as "add": not the Enter that ends a syllable still being typed (Safari tells that one only by its keyCode). */
export const isEnter = (event: KeyboardEvent): boolean => event.key === "Enter" && !event.isComposing && event.keyCode !== 229;

type KeyListener = (event: KeyboardEvent) => void;
const listeners: KeyListener[] = [];

export function onEscape(listener: KeyListener): () => void {
  listeners.push(listener);
  return () => {
    const at = listeners.lastIndexOf(listener);
    if (at >= 0) listeners.splice(at, 1);
  };
}

/** Called by the host for an Esc press. Returns true when something in the library took it. */
export function relayEscape(event: KeyboardEvent): boolean {
  const top = listeners.at(-1);
  if (!top) return false;
  top(event);
  return true;
}
