// 기억 초기화: what a reset removes, a safety copy first if wanted, and the reset (the original's fresh start).
import { useEffect, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet, Toggle } from "../../components/ui.tsx";
import { lite, mm, room, running } from "./mm.ts";
import { useMem } from "./parts.tsx";
import { sw } from "./words.ts";

export interface ResetPreview {
  scenes: number;
  facts: number;
  chapters: number;
  arcs: number;
  threads: { open: number; all: number };
  edited: { scenes: number; facts: number; chapters: number; arcs: number; threads: number };
  marks: { excluded: number; pinned: number };
  conflicts: number;
  attributionRuns: number;
  selected: number;
  props?: number;
  messages: number | null;
  busy: boolean;
  connection: boolean;
  empty: boolean;
}

const n = (value: number) => value.toLocaleString("ko-KR");

export function resetLines(d: ResetPreview): string[] {
  const lines: string[] = [];
  const memory = [`장면 ${n(d.scenes)}개`, `알게 된 사실 ${n(d.facts)}개`, d.chapters ? sw`챕터 ${n(d.chapters)}개` : "", d.arcs ? `큰 흐름 ${n(d.arcs)}개` : ""].filter(Boolean);
  lines.push(memory.join(" · "));
  if (d.threads.all) lines.push(`끝나지 않은 일 ${n(d.threads.open)}개${d.threads.all > d.threads.open ? ` (끝난 일까지 ${n(d.threads.all)}개)` : ""}`);
  const e = d.edited;
  const editedAll = e.scenes + e.facts + e.chapters + e.arcs + e.threads;
  if (editedAll) {
    const parts = [e.scenes ? `장면 ${n(e.scenes)}` : "", e.facts ? `사실 ${n(e.facts)}` : "", e.chapters ? sw`챕터 ${n(e.chapters)}` : "", e.arcs ? `큰 흐름 ${n(e.arcs)}` : "", e.threads ? `장부 ${n(e.threads)}` : ""].filter(Boolean);
    lines.push(`그 가운데 직접 고친 것 ${n(editedAll)}개 (${parts.join(" · ")})`);
  }
  const marks = [d.marks.excluded ? `회상에서 뺀 표시 ${n(d.marks.excluded)}개` : "", d.marks.pinned ? `중요 표시 ${n(d.marks.pinned)}개` : ""].filter(Boolean);
  if (marks.length) lines.push(marks.join(" · "));
  if (d.conflicts) lines.push(`기록 충돌 ${n(d.conflicts)}개와 고른 답`);
  if (d.attributionRuns) lines.push(`대사 확인 기록 ${n(d.attributionRuns)}번`);
  return lines;
}

export function ResetSheet({ onClose }: { onClose: () => void }) {
  const { chatId, act, jump, info } = useMem();
  const [data, setData] = useState<ResetPreview | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [going, setGoing] = useState(false);
  const [copy, setCopy] = useState(false);
  useEffect(() => {
    let alive = true;
    mm.get<ResetPreview>(lite(chatId, "/reset")).then(
      (d) => alive && setData(d),
      (error: unknown) => alive && setFailed(error instanceof Error ? error.message : String(error)),
    );
    return () => {
      alive = false;
    };
  }, [chatId]);

  const busy = Boolean(data?.busy) || running(info);
  const blocked = !data || busy || !data.connection || going;
  const go = async () => {
    if (!data) return;
    const what = data.empty ? "기억이 아직 없어서 지울 것은 없어요." : `장면 ${n(data.scenes)}개 · 알게 된 사실 ${n(data.facts)}개를 지워요. ${copy ? "지우기 전에 지금 기억을 사본으로 남겨요." : "사본을 남기지 않아서 되돌릴 수 없어요. 되돌릴 수 있게 하려면 취소하고 '지우기 전에 사본 남기기'를 켜 주세요."}`;
    if (!(await confirm("기억을 지우고 처음부터 정리할까요?", { body: what, ok: "지우기", danger: true }))) return;
    setGoing(true);
    const ok = await act(() => mm.post(room(chatId, "/start"), { fresh: true, copy: copy && !data.empty }), "기억을 비우고 처음부터 정리를 시작했어요.", ["info", "store", "threads", "conflicts", "world", "names"]);
    setGoing(false);
    if (ok) {
      onClose();
      jump({ tab: "home" });
    }
  };

  return (
    <Sheet
      title="기억 초기화"
      onClose={onClose}
      footer={
        <div class="mem-foot">
          <span class="mem-foot-text field-hint">{going ? "기억 모델에게 확인하는 중…" : ""}</span>
          <button class="btn danger" disabled={blocked} onClick={() => void go()}>
            <Icon name="trash" />
            지우고 처음부터 정리
          </button>
        </div>
      }
    >
      <div class="mem-reset">
        <p class="field-hint mem-lead">{sw("이 방의 기억을 모두 지우고 메시지 1번부터 다시 정리해요.")}</p>
        {failed ? (
          <p class="mem-note warn">{failed}</p>
        ) : !data ? (
          <div class="loading">세는 중…</div>
        ) : (
          <>
            {busy && <p class="mem-note warn">지금 정리 중이에요. 한눈에서 멈춘 뒤에 눌러 주세요.</p>}
            {!data.connection && <p class="mem-note warn">기억 정리에 쓸 연결을 먼저 정해 주세요 (설정 › 모든 방 공통).</p>}
            <span class="field-label">지워지는 것</span>
            {data.empty ? (
              <p class="field-hint">아직 쌓인 기억이 없어요.</p>
            ) : (
              <ul class="mem-list">
                {resetLines(data).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            <span class="field-label">그대로 두는 것</span>
            <p class="field-hint">{sw("채팅 메시지, 이 방 설정, 이름 정리")}{data.selected ? `, 직접 고른 기억 ${n(data.selected)}개` : ""}{data.props ? `, 소품 ${n(data.props)}개` : ""}{sw("는 그대로예요. 숨긴 메시지 가운데 기억이 읽던 것도 계속 읽어요.")}</p>
            <span class="field-label">되돌리기</span>
            {!data.empty && (
              <Toggle
                label="지우기 전에 사본 남기기"
                hint="켜면 지금 기억을 사본으로 남기고 지워요. 백업 탭의 사본에서 '기억 초기화 직전'을 고르면 되돌릴 수 있어요. 끄면 지운 기억은 되돌릴 수 없어요."
                checked={copy}
                onChange={setCopy}
              />
            )}
            <p class="field-hint">
              사본은 저절로 남기지 않아요. 남긴 사본도 최근 것부터 열 개쯤만 남으니, 오래 간직하려면{" "}
              <button
                class="mem-inline"
                onClick={() => {
                  onClose();
                  jump({ tab: "backup" });
                }}
              >
                백업 파일
              </button>
              로 받아 두세요.
            </p>
            <span class="field-label">다시 정리</span>
            <p class="field-hint">
              {data.messages != null ? sw`메시지 ${n(data.messages)}개를` : sw("메시지를")}{sw(" 처음부터 다시 읽어요. 처음 정리할 때처럼 오래 걸리고 기억 모델을 많이 불러요. 그동안 답장에는 다시 정리된 만큼만 기억이 들어가요. 기억 모델을 바꿀 거면 먼저 설정 › 모든 방 공통 › '기억 정리에 쓸 연결'을 바꿔 주세요. 누르면 기억 모델이 답하는지 먼저 확인하고, 답하지 않으면 아무것도 지우지 않아요.")}
            </p>
          </>
        )}
      </div>
    </Sheet>
  );
}
