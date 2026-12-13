// 한눈에 › 상태: the library checklist (each step of the work in order), numbers, and memory against the chat.
import type { ComponentChildren } from "preact";
import { useEffect, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { toast } from "../../lib/store.ts";
import { AlignNote, fillWhere, gapLossText, type AlignCompare } from "./align.tsx";
import type { MmConflicts } from "./facts.tsx";
import { COPY_FIRST, deadlineLabel, lite, enc, lastMention, mm, type MmJob, type MmUsage, OLD_AFTER, room, running, saveJson, storyReach, tokensOf, connectionList } from "./mm.ts";
import { MoreButton, Section, Tag, TextField, useMem, useShown, type Jump } from "./parts.tsx";
import { ResetSheet } from "./reset.tsx";
import { SelectedSheet, type Selected } from "./chat-picks.tsx";
import { embedWords, useEmbed } from "./vectors.tsx";
import { sw } from "./words.ts";

export interface MmStatus {
  version?: string | null;
  settings?: Record<string, unknown> & { connection?: string; embedding?: { model?: string } | null };
  usage?: { today: MmUsage; week: MmUsage };
  embedding?: { mode: string; model: string | null; label: string | null; error: string | null };
  liteFull?: { on: boolean; by: string | null } | null;
}

const n = (value: number) => value.toLocaleString("ko-KR");
const JOB_SAY: Record<string, string> = { idle: "쉬는 중이에요", running: "정리하는 중이에요", done: "정리를 마쳤어요", error: "오류로 멈췄어요" };
function jobSay(job: MmJob, count: boolean, held: boolean): string {
  const state = job.state ?? "idle";
  if (held && state === "error") return "멈춰 있어요";
  const live = state === "running" || state === "error";
  const tail = [live && job.stage ? sw(job.stage) : "", count && state === "running" && job.total ? `${job.done ?? 0}/${job.total}` : ""].filter(Boolean).join(" ");
  return `${JOB_SAY[state] ?? state}${tail ? `: ${tail}` : ""}`;
}

type Tone = "ok" | "warn" | "bad" | "wait";
interface StatusLine {
  id: "on" | "model" | "scenes" | "speakers" | "embed" | "records";
  title: string;
  tone: Tone;
  state?: ComponentChildren;
  body?: ComponentChildren;
  action?: { label: string; run: () => void; disabled?: boolean; plain?: boolean } | null;
  detail?: ComponentChildren;
  forced?: boolean;
  wide?: boolean;
  holds?: boolean;
}
const SEV: Record<Tone, string> = { ok: " ok", warn: "", bad: " bad", wait: " wait" };

function StatusRow({ line, open, primary, onToggle }: { line: StatusLine; open: boolean; primary: boolean; onToggle: () => void }) {
  const toggler = Boolean(line.detail) && !line.forced;
  const shown = Boolean(line.detail) && (line.forced || open);
  const title = (
    <span class="mem-st-title">
      {line.title}
      {toggler && <Icon name={open ? "up" : "down"} />}
    </span>
  );
  const state = <span class="mem-st-state">{line.state}</span>;
  return (
    <div class="mem-st-item" data-row={line.id} data-tone={line.tone}>
      <div class={`mem-st-row${line.body ? " is-top" : ""}`}>
        <span class={`mem-sev${SEV[line.tone]}`} aria-hidden="true" />
        <div class="mem-st-main">
          {line.body ? (
            <>
              {toggler ? (
                <button class="mem-st-tap" aria-expanded={open} onClick={onToggle}>
                  {title}
                </button>
              ) : (
                title
              )}
              {line.body}
            </>
          ) : toggler ? (
            <button class="mem-st-tap" aria-expanded={open} onClick={onToggle}>
              {title}
              {state}
            </button>
          ) : (
            <>
              {title}
              {state}
            </>
          )}
        </div>
        {line.action && (
          <button class={`btn${primary ? " primary" : ""}`} disabled={line.action.disabled} onClick={line.action.run}>
            {line.action.label}
          </button>
        )}
      </div>
      {shown && <div class={`mem-st-detail${line.wide ? " wide" : ""}`}>{line.detail}</div>}
    </div>
  );
}

export function HomeTab({
  status,
  world,
  conflicts,
  dupes,
  onBackup,
}: {
  status: MmStatus | null;
  world: { trackers?: { items?: Array<{ id: string; label: string; status?: { text?: string }; inject?: string }> } } | null;
  conflicts: MmConflicts | null;
  dupes: number;
  onBackup: () => void;
}) {
  const { info, threads, act, chatId, jump, actions, clock, convo, trim, story } = useMem();
  const shown = useShown();
  const [cmp, setCmp] = useState<AlignCompare | null>(null);
  const [cmpFailed, setCmpFailed] = useState(false);
  const [cmpTick, setCmpTick] = useState(0);
  const [resetting, setResetting] = useState(false);
  const [openRow, setOpenRow] = useState<StatusLine["id"] | null>(null);
  const [conns, setConns] = useState<Array<{ id: string; name: string; model?: string }> | null>(null);
  useEffect(() => {
    let alive = true;
    void connectionList()
      .then((list) => alive && setConns(list))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);
  const embed = useEmbed();
  const working = info ? running(info) : true;
  const cmpKey = `${chatId}|${info?.liteHold?.at ?? ""}|${info?.summary?.needsRebuild ? 1 : 0}|${info?.scenes?.count ?? 0}|${info?.scenes?.coveredThrough ?? 0}|${working ? 1 : 0}|${cmpTick}`;
  useEffect(() => {
    if (working) return;
    let alive = true;
    mm.get<AlignCompare>(room(chatId, "/lite/compare"))
      .then((r) => {
        if (!alive) return;
        setCmp(r);
        setCmpFailed(false);
      })
      .catch(() => {
        if (!alive) return;
        setCmp(null);
        setCmpFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [cmpKey]);
  if (!info) return <div class="loading">펼치는 중…</div>;
  const busy = running(info);
  const job = info.job ?? {};
  const sj = info.sceneJob ?? {};
  const lt = info.summary?.lastTidy;
  const list = threads ?? [];
  const reach = storyReach(info, list);
  const open = list.filter((t) => t.status === "open" && !t.plan);
  const old = open.filter((t) => reach - lastMention(t) >= OLD_AFTER);
  const overdue = (info.deadlines ?? []).filter((d) => d.state === "overdue");
  const plans = list.filter((t) => t.status === "open" && t.plan);
  const day = Date.now() - 86_400_000;
  const autoClosed = list.filter((t) => t.status !== "open" && t.updatedAt && Date.parse(t.updatedAt) > day && !/직접/.test(t.closed?.how ?? "")).slice(0, 5);
  const health = info.health;

  const hold = info.liteHold ?? null;
  const report = cmp?.report ?? null;
  const accept = async () => {
    const ok = await confirm("지금 기억대로 이어 갈까요?", {
      body: sw("장면 · 알게 된 사실 · 장부 · 직접 고친 것은 하나도 버리지 않아요. 숨긴 메시지에는 기억 서재만 읽는 표시를 붙이고(AI 에게는 그대로 보내지 않아요), 글이 달라진 옛 메시지는 다시 읽지 않고 지금 글을 읽은 것으로 적어 둬요."),
      ok: "이어 가기",
    });
    if (!ok) return;
    let result: { matched?: boolean } | null = null;
    const done = await act(async () => {
      result = await mm.post<{ matched?: boolean }>(room(chatId, "/lite/ledger-accept"));
    });
    setCmpTick((t) => t + 1);
    if (done) toast((result as { matched?: boolean } | null)?.matched === false ? "맞출 수 있는 만큼 맞췄어요. 어긋난 곳이 남아 있고, 버린 것은 없어요." : sw("기억을 이 방의 채팅에 맞췄어요. 이어서 정리해요."));
  };
  const loss = cmp?.reread ?? null;
  const reread = async () => {
    if (!loss) return;
    const ok = await confirm("바뀐 곳부터 다시 읽을까요?", {
      body: sw`장면 ${loss.scenes}개와 알게 된 사실 ${loss.facts}개${loss.edits ? `(직접 고친 것 ${loss.edits}개 포함)` : ""}${loss.chapters ? sw`, 챕터 ${loss.chapters}개` : ""}가 사라지고, 이 방에 남아 있는 메시지는 정리 모델로 새로 읽어요.${gapLossText(loss)} ${COPY_FIRST}`,
      ok: "다시 읽기",
      danger: true,
    });
    if (!ok) return;
    await act(() => mm.post(room(chatId, "/lite/scene-reread")), "바뀐 곳부터 다시 읽기 시작했어요.");
    setCmpTick((t) => t + 1);
  };
  const redo = cmp?.redo ?? null;
  const redoList = redo ? `${redo.scenes.slice(0, 6).join(" · ")}${redo.count > 6 ? ` 외 ${redo.count - 6}개` : ""}` : "";
  const redoCalls = redo ? redo.count - redo.ooc : 0;
  const redoChanged = async () => {
    if (!redo) return;
    const ok = await confirm("바뀐 장면만 다시 읽을까요?", {
      body: sw`글이 달라진 메시지가 든 장면 ${redo.count}개(${redoList})만 지금 글로 다시 읽어요. 그 장면의 요약 · 사건 · 대사 · 알게 된 사실을 새로 적고, 다른 장면 · 사실 · 장부(끝나지 않은 일 · 약속 · 최근 생활)는 그대로예요.${redoCalls ? sw` 기억 모델을 ${redoCalls}번 불러요(안 되면 한 번 더).` : ""}${redo.edits ? ` 그 장면에서 직접 고친 것 ${redo.edits}개(장면 · 사실 · 대사의 화자)는 새로 적혀요(같은 대사의 화자는 남겨요).` : ""} 그 장면이 든 챕터는 다음 정리 때 다시 요약해요. ${COPY_FIRST}`,
      ok: "다시 읽기",
    });
    if (!ok) return;
    await act(() => mm.post(room(chatId, "/lite/scene-redo")), "바뀐 장면을 다시 읽기 시작했어요. 서재 상태의 장면 정리 줄에서 볼 수 있어요.");
    setCmpTick((t) => t + 1);
  };
  const fill = cmp?.fill ?? null;
  const fillGaps = async () => {
    if (!fill) return;
    const ok = await confirm("빈 자리로 두고 이어 갈까요?", {
      body: sw`기억은 읽었지만 이 방에는 없는 메시지 ${fill.count.toLocaleString("ko-KR")}개(${fillWhere(fill)})의 자리를 빈 자리로 둬요. 장면 · 알게 된 사실 · 장부 · 직접 고친 것은 하나도 버리지 않고, 정리 모델도 다시 쓰지 않아요. 채팅방의 메시지는 바뀌지 않아요.${fill.tail ? sw(" 뒤쪽이 빈 방에서는 마지막 메시지를 고치거나 다시 받으면 정리가 멈추고 어떻게 할지 물어봐요.") : ""} ${COPY_FIRST}`,
      ok: "빈 자리로 두기",
    });
    if (!ok) return;
    let result: { matched?: boolean; filled?: number } | null = null;
    const done = await act(async () => {
      result = await mm.post<{ matched?: boolean; filled?: number }>(room(chatId, "/lite/fill"));
    });
    setCmpTick((t) => t + 1);
    const out = result as { matched?: boolean; filled?: number } | null;
    if (done) toast(out?.matched === false ? "빈 자리를 뒀지만 어긋난 곳이 남아 있어요. 버린 것은 없어요." : sw`빈 자리 ${(out?.filled ?? fill.count).toLocaleString("ko-KR")}개를 두고 기억을 이 방의 채팅에 맞췄어요. 이어서 정리해요.`);
  };
  const stuck = Boolean(info.summary?.needsRebuild || hold);
  const apart = report?.state === "fixable" || report?.state === "broken";
  const part = report ? (report.scenes ?? report.ledger) : null;
  const tailOnly = Boolean(part && part.missingTail + part.missingHead > 0 && part.missing === part.missingTail + part.missingHead && !part.extra);
  const alignLead = !report
    ? ""
    : hold
      ? part && part.missing > 0 && !part.changed && !part.extra
        ? sw("기억이 읽은 메시지 가운데 이 방에 없는 것이 있어서 장면 정리를 멈췄어요. 버린 것은 없어요.")
        : sw("예전 메시지가 기억 서재가 읽은 것과 달라서 장면 정리를 멈췄어요. 버린 것은 없어요.")
      : info.summary?.needsRebuild
        ? sw("예전 메시지가 기억 서재가 읽은 것과 달라서 장부(끝나지 않은 일 · 약속 · 최근 생활)가 멈췄어요. 적어 둔 것은 그대로 있어요.")
        : report.state === "broken"
          ? sw("기억과 이 방의 채팅이 어긋나 있어요. 버린 것은 없어요.")
          : sw("기억과 이 방의 채팅이 조금 달라요.");
  const alignTail = !report
    ? ""
    : report.state === "same"
      ? sw("지금은 기억과 채팅이 다시 맞아요. '지금 기억대로 이어 가기'를 누르면 멈춤이 풀려요.")
      : report.state === "fixable"
        ? report.quiet
          ? sw("버리는 것 없이 맞출 수 있어요. 다음에 정리하거나 답장할 때 저절로 맞춰지고, 지금 맞추려면 아래 단추를 눌러 주세요.")
          : redo
            ? "버리는 것 없이 맞출 수 있어요. '지금 기억대로 이어 가기'는 달라진 글을 다시 읽지 않고 기억을 그대로 둬요. 달라진 글을 기억에 넣으려면 '바뀐 장면만 다시 읽기'(그 장면만)나 '바뀐 곳부터 다시 읽기'(그 장면부터 끝까지)를 골라 주세요."
            : "버리는 것 없이 맞출 수 있어요. '지금 기억대로 이어 가기'는 달라진 글을 다시 읽지 않고 기억을 그대로 둬요. 달라진 글을 기억에 넣으려면 '바뀐 곳부터 다시 읽기'를 골라 주세요."
        : report.mixed
          ? sw("받아 둔 백업이 있으면 백업 탭에서 다시 넣어 주세요. 넣을 때 이 방의 채팅에 맞춰져요.")
          : fill
            ? tailOnly
              ? sw("'빈 자리로 두고 이어 가기'를 누르면 이 방에 없는 메시지의 자리를 비워 두고, 그 장면과 사실을 그대로 가진 채 이어 가요. 채팅 전체를 가져온 방이 있다면 거기에 백업을 넣어도 돼요(원문까지 같이 있어요).")
              : sw("'빈 자리로 두고 이어 가기'를 누르면 이 방에 없는 메시지의 자리를 비워 두고, 그 장면과 사실을 그대로 가진 채 이어 가요. 지운 메시지를 기억에서도 지우려면 '바뀐 곳부터 다시 읽기'를 골라 주세요.")
            : tailOnly
              ? sw("채팅 전체를 가져온 방에 백업을 넣으면 모두 맞아요. 이 방에서 그대로 이어 가려면 '바뀐 곳부터 다시 읽기'를 골라 주세요. 이 방에 없는 메시지의 장면은 사라져요.")
              : sw("이 방에서 그대로 이어 가려면 '바뀐 곳부터 다시 읽기'를 골라 주세요. 어긋난 곳 뒤의 장면을 새로 만들어요. 메시지를 숨겨서 맞출 수 있는 곳은 숨기면 저절로 풀려요.");
  const rebuildChapters = async () => {
    if (await confirm(sw("챕터만 다시 묶을까요?"), { body: sw("장면 · 사실 · 장부는 그대로 두고 챕터와 큰 흐름만 새로 묶어요. 직접 고친 챕터 · 큰 흐름은 바뀌어요."), ok: "다시 묶기" }))
      await act(() => mm.post(room(chatId, "/chapters/rebuild")), sw("챕터를 다시 묶기 시작했어요."));
  };

  const to = (jumpTo: Jump) => () => jump(jumpTo);
  const lines: StatusLine[] = [];

  if (!info.enabled)
    lines.push({
      id: "on",
      title: "기억 쓰기",
      tone: "bad",
      state: sw("이 방은 아직 기억을 쓰지 않아요"),
      action: { label: "켜기", disabled: busy, run: () => void act(() => mm.post(room(chatId, "/enable")), sw("이 방에서 기억을 켰어요. 처음 켰다면 '이어서 정리'를 눌러 주세요."), ["info"]) },
      detail: <span class="field-hint">{sw("켜면 답장마다 장면과 장부를 저절로 정리해요. 정리한 기억은 끄더라도 그대로 남아요.")}</span>,
    });

  const globalConnId = String(status?.settings?.connection ?? "");
  const ownConnId = info.liteConnection?.room && info.liteConnection.room !== "follow" ? info.liteConnection.room : "";
  const connId = globalConnId ? ownConnId || globalConnId : "";
  const conn = connId ? (conns?.find((c) => c.id === connId) ?? null) : null;
  const noModel = Boolean(status) && (!connId || (conns !== null && !conn));
  const ownGone = Boolean(connId) && Boolean(ownConnId);
  if (noModel)
    lines.push({
      id: "model",
      title: "정리 모델",
      tone: "bad",
      state: connId ? (ownGone ? sw("이 방이 골라 둔 연결이 없어졌어요. 다시 골라 주세요") : "골라 둔 연결이 없어졌어요. 다시 골라 주세요") : "기억을 정리할 연결을 골라 주세요",
      action: { label: "고르기", run: to({ tab: "settings" }) },
      detail: (
        <span class="field-hint">
          {ownGone ? sw("설정 › 이 방의 '이 방의 기억 정리 연결'에서 다시 고르거나 '기본값 따름'으로 돌려요.") : "설정 › 모든 방 공통의 '기억 정리에 쓸 연결'에서 골라요. 장면 정리 · 대사 확인 · 회상이 그 연결의 모델을 써요."}
        </span>
      ),
    });

  const runJob = sj.state === "running" ? sj : job;
  const jobErr = Boolean((job.error && !info.summary?.needsRebuild) || (sj.error && !hold));
  const partFails = (info.organizeFails?.length ?? 0) > 0;
  const aligning = stuck || apart;
  const covered = info.scenes?.coveredThrough ?? 0;
  const start = () => void act(() => mm.post(room(chatId, "/start"), { fresh: false }), "정리를 시작했어요.");
  const alignBlock = !aligning ? null : cmp && report ? (
    <AlignNote compare={cmp} lead={alignLead}>
      <span>{alignTail}</span>
      {redo && (
        <span class="mem-align-redo">
          바뀐 장면만 다시 읽으면 장면 {redo.count}개({redoList})만 새로 적어요. 다른 장면과 사실은 그대로예요.
        </span>
      )}
      {loss && loss.scenes > 0 && (
        <span class="mem-align-loss">
          바뀐 곳부터 다시 읽으면 장면 {loss.scenes}개와 알게 된 사실 {loss.facts}개{loss.edits ? `(직접 고친 것 ${loss.edits}개 포함)` : ""}가 사라지고 새로 만들어져요.
          {gapLossText(loss)}
        </span>
      )}
      {stuck && report.state !== "same" && !tailOnly && <span>{sw("멈춰 있는 동안에도 답장에는 지금 기억이 그대로 들어가요.")}</span>}
      <div class="btn-row">
        {(cmp.canAccept || (stuck && report.state === "same")) && (
          <button class="btn small primary" disabled={busy} onClick={() => void accept()}>
            지금 기억대로 이어 가기
          </button>
        )}
        {redo && cmp.canAccept && (
          <button class="btn small" disabled={busy} onClick={() => void redoChanged()}>
            바뀐 장면만 다시 읽기
          </button>
        )}
        {fill && !cmp.canAccept && (
          <button class="btn small primary" disabled={busy} onClick={() => void fillGaps()}>
            빈 자리로 두고 이어 가기
          </button>
        )}
        {loss && loss.scenes > 0 && (
          <button class="btn small" disabled={busy} onClick={() => void reread()}>
            바뀐 곳부터 다시 읽기
          </button>
        )}
        {(report.mixed > 0 || (tailOnly && !fill)) && (
          <button class="btn small ghost" onClick={onBackup}>
            백업 탭으로
          </button>
        )}
      </div>
    </AlignNote>
  ) : (
    <div class="mem-note warn">
      <span>{sw("예전 메시지가 기억 서재가 읽은 것과 달라서 정리를 멈췄어요. 버린 것은 없어요.")}</span>
      {busy ? (
        <span>정리가 끝나면 어디가 어긋났는지 보여 줄게요.</span>
      ) : cmpFailed ? (
        <>
          <span>어디가 어긋났는지 살펴보지 못했어요. '지금 기억대로 이어 가기'는 버리지 않고 맞출 수 있는 것만 맞춰요.</span>
          <div class="btn-row">
            <button class="btn small primary" disabled={busy} onClick={() => void accept()}>
              지금 기억대로 이어 가기
            </button>
          </div>
        </>
      ) : (
        <span>어디가 어긋났는지 살펴보는 중이에요…</span>
      )}
    </div>
  );
  const ledgerSay = jobSay(job, true, Boolean(info.summary?.needsRebuild));
  const sceneSay = jobSay(sj, false, Boolean(hold));
  const jobWords = ledgerSay === sceneSay ? `장부와 장면 모두 ${ledgerSay}.` : `장부는 ${ledgerSay}. 장면은 ${sceneSay}.`;
  const sceneDetail = (
    <>
      <span class="field-hint">
        {jobWords}
        {/* 분량이 덜 쌓여 이번에는 읽지 않고 모아 둔 것 */}
        {job.state !== "running" && job.liteWait ? sw` 새 메시지 ${job.liteWait.messages}개는 더 쌓이면 같이 읽어요.` : ""}
      </span>
      {lt && (
        <span class="field-hint">
          마지막 장부 점검에서 닫음 {lt.closed}
          {lt.feelingsResolved != null ? ` (풀린 감정 ${lt.feelingsResolved})` : ""}, 합침 {lt.merged}
          {lt.updated ? `, 지금 상황 고침 ${lt.updated}` : ""}
          {/* 오래된 일은 AI 가 다시 묻지 않는다 (서재 상태의 '손볼 기록' › '오래된 일'에서 직접 본다). 다시 켠 서버(LITE_MEMORY_OLD_ITEM_REVIEW=1)에서만 미룬 수가 온다 */}
          {lt.oldWaiting ? `, 오래 그대로라 미룬 확인 ${lt.oldWaiting}` : ""}
        </span>
      )}
      {job.error && !info.summary?.needsRebuild && <p class="mem-note warn">{sw(job.error)}</p>}
      {sj.error && !hold && <p class="mem-note warn">{sw(sj.error)}</p>}
      {/* 묶기 · 합치기 · 대사 확인이 기억 모델의 답을 받지 못한 까닭 (원본은 서버 기록에만 남기고 다음 정리 때 다시 한다) */}
      {(info.organizeFails ?? []).map((f) => (
        <p key={f.what} class="mem-note warn">
          {sw(f.what)}에 실패했어요{f.target || f.count > 1 ? ` (${[f.target, f.count > 1 ? `잇달아 ${f.count}번` : ""].filter(Boolean).join(", ")})` : ""}: {f.error ? `${f.error}${/[.!?。]$/.test(f.error) ? "" : "."}` : "까닭을 받지 못했어요."}{" "}
          {f.what === "대사 확인"
            ? "화자를 확인하지 못한 대사는 그대로 있고, 다음 정리 때 다시 물어요."
            : f.what === "바뀐 장면 다시 읽기"
              ? "그 장면은 예전에 정리한 그대로예요. 위에서 다시 누르거나 다른 길을 골라 주세요."
              : "장면은 그대로 있고, 다음 정리 때 다시 해 봐요."}
          {f.count > 1 ? " 같은 곳에서 계속 안 되면 설정의 '기억 정리에 쓸 연결'을 확인해 주세요." : ""}
        </p>
      ))}
      <div class="btn-row">
        <button class="btn small" disabled={busy} onClick={() => void act(() => mm.post(room(chatId, "/tidy")), "장부 점검을 시작했어요.")}>
          장부 점검
        </button>
        {(info.scenes?.chapters ?? 0) > 0 && (
          <button class="btn small" disabled={busy} onClick={() => void rebuildChapters()}>
            {sw("챕터만 다시 묶기")}
          </button>
        )}
        <button class="btn small danger" disabled={busy} onClick={() => setResetting(true)}>
          기억 초기화
        </button>
      </div>
      {/* 단추마다 한 줄. 기억 초기화의 사본은 누르면 나오는 판이 맡는다 (설정 › 이 방의 안내와 같은 말) */}
      <span class="field-hint">{sw("'이어서 정리'는 밀린 정리(모아 둔 새 메시지도)를 바로 해요.")}</span>
      <span class="field-hint">'장부 점검'은 끝난 일을 닫고 겹친 일을 합쳐요. 오래 그대로인 일은 아래 '손볼 기록'의 '오래된 일'에서 직접 보고 닫아요.</span>
      <span class="field-hint">{sw("'기억 초기화'는 이 방의 기억을 모두 지우고 메시지 1번부터 다시 정리해요. 누르면 무엇이 지워지는지 먼저 보여 주고, 지우기 전에 사본을 남길지 고를 수 있어요.")}</span>
    </>
  );
  const coveredWords = covered ? sw`메시지 ${n(covered)}번까지 정리했어요` : "아직 정리한 장면이 없어요";
  const scenes: StatusLine = { id: "scenes", title: "장면 정리", tone: "ok", detail: sceneDetail };
  if (busy) {
    scenes.state = (
      <>
        정리하는 중이에요{runJob.stage ? `: ${sw(runJob.stage)}` : ""}
        {runJob.total ? ` ${runJob.done ?? 0}/${runJob.total}` : ""}
      </>
    );
    scenes.action = { label: "멈추기", run: () => void act(() => mm.post(room(chatId, "/stop")), "멈추는 중이에요.") };
  } else if (aligning) {
    scenes.tone = stuck ? "bad" : "warn";
    scenes.state = stuck ? sw("멈췄어요. 기억과 채팅이 어긋나 있어요") : sw("기억과 채팅이 조금 달라요");
    scenes.action = { label: "이어서 정리", run: start, plain: true, disabled: !info.enabled || noModel };
  } else if (!info.enabled || noModel) {
    scenes.tone = "wait";
    scenes.state = !info.enabled && noModel ? "위 두 가지를 정하면 시작해요" : !info.enabled ? (covered ? sw`메시지 ${n(covered)}번까지 정리했어요. 지금은 꺼져 있어요` : "기억 쓰기를 켜면 시작해요") : "정리 모델을 고르면 시작해요";
    scenes.action = { label: "이어서 정리", run: start, disabled: true };
  } else if (jobErr || partFails) {
    scenes.tone = jobErr ? "bad" : "warn";
    scenes.state = jobErr ? "정리가 오류로 멈췄어요" : "정리하다 안 된 일이 있어요";
    scenes.forced = true;
    scenes.action = { label: "이어서 정리", run: start };
  } else {
    scenes.tone = covered ? "ok" : "wait";
    scenes.state = coveredWords;
    scenes.action = { label: "이어서 정리", run: start };
  }
  if (aligning) {
    scenes.forced = true;
    scenes.wide = true;
    scenes.holds = !busy;
    scenes.detail = (
      <>
        {alignBlock}
        <div class="mem-st-inner">{sceneDetail}</div>
      </>
    );
  }
  lines.push(scenes);

  if (!convo) {
    const gaps = info.speakerGaps ?? null;
    const review = to({ tab: "quotes" });
    const log = (info.attributionRuns ?? 0) > 0 || (sj.attributionDiagnostics?.length ?? 0) > 0 ? <AttributionLog /> : null;
    const reviewRow = (
      <div class="btn-row">
        <button class="btn small" onClick={review}>
          대사 검수 열기
        </button>
      </div>
    );
    if (!gaps) lines.push({ id: "speakers", title: "대사의 화자", tone: "wait", state: sw("장면을 정리하면 보여요"), detail: log ?? undefined });
    else if (!gaps.pair)
      lines.push({
        id: "speakers",
        title: "대사의 화자",
        tone: "wait",
        state: "대사 검수에서 훑어볼 수 있어요",
        action: { label: "대사 검수", run: review },
        detail: (
          <>
            <span class="field-hint">{sw("이 방의 대사만 모아 누가 한 말로 적혀 있는지 보고, 틀린 줄을 눌러 고쳐요. 손보기 › 대사 검수에 있어요.")}</span>
            {log}
          </>
        ),
      });
    else {
      const blank = gaps.open + gaps.asked;
      const missed = gaps.missed ?? 0;
      const checkMode = info.attributionCheck?.mode ?? "rules";
      const asksAi = checkMode !== "rules" && checkMode !== "off";
      const fillCalls = `기억 모델을 ${n(Math.ceil(gaps.open / 16))}번쯤 불러요(답이 모자란 줄은 한 번 더 물어서, 많으면 그 두 배)`;
      const fillBlanks = async () => {
        if (!(await confirm("화자가 빈 대사를 AI로 채울까요?", { body: `아직 묻지 않은 ${n(gaps.open)}줄을 앞뒤 흐름으로 가려 달라고 ${fillCalls}. ${COPY_FIRST}`, ok: "채우기" }))) return;
        await act(() => mm.post(lite(chatId, "/speakers/recheck"), {}), "화자가 비어 있는 대사를 다시 확인하기 시작했어요.", ["info"]);
      };
      lines.push({
        id: "speakers",
        title: "대사의 화자",
        tone: blank ? "warn" : "ok",
        state: gaps.open ? `화자가 빈 대사가 ${n(blank)}줄 있어요` : gaps.asked ? `AI가 가리지 못한 대사가 ${n(gaps.asked)}줄 있어요` : "화자가 빈 대사가 없어요",
        action:
          gaps.open && asksAi
            ? { label: "AI로 채우기", disabled: busy, run: () => void fillBlanks() }
            : blank
              ? { label: "대사 검수", run: review }
              : null,
        detail: (
          <>
            {gaps.open > 0 && !asksAi && (
              <>
                <span class="field-hint">
                  {sw(`이 방은 대사 확인 방식이 ${checkMode === "off" ? "'끄기'라" : "'내장 지침대로'라서"} 화자가 빈 대사를 기억 모델에게 묻지 않아요. 답장에는 말한 사람 없이 들어가고, 대사 검수에서 직접 채울 수 있어요.`)}
                </span>
                {checkMode === "rules" && <span class="field-hint">두 사람이 주고받는 대사는 규칙이 채워요(이름이나 호칭으로 부른 줄 · 한 사람의 이름이 나온 줄 · 대사만 이어지는 문단). 남은 줄은 앞뒤가 맞지 않거나, 다른 사람이 있던 자리예요.</span>}
                {checkMode === "rules" && <span class="field-hint">{sw(`대사 검수의 'AI로 대사 채우기(유료)'를 누르면 이번 한 번만 화자가 빈 대사를 기억 모델에게 물어요(${n(Math.ceil(gaps.open / 16))}번쯤).`)}</span>}
                <span class="field-hint">{sw("늘 AI로 채우려면 설정 › 이 방의 '이 방의 대사 확인 방식'을 'AI에게 묻기'로 바꿔 주세요. 그 뒤로는 장면을 정리할 때마다 규칙으로 못 가린 대사를 기억 모델에게 물어요.")}</span>
                <div class="btn-row">
                  <button class="btn small" onClick={to({ tab: "settings" })}>
                    설정 열기
                  </button>
                </div>
              </>
            )}
            {gaps.open > 0 && asksAi && (
              <span class="field-hint">
                {gaps.asked > 0 ? `이 가운데 ${n(gaps.open)}줄은 아직 기억 모델에게 묻지 않았어요.` : "아직 기억 모델에게 묻지 않은 대사예요."} 'AI로 채우기'를 누르면 앞뒤 흐름으로 가려 달라고 {fillCalls}. {COPY_FIRST}
              </span>
            )}
            {missed > 0 && (
              <span class="field-hint">
                이 가운데 {n(missed)}줄은 지난번에 기억 모델이 쓸 수 있는 답을 주지 않았어요(연결이 끊겼거나, 답이 잘렸거나, 모델이 그 대목에 답하지 않았을 수 있어요). 다시 누르면 한 번 더 묻고, 그래도 그대로면 기억 정리에 쓰는 모델을 바꿔서 눌러 보세요.
              </span>
            )}
            {gaps.asked > 0 && (
              <span class="field-hint">
                기억 모델에게 물었지만 누가 한 말인지 가리지 못한 대사가 {n(gaps.asked)}{sw("줄 있어요. 답장에는 말한 사람 없이 들어가고, 손보기 › 대사 검수에서 모아 보고 직접 채울 수 있어요.")}
              </span>
            )}
            <span class="field-hint">채워진 화자가 맞는지는 손보기 › 대사 검수에서 대사만 모아 훑어볼 수 있어요.</span>
            {/* 줄 끝의 단추가 이미 '대사 검수'면 같은 단추를 또 두지 않는다 */}
            {(asksAi ? gaps.open > 0 || !gaps.asked : !blank) && reviewRow}
            {log}
          </>
        ),
      });
    }
  }

  {
    const ev = embed.view;
    const settingsLink = (
      <div class="btn-row">
        <button class="btn small" onClick={to({ tab: "settings" })}>
          임베딩 설정 열기
        </button>
      </div>
    );
    if (!ev) lines.push({ id: "embed", title: "임베딩", tone: "wait", state: embed.failed ? "얼마나 있는지 읽지 못했어요" : "세는 중…" });
    else if (!ev.on)
      lines.push({
        id: "embed",
        title: "임베딩",
        tone: "wait",
        state: "뜻으로 찾기를 꺼 뒀어요",
        action: { label: "설정", run: to({ tab: "settings" }) },
        detail: <span class="field-hint">말을 바꿔 물어도 비슷한 지난 장면을 찾는 기능이에요. 꺼 두면 낱말로만 찾아요. 설정 › 뜻으로 찾기 (임베딩)에서 켜요.</span>,
      });
    else if (!ev.model)
      lines.push({
        id: "embed",
        title: "임베딩",
        tone: "warn",
        state: "모델이 없어요. 없어도 기억은 돌아요",
        action: { label: "설정", run: to({ tab: "settings" }), plain: true },
        detail: <span class="field-hint">{status?.embedding?.error || "임베딩 모델을 찾지 못했어요. 연결 화면의 계정에 임베딩 모델을 넣거나 설정 › 뜻으로 찾기 (임베딩)에서 직접 적어 주세요."} 임베딩이 없으면 지난 장면을 낱말로만 찾아요.</span>,
      });
    else {
      const total = ev.total ?? 0;
      const left = ev.left ?? 0;
      const ejob = ev.job;
      const on = ejob?.state === "running";
      const failedJob = ejob?.state === "failed";
      const indexError = info.vectors?.error ?? null;
      const make = { label: "임베딩하기", disabled: embed.doing || embed.tidying || !left, run: () => void embed.start() };
      lines.push({
        id: "embed",
        title: "임베딩",
        tone: on ? "ok" : failedJob ? "bad" : !total ? "wait" : left ? (ev.manual || indexError ? "warn" : "ok") : "ok",
        state: on
          ? `${n(total - left)}/${n(total)}개 만드는 중이에요`
          : failedJob
            ? "임베딩이 멈췄어요"
            : !total
              ? sw("아직 임베딩할 장면이 없어요")
              : left
                ? ev.manual
                  ? left === total
                    ? `조각 ${n(total)}개를 아직 만들지 않았어요`
                    : `${n(total)}개 중 ${n(left)}개가 없어요`
                  : `${n(left)}개는 다음 정리 때 만들어요`
                : `조각 ${n(total)}개가 모두 있어요`,
        action: on ? { label: "임베딩 멈추기", run: () => void embed.stop() } : left ? make : null,
        forced: failedJob,
        detail: (
          <>
            <span class="field-hint">{embedWords(ev, true)}</span>
            {failedJob && ejob?.error && <p class="mem-note warn">임베딩이 멈췄어요. {ejob.error}</p>}
            {indexError && !failedJob && <p class="mem-note warn">최근 색인 실패: {indexError}</p>}
            {!on && embed.tidying && left > 0 && <span class="field-hint">정리하는 중에는 누를 수 없어요. 정리가 끝난 뒤에 눌러 주세요.</span>}
            <span class="field-hint">
              {ev.manual
                ? "지금은 '임베딩하기'를 누를 때만 만들어요. 저절로 만들게 하려면 설정 › 뜻으로 찾기 (임베딩)에서 '임베딩은 누를 때만 만들기'를 꺼요."
                : "서재를 고친 뒤에 한 번에 만들려면 설정 › 뜻으로 찾기 (임베딩)에서 '임베딩은 누를 때만 만들기'를 켜요."}
            </span>
            {settingsLink}
          </>
        ),
      });
    }
  }

  {
    const chips: Array<{ key: string; label: string; to: Jump; why: string; soft?: boolean }> = [];
    const apartFacts = conflicts?.open ?? 0;
    if (apartFacts > 0) chips.push({ key: "conflicts", label: `충돌 ${n(apartFacts)}`, to: { tab: "facts" }, why: "충돌: 같은 사람 · 대상의 기록 가운데 서로 어긋나 보이는 것이에요. 사실 › 인물의 '서로 다른 기록'에서 어느 쪽을 남길지 답해요." });
    if (old.length > 0) chips.push({ key: "old", label: `오래된 일 ${n(old.length)}`, to: { tab: "ledger" }, why: sw`오래된 일: 메시지가 ${OLD_AFTER}개 넘게 쌓이도록 말이 없는 끝나지 않은 일이에요. 끝났는지 보고 골라서 닫아요.` });
    if (overdue.length > 0)
      chips.push({
        key: "overdue",
        label: `지난 기한 ${n(overdue.length)}`,
        to: { tab: "promises" },
        why: `지난 기한: ${overdue
          .slice(0, 2)
          .map((d) => shown(d.title))
          .join(", ")}${overdue.length > 2 ? ` 외 ${overdue.length - 2}개` : ""}`,
      });
    if (dupes > 0) chips.push({ key: "names", label: `겹친 이름 ${n(dupes)}`, to: { tab: "names" }, why: "겹친 이름: 같은 사람이 다른 이름으로 따로 저장되었을 수 있어요. 손보기 › 이름 정리에서 한 사람으로 모아요." });
    if (plans.length > 0)
      chips.push({
        key: "plans",
        label: `작가 계획 ${n(plans.length)}`,
        to: { tab: "ledger" },
        soft: true,
        why: `작가 계획: ${trim ? sw("쓰지 않기로 해서 답장에 넣지 않아요. 필요 없으면 닫거나 지워 주세요.") : sw("이야기에서 이미 드러난 계획이 있으면 닫아 주세요(답장에 '인물들은 모름'으로 계속 들어가요).")}`,
      });
    lines.push({
      id: "records",
      title: "손볼 기록",
      tone: chips.some((c) => !c.soft) ? "warn" : "ok",
      state: chips.length ? undefined : "지금은 없어요",
      body: chips.length ? (
        <div class="mem-st-chips">
          {chips.map((c) => (
            <button key={c.key} class="mem-st-chip" data-chip={c.key} onClick={to(c.to)}>
              {c.label}
            </button>
          ))}
        </div>
      ) : undefined,
      detail: chips.length ? (
        <>
          {chips.map((c) => (
            <span key={c.key} class="field-hint">
              {c.why}
            </span>
          ))}
        </>
      ) : undefined,
    });
  }

  const needs = lines.filter((l) => l.tone === "bad" || l.tone === "warn");
  const noEmbedModel = Boolean(embed.view?.on && !embed.view.model);
  const choosing = needs.length > 0 && needs.every((l) => l.id === "on" || l.id === "model" || (l.id === "embed" && noEmbedModel));
  const fresh = !covered && !(info.scenes?.count ?? 0);
  const pressable = (l: StatusLine) => Boolean(l.action && !l.action.disabled && !l.action.plain);
  const held = needs.findIndex((l) => l.holds);
  const primaryId = (held < 0 ? needs : needs.slice(0, held)).find(pressable)?.id ?? (held < 0 && fresh && !busy && pressable(scenes) ? "scenes" : null);
  const connName = conn ? (conn.model ? `${conn.name} (${conn.model})` : conn.name) : "";

  return (
    <>
      {(health?.broken ?? []).map((b) => (
        <p key={b.file} class="mem-note" role="alert">
          <span>
            기억 파일 {b.file}을(를) {b.reason === "version" ? `이 판의 기억 서재가 모르는 형식이라(${b.error})` : "읽지 못해서"} 덮어쓰지 않도록 이 파일의 저장과 정리를 멈췄어요.{b.backup ? ` 원래 파일 사본: ${b.backup}` : ""}
          </span>
        </p>
      ))}
      {(health?.failed?.length ?? 0) > 0 && <p class="mem-note">기억 서재의 일부 기능({health!.failed!.join(", ")})이 꺼져 있어요. 마리나라는 그대로 돌아요.</p>}
      {/* 소설의 서재가 채팅의 서재와 다른 점 한 줄 */}
      {story && (
        <p class="field-hint mem-lead">
          소설의 기억 서재예요. 챕터 하나를 글 한 편으로 읽어 장면으로 정리해요. 전문으로 보내는 마지막 챕터들(이야기 설정의 '전문 유지')은 아직 읽지 않고, 그 앞 챕터부터 기억이 맡아요. 다음 챕터를 쓸 때 '지난 챕터
          요약' 자리에 이 기억이 들어가고, 기억이 읽은 챕터의 요약은 보내지 않아요.
        </p>
      )}
      <section class="mem-panel mem-st" aria-label="서재 상태">
        <div class="mem-panel-h">
          <b>서재 상태</b>
          <Tag tone={needs.length ? "warn" : busy ? "ink" : fresh ? undefined : "ok"}>{needs.length ? `${choosing ? "정할 것" : "손볼 것"} ${needs.length}` : busy ? "정리하는 중" : fresh ? "아직 정리 전" : "모두 좋아요"}</Tag>
        </div>
        {lines.map((line) => (
          <StatusRow key={line.id} line={line} open={openRow === line.id} primary={primaryId === line.id} onToggle={() => setOpenRow(openRow === line.id ? null : line.id)} />
        ))}
        {connName && !noModel && (
          <div class="mem-st-foot">
            <span>
              정리 모델: {connName}
              {/* 긴 이름 뒤에서 '(이 방' / '만)'으로 끊기지 않게 한 덩어리로 */}
              {ownConnId ? <span class="mem-nowrap"> {sw("(이 방만)")}</span> : null}
            </span>
            <button class="mem-inline" onClick={to({ tab: "settings" })}>
              설정 ›
            </button>
          </div>
        )}
      </section>
      {resetting && <ResetSheet onClose={() => setResetting(false)} />}
      {(cmp?.report?.chat.gaps ?? 0) > 0 && !(stuck || apart) && (
        <p class="field-hint mem-gaps">
          {sw("이 방에는 빈 자리가 ")}{cmp!.report!.chat.gaps!.toLocaleString("ko-KR")}{sw("개 있어요. 기억은 읽었지만 이 방에는 없는 메시지의 자리예요. 기억 서재의 메시지 번호는 빈 자리까지 세요.")}
        </p>
      )}
      <div class="mem-stats">
        <button class="mem-stat" onClick={() => jump({ tab: "scenes" })}>
          <b>{info.scenes?.count ?? 0}</b>
          <span>장면</span>
          {/* 채팅 방은 번호만 (네 자리 수의 '메시지 1,204번까지'는 자리를 넘친다. 무엇의 번호인지는 바로 위 장면 정리 줄이 말한다). 소설은 '챕터 12번까지' 그대로 */}
          <small>{info.scenes?.coveredThrough ? (story ? sw`메시지 ${info.scenes.coveredThrough}번까지` : `${n(info.scenes.coveredThrough)}번까지`) : "아직 정리 전"}</small>
        </button>
        {(info.scenes?.chapters ?? 0) > 0 && (
          <button class="mem-stat" onClick={() => jump({ tab: "scenes" })}>
            <b>{info.scenes!.chapters}</b>
            <span>{sw("챕터")}</span>
          </button>
        )}
        <button class="mem-stat" onClick={() => jump({ tab: "facts" })}>
          <b>{info.scenes?.facts ?? 0}</b>
          <span>알게 된 것</span>
        </button>
        <button class="mem-stat" onClick={() => jump({ tab: "ledger" })}>
          <b>{info.threadStats?.open ?? open.length}</b>
          <span>끝나지 않은 일</span>
        </button>
        {/* 누르면 주입 확인으로 (기억 비용 · 이번 답장에 떠오른 장면이 거기 있다) */}
        <button class="mem-stat" onClick={() => jump({ tab: "inject" })}>
          <b>{tokensOf(info.rendered).toLocaleString()}</b>
          <span>넣는 기억</span>
          <small>대략 토큰</small>
        </button>
      </div>

      {(info.selectedCount ?? 0) > 0 && <SelectedMemories />}

      {(world?.trackers?.items?.length ?? 0) > 0 && (
        <Section title="세고 있는 것" hint={`고치기와 더하기는 사실 › ${convo ? "물건·트래커" : "상태·장소·물건"}에서 해요.`}>
          <div class="mem-tiles">
            {world!.trackers!.items!.map((it) => (
              <div key={it.id} class="mem-tile">
                <small>{shown(it.label)}</small>
                <b>{it.status?.text ?? ""}</b>
                {it.inject && it.inject !== "off" && <small>{sw("답장에 넣음")}</small>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {(actions.length > 0 || autoClosed.length > 0) && (
        <Section title="최근 바뀐 것">
          {actions.map((a, i) => (
            <div key={i} class="mem-recent">
              <small>{`${String(a.at.getHours()).padStart(2, "0")}:${String(a.at.getMinutes()).padStart(2, "0")}`}</small>
              <span>{a.text}</span>
              {a.undo && (
                <button
                  class="btn small ghost"
                  onClick={() =>
                    void act(async () => {
                      await a.undo!();
                      a.undo = null;
                      a.text += " (되돌림)";
                    }, "되돌렸어요.", ["threads", "info"])
                  }
                >
                  되돌리기
                </button>
              )}
            </div>
          ))}
          {autoClosed.map((t) => (
            <div key={t.id} class="mem-recent">
              <small>저절로</small>
              <span>
                {t.id} {shown(t.title)} 닫힘: {shown(t.closed?.how ?? "")}
              </span>
              <button class="btn small ghost" onClick={() => void act(() => mm.post(room(chatId, `/threads/${enc(t.id)}/reopen`)), `${t.id} 항목을 다시 열었어요.`, ["threads", "info"])}>
                다시 열기
              </button>
            </div>
          ))}
        </Section>
      )}

      {(info.deadlines?.length ?? 0) > 0 && (
        <Section title="기한" tools={info.storyDate ? <Tag>{clock === "real" ? "오늘" : "작중 오늘"} {info.storyDate}</Tag> : undefined} hint={sw("기한이 가까운 것부터 답장마다 들어가요. 기한이 지나고 메시지 50개 동안 말이 없으면 '보관 중'이 되어 관련 이야기가 나올 때만 들어가요.")}>
          {info.deadlines!.map((d) => (
            <div key={d.id} class="mem-prow">
              <span class={d.state === "ahead" || d.state === "unknown" ? "mem-tag" : "mem-badge"}>{deadlineLabel(d)}</span>
              <span class="mem-prow-text">
                <b>{shown(d.title)}</b>
                <small class="field-hint">
                  {" "}
                  {d.id}, {d.date}
                  {d.time ? ` ${d.time}` : ""}
                  {d.who ? `, ${d.who}` : ""}
                </small>
              </span>
              <MoreButton label={`${d.id} 약속 보기`} onClick={() => jump({ tab: "promises", thread: d.id })} />
            </div>
          ))}
        </Section>
      )}
    </>
  );
}

function SelectedMemories() {
  const { info, act, chatId } = useMem();
  const [list, setList] = useState<Selected[] | null>(null);
  const [edit, setEdit] = useState<Selected | null>(null);
  const load = () =>
    void mm
      .get<{ items: Selected[] }>(room(chatId, "/selected-memories"))
      .then((r) => setList(r.items))
      .catch(() => setList([]));
  useEffect(load, [chatId, JSON.stringify(info?.selectedStamp ?? null)]);
  return (
    <Section title="직접 고른 기억" count={info?.selectedCount} hint={sw("채팅 글을 길게 눌러 고른 뒤 '기억으로 정리'한 거예요. 관련된 이야기가 나오면 원문과 함께 참고해요.")}>
      {!list && <span class="field-hint">펼치는 중…</span>}
      {list?.map((x) => (
        <div key={x.id} class="mem-thread">
          <div class="mem-card-main">
            <b class="mem-title">
              {x.title}
              {x.stale ? " (원문 바뀜)" : ""}
            </b>
            <span class="mem-sum">{x.summary}</span>
          </div>
          <MoreButton label={`${x.title} 고치기`} onClick={() => setEdit(x)} />
        </div>
      ))}
      {edit && (
        <SelectedSheet
          item={edit}
          onClose={() => setEdit(null)}
          onSave={async (title, summary) => {
            const ok = await act(() => mm.post(lite(chatId, `/selected-memory/${enc(edit.id)}`), { title, summary }), "직접 고른 기억을 고쳤어요.", ["info"]);
            if (ok) {
              setEdit(null);
              load();
            }
          }}
          onRemove={async () => {
            if (!(await confirm("고른 기억을 지울까요?", { ok: "지우기", danger: true }))) return;
            if (await act(() => mm.del(room(chatId, `/selected-memory/${enc(edit.id)}`)), "고른 기억을 지웠어요.", ["info"])) {
              setEdit(null);
              load();
            }
          }}
        />
      )}
    </Section>
  );
}

const WORDS: Record<string, string> = {
  agree: "두 판단 일치", "one-proven": "한 판단만 근거 확인", "single-answer": "한 판단만 받음", disagree: "두 판단이 다름", reask: "다시 물어 확인",
  "no-proven-speaker": "근거 있는 화자 없음", vocative: "대사 안에서 불린 사람을 화자로 답함", kept: "기존 값 유지", "kept-disagree": "판단이 달라 기존 값 유지",
  "cleared-vocative": "불린 사람이 화자로 저장되어 지움", "cleared-narration": "옆 서술과 맞지 않아 지움", narration: "옆 서술이 가리킨 화자", sender: "메시지 작성자",
  manual: "직접 고친 대사라 건너뜀", "changed-during-check": "확인 중 바뀌어 건너뜀", malformed: "응답 형식 오류", unanswered: "응답 없음",
  "message-missing": "원문 메시지 없음", "message-changed": "원문 메시지가 바뀜", "pointer-mismatch": "원문 위치가 맞지 않음",
  "vocative-speaker": "불린 사람이 화자", "narration-speaker": "옆 서술과 다른 화자", "narration-fill": "옆 서술로 화자 채움", "story-pronoun": "말꼬리의 he · she로 화자 채움", "story-paragraph": "같은 문단의 말꼬리로 화자 채움", "relay-listener": "전해 달라는 제3자를 상대에서 뺌",
  "self-listener": "화자가 상대에 포함", "vocative-listener": "불린 사람을 상대로", reply: "앞 대사에 대한 대답", "narration-conflict": "옆 서술과 다른 화자",
  "role-name": "옆 서술의 역할을 장면에서 이름으로 확인", "evidence-missing": "근거가 원문에 없음", "evidence-in-quote": "근거가 대사 안에만 있음", "evidence-unanchored": "근거에 화자 이름이나 역할이 없음", "role-unresolved": "역할의 이름을 원문에서 못 찾음",
  "unknown-name": "모르는 이름", label: "화자 표기", evidence: "서술 근거", "pair-context": "두 사람의 방: 문맥으로 가린 화자", blank: "비움", applied: "저장", unchanged: "그대로", skipped: "건너뜀",
  "single-clean": "한 번 확인 (문제 없음)", "swapped-reversed": "화자와 상대가 뒤바뀌어 바로잡음", "cleared-reversed": "두 판단 모두 저장된 화자를 상대로 봐서 지움",
  "cleared-label": "화자 표기가 서술과 맞지 않아 지움", "label-contradicted": "화자 표기가 옆 서술과 맞지 않음", "kept-listener": "두 판단이 같은 기존 상대 유지",
  "agreed-listener": "두 판단이 같은 상대 추가", "reversed-listener": "저장됐던 화자를 상대로", "title-listener": "호칭으로 불린 사람을 상대로", "address-book": "호칭 사전의 부르는 말로 불린 사람을 상대로",
  settled: "규칙으로 확정", "settled-label": "규칙으로 확정 (화자 표기)", "settled-narration": "규칙으로 확정 (옆 서술)", "settled-sender": "규칙으로 확정 (메시지 작성자)",
  "differs-from-stored": "저장 값과 다른 판단", "listener-differs": "상대가 저장 값과 다름", "listener-rejected": "상대 근거 부족", role: "역할로만 나온 화자",
  "listener-evidence": "상대 근거가 원문에 없음", "listener-relay": "전해 달라는 제3자", "listener-unknown-name": "모르는 상대 이름",
  "kept-agreed": "두 판단과 부른 상대가 맞아 기존 값 유지", "empty-speaker": "저장된 화자가 없음", relocated: "원문 위치를 고침", "pointer-updated": "같은 메시지에서 대사를 찾아 위치를 고침",
  "turn-vocative": "두 사람의 방: 이름을 부르지 않은 쪽이 화자", "turn-flow": "두 사람의 방: 주고받는 흐름으로 화자 채움", "turn-cleared": "주고받는 흐름이 바뀌어 도로 비움",
  "turn-named": "두 사람의 방: 대사에 이름이 나오지 않은 쪽이 화자",
};
const word = (code: unknown) =>
  String(code ?? "")
    .split(",")
    .filter(Boolean)
    .map((c) => sw(WORDS[c] ?? c))
    .join(", ");
const MODE_LABEL: Record<string, string> = { off: "끄기", rules: "내장 지침대로", default: "AI에게 묻기", thorough: "꼼꼼히", once: "AI로 한 번 채움" };

/* eslint-disable @typescript-eslint/no-explicit-any */
function AttributionLog() {
  const { info, chatId } = useMem();
  const [runs, setRuns] = useState<any[] | null>(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  useEffect(() => {
    if (!open) return;
    void mm
      .get<{ runs: any[] }>(room(chatId, "/attribution-log"))
      .then((r) => setRuns(r.runs))
      .catch(() => setRuns([]));
  }, [open, chatId, JSON.stringify(info?.attributionStamp ?? null)]);
  const who = (a: any) => (a ? `${a.by || "미확정"} → ${Array.isArray(a.to) ? a.to.join(", ") || "미확정" : a.to || "미확정"}` : "응답 없음");
  const why = (a: any) => (a?.byReason ? ` (${word(a.byReason)})` : "");
  const hidden = (at: string) => {
    const f = filter.trim().replace(/^#/, "");
    return Boolean(f) && !(at === f || at.startsWith(f.includes(".") ? f : `${f}.`));
  };
  const entry = (d: any, i: number) => {
    const at = `${d.number}.${d.sentence}`;
    if (hidden(at)) return null;
    const rows: string[] = [];
    if (d.role) rows.push(`역할: ${d.role}${d.roleName ? ` → ${d.roleName}` : " (장면에서 이름을 못 찾음)"}`);
    if (d.first !== undefined && d.source !== "rule") rows.push(`첫 판단: ${who(d.first)}${why(d.first)}`, d.asked === 1 ? "두 번째 판단: 묻지 않음 (첫 판단에 문제 없음)" : `두 번째 판단: ${who(d.second)}${why(d.second)}`);
    if (d.reask) rows.push(`다시 물음: ${who(d.reask)}${why(d.reask)}`);
    if (d.violations?.length) rows.push(`검토 이유: ${word(d.violations.join(","))}`);
    if (d.asked === 2 && d.flags?.length) rows.push(`다시 물은 이유: ${word(d.flags.join(","))}`);
    if (d.fired?.length) rows.push(`적용한 규칙: ${word(d.fired.join(","))}`);
    if (d.rejected?.length) rows.push(`받아들이지 않은 이유: ${word(d.rejected.join(","))}`);
    if (d.before) rows.push(`저장 전: ${who(d.before)}`);
    if (d.after) rows.push(`저장 후: ${who(d.after)}`);
    rows.push(`결과: ${word(d.decision)}${d.rule ? `, ${word(d.rule)}` : d.agreed?.reason ? `, ${word(d.agreed.reason)}` : ""}`);
    return (
      <p key={i} class="mem-attr">
        <b>
          {d.scene ? `${d.scene} ` : ""}#{at}
        </b>
        {d.source === "rule" ? " (규칙)" : ""}
        {d.from ? ` (전에는 #${d.from.number}.${d.from.sentence})` : ""}
        {rows.map((r, j) => (
          <span key={j}>
            <br />
            {r}
          </span>
        ))}
      </p>
    );
  };
  const live = info?.sceneJob?.state === "running" ? ((info.sceneJob.attributionDiagnostics ?? []) as any[]) : [];
  return (
    <details class="mem-fold-inner" open={open} onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary>
        대사 확인 기록 ({info?.attributionRuns ?? 0}회{live.length ? ", 진행 중" : ""}), 확인 방식: {MODE_LABEL[info?.attributionCheck?.mode ?? "rules"] ?? info?.attributionCheck?.mode}
      </summary>
      <p class="field-hint">화자 · 상대 판단과 저장 결과예요. 방마다 최근 5회까지 남아요. 바뀌었거나 다시 물었거나 받아들이지 않은 대사는 모두 남고, 그대로인 대사는 장면별 개수로만 보여요. 대사 원문은 적지 않아요.</p>
      <label class="field">
        <span class="field-label">대사 번호로 찾기</span>
        <input class="input" value={filter} placeholder="예: #1.24" onInput={(e) => setFilter((e.target as HTMLInputElement).value)} />
      </label>
      {live.length > 0 && (
        <details open>
          <summary>진행 중 ({live.length})</summary>
          {[...live].sort((a, b) => a.number - b.number || a.sentence - b.sentence).map(entry)}
        </details>
      )}
      {!runs && open && <span class="field-hint">펼치는 중…</span>}
      {runs?.map((r, i) => (
        <details key={i} open={i === 0 && !live.length}>
          <summary>
            {String(r.at ?? "").replace("T", " ").slice(0, 16)} {r.reason ?? ""}
            {r.mode ? `, ${MODE_LABEL[r.mode] ?? r.mode}` : ""}, {r.entries.length}줄, 바뀜 {r.entries.filter((d: any) => d.decision === "applied").length}
            {r.counts ? `, 확인 ${r.counts.reviewed ?? 0}, 두 번 물음 ${r.counts.second ?? 0}, 건너뜀 ${(r.counts.skipped ?? 0) + (r.counts.settled ?? 0)}, 모델 호출 ${r.counts.calls ?? 0}` : ""}
            {r.dropped ? `, ${r.dropped}줄은 기록 한도로 생략` : ""}
          </summary>
          {(r.notes ?? []).map((n: string, j: number) => (
            <p key={j} class="field-hint">
              {n}
            </p>
          ))}
          {(r.summary ?? [])
            .filter((x: any) => x.unchanged || x.settled || x.skipped || x.changed || x.moved)
            .map((x: any, j: number) => (
              <p key={`s${j}`} class="field-hint">
                {x.scene ?? "?"}:{" "}
                {[
                  [x.changed, "바뀜"],
                  [x.listed, "목록"],
                  [x.unchanged, "그대로"],
                  [x.settled, "규칙 확정"],
                  [x.skipped, "변화 없어 건너뜀"],
                  [x.moved, "위치 고침"],
                ]
                  .filter(([n]) => n)
                  .map(([n, w]) => `${w} ${n}`)
                  .join(", ")}
              </p>
            ))}
          {r.entries.map(entry)}
        </details>
      ))}
    </details>
  );
}

export { saveJson };
