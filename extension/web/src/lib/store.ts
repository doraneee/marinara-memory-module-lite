// Toasts: short notes at the bottom of the library.
import { signal } from "@preact/signals";

export interface ToastAction {
  label: string;
  run: () => void;
}
export interface Toast {
  id: number;
  text: string;
  kind: "info" | "error";
  action?: ToastAction;
}

export const toasts = signal<Toast[]>([]);
let next = 1;

export function dismissToast(id: number): void {
  toasts.value = toasts.value.filter((t) => t.id !== id);
}

export function toast(text: string, kind: Toast["kind"] = "info", action?: ToastAction): void {
  const id = next++;
  toasts.value = [...toasts.value.slice(-3), { id, text, kind, action }];
  setTimeout(() => dismissToast(id), kind === "error" ? 7000 : action ? 6000 : 3200);
}

export function toastError(error: unknown): void {
  toast(error instanceof Error ? error.message : String(error), "error");
}
