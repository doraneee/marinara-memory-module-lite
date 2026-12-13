// '원작 기능 모두 쓰기': the original module's features this edition leaves out, turned on or off in one switch.
// This edition's server: on, the server stops trimming (작가 계획 and the [호칭] line come back) and the five extra
// features are turned on as every room's default; off, they are hidden again.
// An original server has no such switch and never trims: there the switch sets every room's default of the five
// features that server has. Either way, records are never deleted and rooms can still differ in 추가 기능.
import { Sheet, Toggle } from "../components/ui.tsx";
import type { MmStatus } from "../screens/memory/home.tsx";
import { mm, type MmInfo } from "../screens/memory/mm.ts";
import { useMem } from "../screens/memory/parts.tsx";

export const EXTRA_FEATURES: Array<[string, string]> = [
  ["characterState", "인물 현재 상태"],
  ["keepsakes", "소중한 물건"],
  ["notebook", "인물의 수첩"],
  ["trackers", "날짜·주기 트래커"],
  ["petNotebook", "반려동물 수첩"],
];
export const EXTRA_KEYS = EXTRA_FEATURES.map(([key]) => key);

/** keys: only on an original server, the five features that server has (the switch sets their defaults). */
export type FullState = { on: boolean; by: string | null; keys?: string[] };

/** The server module is the original edition: its room data has no rpTrim. */
export const originalServer = (info: MmInfo | null): boolean => !!info && info.rpTrim === undefined;

/** The switch's state: this edition's server says it; on an original server, on = all its five defaults are on. */
export function fullStateOf(status: MmStatus | null, info: MmInfo | null): FullState | null {
  if (status?.liteFull) return status.liteFull;
  if (!originalServer(info)) return null;
  const list = info?.features ?? [];
  const keys = EXTRA_KEYS.filter((key) => list.some((f) => f.key === key));
  if (!keys.length) return null;
  return { on: keys.every((key) => list.find((f) => f.key === key)?.global === true), by: null, keys };
}

export const FULL_HINT =
  "켜면 라이트판에서 뺀 원작 기능을 모두 써요. 인물 현재 상태 · 소중한 물건 · 인물의 수첩 · 날짜·주기 트래커 · 반려동물 수첩이 켜지고, 답장의 작가 계획과 [호칭] 줄도 돌아와요. 끄면(기본) 다시 감춰요. 어느 쪽이든 기록은 지우지 않아요. 바꾸면 바로 저장돼요.";
export const FULL_HINT_ORIGINAL =
  "켜면 인물 현재 상태 · 소중한 물건 · 인물의 수첩 · 날짜·주기 트래커 · 반려동물 수첩을 모든 방에서 써요(서버 판에 있는 것만). 끄면 다시 꺼요. 어느 쪽이든 기록은 지우지 않아요. 바꾸면 바로 저장돼요.";

/** Saves the switch; on this edition's server, turning it on also turns the five features on as every room's default. */
export async function setOriginalSet(on: boolean, full: FullState): Promise<void> {
  if (full.keys) {
    for (const key of full.keys) await mm.post("/settings/features", { key, on });
    return;
  }
  await mm.post("/settings/lite-full", { on });
  if (on) for (const key of EXTRA_KEYS) await mm.post("/settings/features", { key, on: true });
}

/** 은 or 는 after a word, by whether its last syllable has a final consonant. */
const topic = (word: string) => {
  const c = word.charCodeAt(word.length - 1) - 0xac00;
  return c >= 0 && c < 11172 && c % 28 !== 0 ? "은" : "는";
};

/** The switch itself, or a line saying the server fixed it on. */
export function FullSwitch({ full, onChanged, hint }: { full: FullState; onChanged: () => Promise<void>; hint?: string }) {
  const { act } = useMem();
  if (full.by === "server")
    return (
      <div class="toggle-row">
        <div class="toggle-text">
          <div>원작 기능 모두 쓰기 · 켜짐</div>
          <div class="toggle-hint">서버에서 MEMORY_MODULE_FULL=1 로 켜 두어서 여기서는 바꿀 수 없어요. 끄려면 서버에서 그 값을 빼고 마리나라를 다시 켜요.</div>
        </div>
      </div>
    );
  return (
    <Toggle
      label="원작 기능 모두 쓰기"
      hint={hint ?? (full.keys ? FULL_HINT_ORIGINAL : FULL_HINT)}
      checked={full.on}
      onChange={(on) =>
        void act(
          async () => {
            await setOriginalSet(on, full);
            await onChanged();
          },
          on
            ? `원작 기능을 켰어요. 사실에 ${!full.keys || full.keys.includes("notebook") ? "수첩과 " : ""}상태·장소·물건이 생겨요.`
            : full.keys
              ? "원작 기능을 껐어요. 기록은 그대로 있어요."
              : "원작 기능을 감췄어요. 기록은 그대로 있어요.",
          ["info", "world"],
        )
      }
    />
  );
}

/** 사실 › + : what the switch brings back, and the switch. */
export function ExtrasSheet({ full, onClose, onChanged }: { full: FullState; onClose: () => void; onChanged: () => Promise<void> }) {
  const missing = full.keys ? EXTRA_FEATURES.filter(([key]) => !full.keys!.includes(key)) : [];
  return (
    <Sheet title="원작 기능 더하기" onClose={onClose}>
      <p class="mem-lead">라이트판에 없는 원작 기능을 켤까요?</p>
      <div class="mm-needs">
        {EXTRA_FEATURES.filter(([key]) => !missing.some(([gone]) => gone === key)).map(([key, name]) => (
          <div key={key}>· {name}</div>
        ))}
      </div>
      {full.keys ? (
        <p class="field-hint">
          모든 방에서 켜요. 기억 모델이 조금 더 일해서 토큰이 늘 수 있어요. 방마다 따로 끄려면 설정 › 추가 기능에서 골라요. 끄면 다시 꺼지고, 어느 쪽이든 기록은 지우지 않아요.
          {missing.length > 0 && ` ${missing.map(([, name]) => name).join(" · ")}${topic(missing.at(-1)![1])} 지금 서버 판에 없어요.`} 서버 기억 모듈이 원작 판이라 답장의 작가 계획과 [호칭] 줄은 이 스위치와 상관없이 원작처럼 늘 들어가요.
        </p>
      ) : (
        <p class="field-hint">
          켜면 답장의 작가 계획과 [호칭] 줄도 원작처럼 돌아와요. 기억 모델이 조금 더 일해서 토큰이 늘 수 있어요. 방마다 따로 끄려면 설정 › 추가 기능에서 골라요. 끄면 다시 감추고, 어느 쪽이든 기록은 지우지 않아요.
        </p>
      )}
      <FullSwitch full={full} onChanged={onChanged} hint="설정 › 모든 방 공통의 같은 스위치예요." />
    </Sheet>
  );
}
