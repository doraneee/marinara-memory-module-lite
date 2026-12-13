// Memory against the chat: what was edited, deleted or hidden since it was read, told in plain words.
import type { ComponentChildren } from "preact";
import { sw } from "./words.ts";

export interface AlignPart {
  total: number;
  found: number;
  byText: number;
  byPlace: number;
  changed: number;
  changedAt: number | null;
  hidden: number;
  hiddenAt: number | null;
  missing: number;
  missingTail: number;
  missingHead: number;
  missingAt: number | null;
  extra: number;
  extraAt: number | null;
  unkeep: number;
  through: number | null;
  trusted: boolean;
  aligned: boolean;
  fixable: boolean;
}
export interface AlignReport {
  chat: { messages: number; last: number; readable: number; hidden: number; kept: number; gaps?: number };
  scenes: AlignPart | null;
  ledger: AlignPart | null;
  numbers: { off: number; scene: string | null; was: number | null; now: number | null };
  mixed: number;
  state: "none" | "same" | "fixable" | "broken";
  ids: number;
  safe: boolean;
  quiet: boolean;
}
export interface FillCount {
  count: number;
  head: number;
  middle: number;
  tail: number;
}
export interface AlignCompare {
  report: AlignReport | null;
  reread: { scenes: number; facts: number; edits: number; chapters: number; gapScenes?: number } | null;
  canAccept: boolean;
  fill?: FillCount | null;
  redo?: { scenes: string[]; count: number; ooc: number; facts: number; edits: number } | null;
  counts: { scenes: number; facts: number; chapters: number; threads: number } | null;
  hold?: { number: number | null; scenes: number; facts: number; edits: number } | null;
  needsRebuild?: boolean;
  busy?: boolean;
}

const n = (value: number) => value.toLocaleString("ko-KR");

export function fillWhere(fill: FillCount): string {
  return [fill.head ? `앞쪽 ${n(fill.head)}개` : "", fill.middle ? `가운데 ${n(fill.middle)}개` : "", fill.tail ? `뒤쪽 ${n(fill.tail)}개` : ""].filter(Boolean).join(", ");
}
export function gapLossText(loss: AlignCompare["reread"]): string {
  return loss?.gapScenes ? sw` 그 가운데 장면 ${n(loss.gapScenes)}개는 이 방에 없는 메시지(빈 자리)를 읽은 것이라 다시 만들 수 없어요.` : "";
}
const main = (report: AlignReport): AlignPart | null => report.scenes ?? report.ledger;

export function alignLines(report: AlignReport, backup = false, fillable = false): { fix: string[]; off: string[] } {
  const fix: string[] = [];
  const off: string[] = [];
  const part = main(report);
  if (!part) return { fix, off };
  if (report.mixed)
    off.push(
      backup
        ? sw("이 백업은 장면에 적힌 메시지와 '읽은 메시지 목록'이 서로 달라요. 예전 판(0.7.9)의 '지금 기억대로 이어 가기'를 누른 뒤에 받은 백업이에요. 그 전에 받아 둔 백업을 넣어 주세요.")
        : sw("장면에 적힌 메시지와 '읽은 메시지 목록'이 서로 달라요. 예전 판(0.7.9)의 '지금 기억대로 이어 가기'가 남긴 흔적이에요. 받아 둔 백업을 다시 넣으면 나아요."),
    );
  if (!part.trusted) off.push(sw("이 방의 채팅과 다른 이야기의 기억 같아요. 글이 같은 메시지를 거의 찾지 못했어요."));
  if (part.hidden) fix.push(sw`기억이 읽은 메시지 가운데 ${n(part.hidden)}개가 이 방에서는 숨겨져 있어요${part.hiddenAt ? ` (${n(part.hiddenAt)}번부터)` : ""}. 숨긴 채로 두고 기억 서재만 읽게 표시하면 맞아요. AI 에게는 그대로 보내지 않아요.`);
  if (part.byText) fix.push(sw`메시지 ${n(part.byText)}개는 이 방에서 이름표(id)가 새로 붙었어요. 글이 같아서 찾았고, 기억에 적힌 이름표를 이 방의 것으로 바꿔 적으면 맞아요.`);
  if (part.unkeep) fix.push(sw`기억이 읽지 않은 숨긴 메시지 ${n(part.unkeep)}개에 기억용 표시가 붙어 있어요. 표시를 떼면 맞아요.`);
  if (part.changed) fix.push(sw`메시지 ${n(part.changed)}개는 기억이 읽은 뒤에 글이 달라졌어요${part.changedAt ? ` (${n(part.changedAt)}번부터)` : ""}.`);
  const inside = part.missing - part.missingTail - part.missingHead;
  if (part.missingHead) off.push(sw`기억은 이 방에 없는 앞쪽 메시지 ${n(part.missingHead)}개부터 읽었어요. 이 방에는 채팅의 뒷부분만 들어 있어요.`);
  if (part.missingTail) off.push(sw`기억은 이 방에 없는 뒤쪽 메시지 ${n(part.missingTail)}개까지 읽었어요. 이 방의 채팅은 ${n(report.chat.last)}번에서 끝나요. 채팅이 덜 들어왔거나 뒤쪽을 지운 방이에요.`);
  if (inside > 0) off.push(sw`기억이 읽은 메시지 ${n(inside)}개가 이 방에 없어요${part.missingAt ? ` (${n(part.missingAt)}번 근처부터)` : ""}. 지운 메시지예요.`);
  if (part.extra) off.push(sw`기억이 읽지 않은 메시지 ${n(part.extra)}개가 사이에 보여요${part.extraAt ? ` (${n(part.extraAt)}번부터)` : ""}. 그 메시지를 숨기면 맞아요.`);
  if (report.numbers.off && !inside && !fillable) off.push(sw`장면 ${n(report.numbers.off)}개는 적힌 메시지 번호가 지금과 달라요. 원문 보기가 옆 메시지를 가리킬 수 있어요.`);
  return { fix, off };
}

export function alignSizes(report: AlignReport): string {
  const part = main(report);
  const gaps = report.chat.gaps ?? 0;
  const reach = gaps ? sw`이 방의 채팅은 빈 자리 ${n(gaps)}개를 넣어 세면 ${n(report.chat.last)}번까지 있` : sw`이 방의 채팅은 ${n(report.chat.last)}번까지 있`;
  const chat = report.chat.hidden ? sw`${reach}고 숨긴 메시지는 ${n(report.chat.hidden)}개예요.` : `${reach}어요.`;
  if (!part) return chat;
  const empty = report.scenes ? Math.min(gaps, part.found) : 0;
  return empty
    ? sw`${chat} 기억은 메시지 ${n(part.total)}개를 읽었고, 그 가운데 ${n(part.found - empty)}개를 이 방에서 찾았어요. ${n(empty)}개는 빈 자리예요.`
    : sw`${chat} 기억은 메시지 ${n(part.total)}개를 읽었고, 그 가운데 ${n(part.found)}개를 이 방에서 찾았어요.`;
}

export function AlignNote({ compare, lead, backup = false, children }: { compare: AlignCompare; lead?: string; backup?: boolean; children?: ComponentChildren }) {
  const report = compare.report;
  if (!report || report.state === "none") return null;
  const { fix, off } = alignLines(report, backup, Boolean(compare.fill));
  const same = report.state === "same";
  return (
    <div class={`mem-note${same ? "" : " warn"} mem-align`} data-state={report.state}>
      {lead && <span>{lead}</span>}
      <span class="mem-align-sizes">{alignSizes(report)}</span>
      {(fix.length > 0 || off.length > 0) && (
        <ul class="mem-align-list">
          {off.map((line) => (
            <li key={line} class="is-off">
              {line}
            </li>
          ))}
          {fix.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}
