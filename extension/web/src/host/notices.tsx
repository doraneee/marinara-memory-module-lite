// Notices about the server module, shown once on 한눈에 and closed with ×: which features need this edition's server
// module, and the one command that brings the server to the same edition as this screen.
import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";
import { Icon } from "../components/Icon.tsx";
import { toast } from "../lib/store.ts";

declare const __REPO__: string;

/** What needs this edition's server module, by tab (an original server answers these routes with "not found"). */
const NEEDS_LITE: Array<[string, string]> = [
  ["한눈에", "기억과 채팅 맞춰 보기, 임베딩 지금 만들기"],
  ["이야기", "장면·챕터·큰 흐름·줄기 지우기, 날짜 직접 정하기"],
  ["사실", "소품, 사실 주제 나누기, 장소 같은 곳 찾기, 인물 찾아 채우기"],
  ["할 일", "항목 지우기"],
  ["손보기", "대사 검수(영어 말꼬리로 화자 채우기 포함), AI 정리"],
  ["백업", "사본, 임베딩 백업"],
  ["설정", "정리할 때 생각, 끝나지 않은 일을 읽는 때, 회상 목차, 방마다 회상 방식·기억 정리 연결, 기준 연도, 기억 초기화 미리 보기"],
];

/** "0.39.10-lite.2" → [0, 39, 10, 2]; an original version has no edition number (-1). */
function parts(version: string): number[] {
  const m = /^(\d+)\.(\d+)\.(\d+)/.exec(version) ?? [];
  const edition = /-lite\.(\d+)/.exec(version);
  return [Number(m[1] ?? 0), Number(m[2] ?? 0), Number(m[3] ?? 0), edition ? Number(edition[1]) : -1];
}
function compare(a: string, b: string): number {
  const x = parts(a);
  const y = parts(b);
  for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i]! < y[i]! ? -1 : 1;
  return 0;
}

/** A closed notice stays closed until what it says changes (another server or screen version). */
const DISMISS_KEY = "memory-module-lite-notice";
function dismissed(kind: string, id: string): boolean {
  try {
    return localStorage.getItem(`${DISMISS_KEY}:${kind}`) === id;
  } catch {
    return false;
  }
}
function dismiss(kind: string, id: string): void {
  try {
    localStorage.setItem(`${DISMISS_KEY}:${kind}`, id);
  } catch {
    // closed for this page only
  }
}

/** The command that puts this edition's server module on the server (the same edition as this screen). */
export function updateCommand(): string {
  return __REPO__ ? `curl -fsSL https://raw.githubusercontent.com/${__REPO__}/main/install.sh | sh` : "sh install.sh";
}

async function copy(text: string, input: HTMLInputElement | null): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast("명령어를 복사했어요.");
    return;
  } catch {
    // pages without the clipboard API (plain http): select the text and copy it the old way
  }
  if (input) {
    input.focus();
    input.select();
    input.setSelectionRange(0, text.length);
    try {
      if (document.execCommand("copy")) {
        toast("명령어를 복사했어요.");
        return;
      }
    } catch {
      // selected for copying by hand
    }
  }
  toast("복사하지 못했어요. 칸의 글을 길게 눌러 복사해 주세요.", "error");
}

function Command() {
  const cmd = updateCommand();
  const [input, setInput] = useState<HTMLInputElement | null>(null);
  return (
    <>
      <span>
        {__REPO__
          ? "서버 터미널에서 아래 한 줄을 실행하면 서버 모듈이 이 화면과 같은 판으로 바뀌어요. 도커는 어디서든, 그냥 실행·Termux는 마리나라 폴더에서 실행해요."
          : "이 확장과 같은 저장소를 서버에 받아 풀고, 그 폴더에서 아래 명령을 실행하면 서버 모듈이 이 화면과 같은 판으로 바뀌어요."}{" "}
        기억은 그대로 남아요.
      </span>
      <div class="mm-cmd">
        <input class="input" readOnly value={cmd} ref={setInput} aria-label="서버 모듈을 맞추는 명령" onFocus={(e) => (e.currentTarget as HTMLInputElement).select()} />
        <button class="btn small" onClick={() => void copy(cmd, input)}>
          <Icon name="copy" />
          복사
        </button>
      </div>
    </>
  );
}

function Notice({ kind, id, title, children }: { kind: string; id: string; title: string; children: ComponentChildren }) {
  const [gone, setGone] = useState(() => dismissed(kind, id));
  if (gone) return null;
  return (
    <div class="mem-note warn mm-notice" role="status">
      <button
        class="icon-btn mm-notice-x"
        aria-label="안내 닫기"
        title="닫기"
        onClick={() => {
          dismiss(kind, id);
          setGone(true);
        }}
      >
        <Icon name="close" />
      </button>
      <b>{title}</b>
      {children}
    </div>
  );
}

/** The server module against this screen: original edition, older or newer. Nothing when they match. */
export function ServerNotice({ server, screen }: { server: string | null | undefined; screen: string }) {
  if (!server) return null;
  const id = `${server}|${screen}`;
  if (!/-lite\.\d/.test(server)) {
    const old = compare(server, "0.39.10") < 0;
    return (
      <Notice kind="server" id={id} title={`서버 기억 모듈이 원작 판(v${server})이에요`}>
        <span>원작에 있던 기능은 그대로 쓸 수 있고, 아래 기능만 서버에 라이트판 기억 모듈이 있어야 써요.</span>
        <div class="mm-needs">
          {NEEDS_LITE.map(([tab, what]) => (
            <div key={tab}>
              <b>{tab}</b> {what}
            </div>
          ))}
        </div>
        {old && <span>서버 모듈이 원작 0.39.10보다 오래돼서, 원작에 있던 기능 가운데서도 안 되는 것이 있을 수 있어요.</span>}
        <Command />
      </Notice>
    );
  }
  const order = compare(server, screen);
  if (order === 0) return null;
  if (order < 0)
    return (
      <Notice kind="server" id={id} title={`서버 기억 모듈(v${server})이 이 화면(v${screen})보다 예전 판이에요`}>
        <span>이 화면에 새로 생긴 기능이 서버에서 안 될 수 있어요.</span>
        <Command />
      </Notice>
    );
  return (
    <Notice kind="server" id={id} title={`이 화면(v${screen})이 서버 기억 모듈(v${server})보다 예전 판이에요`}>
      <span>서버에 새로 생긴 기능이 화면에 없을 수 있어요. 마리나라 확장 관리에서 기억 서재 확장을 새로 가져와 주세요.</span>
    </Notice>
  );
}

/** The original library's extension is on as well. */
export function TwinNotice({ on }: { on: boolean }) {
  if (!on) return null;
  return (
    <Notice kind="twin" id="on" title="원래의 기억 서재 확장도 켜져 있어요">
      <span>마리나라 확장 관리에서 둘 중 하나만 켜 두세요. 기억은 서버의 같은 곳에 있어서 어느 쪽으로 보든 같아요.</span>
    </Notice>
  );
}
