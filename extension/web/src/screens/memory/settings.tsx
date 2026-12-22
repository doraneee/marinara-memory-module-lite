// 백업 · 설정: backups out and in, the meaning-search index file, snapshots; this room's and every room's settings.
import type { ComponentChildren } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, pickFile, Toggle } from "../../components/ui.tsx";
import { toast } from "../../lib/store.ts";
import { AlignNote, type AlignCompare } from "./align.tsx";
import { enc, mm, room, running, saveJson, sceneDaysOf, type MmInfo, connectionList } from "./mm.ts";
import type { MmStatus } from "./home.tsx";
import { FULL_HINT, FULL_HINT_ORIGINAL, FullSwitch, fullStateOf, type FullState } from "../../host/extras.tsx";
import { Section, Select, Tag, TextField, useMem } from "./parts.tsx";
import { ResetSheet } from "./reset.tsx";
import { EmbedNow, sizeWords, VectorBackup } from "./vectors.tsx";
import { sw } from "./words.ts";

interface Counts {
  scenes: number;
  chapters: number;
  facts: number;
  threads: number;
  routine: number;
  people: number;
  selected: number;
  vectors: number;
  [key: string]: number;
}
interface Preview {
  source: { chatId: string; chatName: string; createdAt: string; moduleVersion: string | null; jobRunning: boolean };
  sameRoom: boolean;
  crossRoomRequired: boolean;
  backup: Counts;
  current: Counts;
  vectors: { inBackup: boolean; willClear: boolean };
  removes: string[];
  busy: boolean;
  lite?: AlignCompare | null;
}
interface Snapshot {
  name: string;
  at: string;
  why: string;
  counts: { scenes?: number; facts?: number; chapters?: number; threads?: number };
  bytes: number;
}
const SNAP_WHY: Record<string, string> = {
  daily: "하루에 한 번",
  manual: "직접 남김",
  reread: "바뀐 곳부터 다시 읽기 직전",
  rebuild: "기억 초기화 직전",
  chapters: "챕터 다시 묶기 직전",
  restore: "백업 넣기 직전",
  accept: "지금 기억대로 이어 가기 직전",
  fill: "빈 자리로 두기 직전",
  "before-restore": "사본으로 되돌리기 직전",
  texting: "문자 방의 대사를 보낸 사람의 말로 고치기 직전",
  speakers: "화자 빈칸 다시 확인 직전",
  curate: "AI 정리 직전",
};
const LINES: Array<[keyof Counts, string]> = [
  ["scenes", "장면"],
  ["chapters", "챕터"],
  ["facts", "알게 된 사실"],
  ["threads", "끝나지 않은 일"],
  ["routine", "최근 생활 기록"],
  ["people", "이름 표의 사람"],
  ["selected", "직접 고른 기억"],
  ["props", "소품"],
  ["vectors", "검색 색인"],
];
const SEND_MAX = 19.5 * 1024 * 1024;
const when = (iso?: string | null) => {
  try {
    return iso ? new Date(iso).toLocaleString("ko-KR") : "";
  } catch {
    return String(iso ?? "");
  }
};
const whenShort = (iso?: string | null) => {
  try {
    if (!iso) return "";
    const date = new Date(iso);
    const sameYear = date.getFullYear() === new Date().getFullYear();
    return date.toLocaleString("ko-KR", { ...(sameYear ? {} : { year: "numeric" }), month: "long", day: "numeric", hour: "numeric", minute: "2-digit" });
  } catch {
    return String(iso ?? "");
  }
};

/* eslint-disable @typescript-eslint/no-explicit-any */
export function BackupTab() {
  const { info, act, chatId } = useMem();
  const [vectors, setVectors] = useState(false);
  const [doc, setDoc] = useState<any | null>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [dropped, setDropped] = useState(false);
  const [cross, setCross] = useState(false);
  const [reading, setReading] = useState(false);
  const [fitted, setFitted] = useState<AlignCompare | null>(null);
  const [fittedFrom, setFittedFrom] = useState<"backup" | "snapshot">("backup");
  const [snaps, setSnaps] = useState<{ kept: number; days: number; items: Snapshot[] } | null>(null);
  const loadSnaps = () =>
    mm
      .get<{ kept: number; days: number; items: Snapshot[] }>(room(chatId, "/lite/snapshots"))
      .then(setSnaps)
      .catch(() => setSnaps({ kept: 0, days: 0, items: [] }));
  useEffect(() => {
    void loadSnaps();
  }, [chatId, info?.scenes?.count, info?.restoreUndo?.at]);
  const busy = info?.job?.state === "running" || info?.sceneJob?.state === "running";

  const download = () =>
    void act(async () => {
      const r = await mm.get<{ fileName: string; backup: { header: { jobRunning?: boolean } }; vectorsLeftOut?: { pieces: number; bytes: number } }>(room(chatId, `/backup${vectors ? "?vectors=1" : ""}`));
      saveJson(r.fileName, JSON.stringify(r.backup));
      if (r.backup.header.jobRunning) toast("정리하는 중에 받아서 파일끼리 시점이 조금 다를 수 있어요.");
      toast(r.vectorsLeftOut ? `백업을 내려받았어요. 검색 색인은 커서(${sizeWords(r.vectorsLeftOut.bytes)}) 넣지 않았어요. 기억은 모두 들어 있어요. 색인은 아래 '임베딩 백업'에서 따로 받아 두세요.` : "백업을 내려받았어요.");
    }, undefined, []);

  const pick = async () => {
    const file = await pickFile("");
    if (!file) return;
    if (!/\.json$/i.test(file.name) && file.type !== "application/json") {
      toast("기억 서재에서 내려받은 백업 파일(.json)을 골라 주세요.", "error");
      return;
    }
    if (file.size > 60 * 1024 * 1024) {
      toast("백업 파일이 너무 커요 (60MB 까지).", "error");
      return;
    }
    setReading(true);
    setPreview(null);
    setDoc(null);
    setCross(false);
    setFitted(null);
    try {
      let parsed: any;
      try {
        parsed = JSON.parse(await file.text());
      } catch {
        throw new Error("백업 파일을 읽지 못했어요. 기억 서재에서 내려받은 .json 파일인지 확인해 주세요.");
      }
      const bytes = (doc: unknown) => new Blob([JSON.stringify({ backup: doc, crossRoom: true })]).size;
      let cut = false;
      if (parsed?.files?.vectors && bytes(parsed) > SEND_MAX) {
        delete parsed.files.vectors;
        if (parsed.header?.fileHashes) delete parsed.header.fileHashes.vectors;
        cut = true;
      }
      if (bytes(parsed) > SEND_MAX) throw new Error("백업이 너무 커서 넣지 못해요 (검색 색인을 빼고도 20MB 가 넘어요).");
      const result = await mm.post<Preview>(room(chatId, "/restore/preview"), { backup: parsed });
      setDoc(parsed);
      setDropped(cut);
      setPreview(result);
    } catch (error) {
      toast(error instanceof Error ? error.message : String(error), "error");
    } finally {
      setReading(false);
    }
  };
  const apply = async () => {
    if (!doc || !preview) return;
    const apart = preview.lite?.report?.state === "broken";
    const ok = await confirm("이 백업을 넣을까요?", {
      body: sw`이 방의 기억이 백업 내용으로 통째로 바뀌어요(백업에 없는 기록은 지워져요). 넣기 전에 지금 모습을 따로 남겨 두니 '넣기 되돌리기'로 돌릴 수 있어요.${apart ? sw(" 이 방의 채팅과 어긋난 곳이 있어서, 넣은 기억은 그대로 두고 정리를 멈춰 둬요. 어떻게 할지는 한눈에 탭에서 골라요.") : ""}`,
      ok: "넣기",
      danger: true,
    });
    if (!ok) return;
    let result: { lite?: AlignCompare | null } | null = null;
    const done = await act(
      async () => {
        result = await mm.post<{ lite?: AlignCompare | null }>(room(chatId, "/restore/apply"), { backup: doc, crossRoom: cross });
      },
      "백업을 넣었어요. 문제가 있으면 아래 '넣기 되돌리기'로 돌릴 수 있어요.",
      ["info", "store", "threads", "conflicts", "world"],
    );
    if (done) {
      setDoc(null);
      setPreview(null);
      setFittedFrom("backup");
      setFitted((result as { lite?: AlignCompare | null } | null)?.lite ?? null);
      void loadSnaps();
    }
  };
  const undo = async () => {
    if (!(await confirm("넣기를 되돌릴까요?", { body: `${whenShort(info?.restoreUndo?.at)}에 바꾸기 직전의 모습으로 돌아가요.`, ok: "되돌리기" }))) return;
    await act(() => mm.post(room(chatId, "/restore/undo")), "넣기를 되돌렸어요.", ["info", "store", "threads", "conflicts", "world"]);
    setFitted(null);
  };
  const snapNow = async () => {
    try {
      const r = await mm.post<{ made: boolean; items: Snapshot[] }>(room(chatId, "/lite/snapshots"));
      setSnaps((prev) => ({ kept: prev?.kept ?? 10, days: prev?.days ?? 7, items: r.items }));
      toast(r.made ? "지금 기억을 사본으로 남겼어요." : "지난 사본과 달라진 것이 없어서 새로 남기지 않았어요.");
    } catch (error) {
      toast(error instanceof Error ? error.message : String(error), "error");
    }
  };
  const snapBack = async (snap: Snapshot) => {
    const ok = await confirm("이 사본으로 되돌릴까요?", {
      body: sw`${whenShort(snap.at)}의 기억(장면 ${snap.counts.scenes ?? 0}개, 알게 된 사실 ${snap.counts.facts ?? 0}개)으로 이 방의 기억이 통째로 바뀌어요. 지금 모습으로는 위의 '넣기 되돌리기'로 한 번 돌아올 수 있어요. 검색 색인은 그대로 두고, 달라진 장면만 다음 정리 때 다시 만들어요.`,
      ok: "되돌리기",
      danger: true,
    });
    if (!ok) return;
    let result: { lite?: AlignCompare | null } | null = null;
    const done = await act(
      async () => {
        result = await mm.post<{ lite?: AlignCompare | null }>(room(chatId, `/lite/snapshots/${enc(snap.name)}/restore`));
      },
      "사본으로 되돌렸어요.",
      ["info", "store", "threads", "conflicts", "world"],
    );
    if (done) {
      setFittedFrom("snapshot");
      setFitted((result as { lite?: AlignCompare | null } | null)?.lite ?? null);
    }
    void loadSnaps();
  };
  const snapDown = (snap: Snapshot) =>
    void act(async () => {
      const r = await mm.get<{ fileName: string; backup: unknown }>(room(chatId, `/lite/snapshots/${enc(snap.name)}/download`));
      saveJson(r.fileName, JSON.stringify(r.backup));
    }, "사본을 백업 파일로 내려받았어요.", []);
  const snapDrop = async (snap: Snapshot) => {
    if (!(await confirm("이 사본을 지울까요?", { body: `${whenShort(snap.at)}의 사본이에요. 지우면 되돌릴 수 없어요.`, ok: "지우기", danger: true }))) return;
    try {
      await mm.del(room(chatId, `/lite/snapshots/${enc(snap.name)}`));
      void loadSnaps();
    } catch (error) {
      toast(error instanceof Error ? error.message : String(error), "error");
    }
  };
  const fit = preview?.lite ?? null;
  const fitText = !fit?.report
    ? ""
    : fit.report.state === "same"
      ? sw("이 방의 채팅과 그대로 맞아요. 넣은 뒤 이어서 정리해도 넣은 기억은 그대로예요.")
      : fit.report.state === "fixable"
        ? sw("넣으면서 이 방의 채팅에 맞춰요. 버리는 것은 없고, 넣은 뒤 이어서 정리해도 넣은 기억은 그대로예요.")
        : !fit.report.safe
          ? sw("이 방의 채팅과 맞지 않아요. 넣을 수는 있지만 이어서 정리하면 멈춰요.")
          : fit.fill
            ? sw("찾은 메시지는 이 방에 맞춰서 넣어요. 이 방에 없는 메시지가 있어서 정리는 멈춰 두고, 넣은 뒤 한눈에 탭에서 '빈 자리로 두고 이어 가기'를 누르면 버리는 것 없이 이어 갈 수 있어요.")
            : sw("찾은 메시지는 이 방에 맞춰서 넣어요. 넣는 것만으로 사라지는 것은 없고, 어긋난 곳이 있어서 정리는 멈춰 둬요. 어떻게 할지는 넣은 뒤 한눈에 탭에서 골라요.");

  return (
    <>
      <p class="field-hint mem-lead">{sw("이 방의 장면 · 사실 · 장부 · 이름 표 · 번역 같은 기억 서재의 모든 기록(과 이 방의 기억 설정)을 파일 하나로 주고받아요. 채팅 메시지는 들어 있지 않아요.")}</p>
      <Section title="백업 내려받기">
        <Toggle label="검색 색인도 넣기" hint="뜻으로 찾기용 색인(임베딩)이라 커요. 8MB가 넘는 색인은 넣지 않아요. 큰 색인은 아래 '임베딩 백업'에서 따로 받아요." checked={vectors} onChange={setVectors} />
        <button class="btn primary block" onClick={download}>
          <Icon name="download" />
          백업 내려받기
        </button>
      </Section>
      <Section title="백업 넣기" hint="기억 서재에서 내려받은 백업 파일을 골라요(원래의 기억 서재 · 라이트판 모두 돼요). 먼저 내용을 보여 주고, 확인해야 바뀌어요. 정리하는 중에는 넣을 수 없어요.">
        <button class="btn primary block" disabled={busy || reading} onClick={() => void pick()}>
          <Icon name="upload" />
          {reading ? "읽는 중…" : "백업 파일 고르기"}
        </button>
        {preview && (
          <div class="mem-restore">
            <b>넣을 백업</b>
            <span class="field-hint">
              {preview.source.chatName || "(이름 없음)"}, {when(preview.source.createdAt)}
              {preview.source.moduleVersion ? `, 기억 서재 ${preview.source.moduleVersion}` : ""}
            </span>
            <table class="mem-table">
              <thead>
                <tr>
                  <th />
                  <th>백업</th>
                  <th>지금</th>
                </tr>
              </thead>
              <tbody>
                {LINES.map(([key, label]) => (
                  <tr key={key}>
                    <th>{sw(label)}</th>
                    <td>{preview.backup[key] ?? 0}</td>
                    <td>{preview.current[key] ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {dropped && <p class="mem-note">백업이 커서 검색 색인은 빼고 넣어요. 다음 정리 때 다시 만들어요.</p>}
            {!preview.vectors.inBackup && preview.vectors.willClear && <p class="field-hint">백업에 검색 색인이 없어서 지금 색인은 지워져요. 따로 받아 둔 임베딩 백업이 있으면 넣은 뒤에 아래 '임베딩 백업'에서 올리고, 없으면 다음 정리 때 다시 만들어요.</p>}
            {preview.source.jobRunning && <p class="field-hint">정리하는 중에 받은 백업이라 파일끼리 시점이 조금 다를 수 있어요.</p>}
            {fit?.report && (
              <AlignNote compare={fit} backup lead={sw("이 백업을 이 방의 채팅과 맞춰 봤어요.")}>
                <span>{fitText}</span>
              </AlignNote>
            )}
            {preview.crossRoomRequired && (
              <div class="mem-note">
                <span>{sw("다른 방(마리나라에서 쓰던 방 같은)의 백업이에요. 넣을 때 이 방의 메시지와 글로 맞춰 봐요. 같은 채팅을 가져온 방이면 맞고, 다른 채팅이면 맞지 않아요.")}</span>
                <Toggle label={sw("다른 방의 백업을 이 방에 넣기")} checked={cross} onChange={setCross} />
              </div>
            )}
            <div class="btn-row">
              <button class="btn small ghost" onClick={() => (setPreview(null), setDoc(null))}>
                그만두기
              </button>
              <button class="btn small primary" disabled={busy || preview.busy || (preview.crossRoomRequired && !cross)} onClick={() => void apply()}>
                이 백업 넣기
              </button>
            </div>
          </div>
        )}
        {fitted?.report && (
          <AlignNote compare={fitted} lead={fittedFrom === "snapshot" ? sw("되돌린 사본을 이 방의 채팅과 맞춰 봤어요.") : sw("넣은 백업을 이 방의 채팅과 맞춰 봤어요.")}>
            <span>
              {fitted.report.state === "same"
                ? `그대로 맞아요. 이어서 정리해도 ${fittedFrom === "snapshot" ? "되돌린" : "넣은"} 기억은 그대로예요.`
                : fitted.fill
                  ? sw("이 방에 없는 메시지가 있어서 정리를 멈춰 뒀어요. 버린 것은 없고, 한눈에 탭에서 '빈 자리로 두고 이어 가기'를 누르면 그대로 이어 갈 수 있어요.")
                  : "어긋난 곳이 남아 있어요. 버린 것은 없고, 한눈에 탭에서 어떻게 할지 고를 수 있어요."}
            </span>
          </AlignNote>
        )}
        {info?.restoreUndo && (
          <div class="mem-undo">
            <button class="btn small" disabled={busy} onClick={() => void undo()}>
              <Icon name="undo" />
              넣기 되돌리기
            </button>
            <span class="field-hint">{whenShort(info.restoreUndo.at)}에 바꾸기 직전의 기억으로 돌아가요.</span>
          </div>
        )}
      </Section>
      <VectorBackup />
      <Section
        title="사본"
        count={snaps?.items.length || undefined}
        hint={sw`'지금 사본 남기기'를 누를 때만 이 방의 기억을 서버에 사본으로 남겨요. 저절로 남기지는 않아요. 기억 초기화와 AI 정리에는 하기 전에 사본을 남길지 고르는 칸이 따로 있어요. 최근 ${snaps?.kept || 10}개를 두고, 그보다 오래된 것은 날마다 그날 처음 남긴 것 하나씩 ${snaps?.days || 7}일치를 둬요. 오래 간직할 것은 내려받아 두세요.`}
      >
        {snaps && snaps.items.length === 0 && <p class="field-hint">아직 남긴 사본이 없어요.</p>}
        {(snaps?.items ?? []).map((snap) => (
          <div key={snap.name} class="mem-snap">
            <div class="mem-snap-head">
              <b>{whenShort(snap.at)}</b>
              <span class="field-hint">{sw(SNAP_WHY[snap.why] ?? "사본")}</span>
            </div>
            <span class="field-hint">
              장면 {snap.counts.scenes ?? 0}{sw("개, 챕터 ")}{snap.counts.chapters ?? 0}개, 알게 된 사실 {snap.counts.facts ?? 0}개, 끝나지 않은 일 {snap.counts.threads ?? 0}개
            </span>
            <div class="btn-row">
              <button class="btn small" disabled={busy} onClick={() => void snapBack(snap)}>
                <Icon name="undo" />
                이 사본으로 되돌리기
              </button>
              <button class="btn small ghost" onClick={() => snapDown(snap)}>
                내려받기
              </button>
              <button class="btn small ghost" onClick={() => void snapDrop(snap)}>
                지우기
              </button>
            </div>
          </div>
        ))}
        <button class="btn small" onClick={() => void snapNow()}>
          지금 사본 남기기
        </button>
      </Section>
    </>
  );
}

const ATTRIBUTION: Array<[string, string]> = [
  ["off", "끄기 (모델 호출 없음, 정리 모델이 적은 값 그대로)"],
  ["rules", "내장 지침대로 (모델 호출 없음, 이름 부름 · 앞 대사 · 호칭으로 고침, 기본)"],
  ["default", "AI에게 묻기 (장면마다 1~2번, 규칙으로 못 가린 대사를 물어봄)"],
  ["thorough", "꼼꼼히 (장면마다 2~4번, 한 번 더 확인)"],
];
const ATTR_HINT = "대사를 누가 누구에게 말했는지 저장된 값을 확인하는 방식이에요. '내장 지침대로'는 기억 모델을 부르지 않아요. 화자가 빈 대사만 한 번 채우려면 손보기 › 대사 검수의 'AI로 대사 채우기(유료)'를 누르면 돼요. 화자가 비거나 틀리게 적힌 대사가 계속 많으면 'AI에게 묻기'로 바꿔 보세요. 바꿔도 저장된 값은 지우지 않고, 더 꼼꼼한 방식으로 바꾸면 아직 확인하지 않은 대사만 새로 확인해요.";
const ATTR_DEFAULT = "rules";
const RECALL: Array<[string, string]> = [
  ["model", "기억 모델이 목차를 보고 고르기 (답장마다 호출 1번)"],
  ["fast", "빠른 방식 (낱말과 장부, 호출 없음, 기본)"],
  ["off", "회상 안 함"],
];
const RECALL_DEFAULT = "fast";
const RECALL_HINT = "'빠른 방식'은 기억 모델을 부르지 않고 낱말 · 장부 · 뜻으로 찾기(임베딩)로 지난 장면을 골라요. '기억 모델이 고르기'는 답장마다 한 번 더 불러서 값이 들지만, 목차를 읽고 골라서 낱말이 겹치지 않는 옛일도 고를 수 있어요.";
const shortLabel = (options: Array<[string, string]>, value: string) => options.find(([v]) => v === value)?.[1].split(" (")[0] ?? value;
const SPEECH_LANGS: Array<[string, string]> = Object.entries({ en: "영어", it: "이탈리아어", el: "그리스어", fr: "프랑스어", de: "독일어", es: "스페인어", pt: "포르투갈어", ru: "러시아어", la: "라틴어", ja: "일본어", zh: "중국어", ko: "한국어", grc: "고대 그리스어" });
const SPEECH_MARKS: Array<[string, string]> = [
  ['"', '"…"'],
  ["[", "[…]"],
  ["{", "{…}"],
  ["<", "<…>"],
  ["「", "「…」"],
  ["『", "『…』"],
  ["«", "«…»"],
];

export function SettingsTab({ status, onStatus }: { status: MmStatus | null; onStatus: () => Promise<void> }) {
  const { info, act, chatId } = useMem();
  const [conns, setConns] = useState<Array<{ id: string; name: string; model?: string }>>([]);
  const [connsReady, setConnsReady] = useState(false);
  const [orphans, setOrphans] = useState<Array<{ id: string; name?: string; hint?: string; scenes?: number; files?: number; copies?: number; bytes?: number; settingsOnly?: boolean }> | null>(null);
  useEffect(() => {
    void connectionList()
      .then((list) => {
        setConns(list);
        setConnsReady(true);
      })
      .catch(() => setConns([]));
    void mm
      .get<{ orphans: typeof orphans }>("/orphans")
      .then((r) => setOrphans(r.orphans))
      .catch(() => setOrphans(null));
  }, []);
  if (!info) return <div class="loading">펼치는 중…</div>;
  const s = (status?.settings ?? {}) as Record<string, any>;
  const post = (path: string, body: unknown, done: string, reload: Array<"info" | "store" | "threads"> = ["info"]) => act(() => mm.post(path, body), done, reload);
  const global = (path: string, body: unknown, done: string) =>
    void act(async () => {
      await mm.post(path, body);
      await onStatus();
    }, done, ["info"]);

  return (
    <>
      <RoomSection info={info} post={post} chatId={chatId} conns={conns} connsReady={connsReady} />
      <DatesSection info={info} post={post} chatId={chatId} />
      {(info.features?.length ?? 0) > 0 && (
        <Section title="추가 기능" count={`${info.features!.filter((f) => (f.room === "on" ? true : f.room === "off" ? false : f.global)).length}/${info.features!.length}`} open={false} hint="기능마다 모든 방 기본값을 정하고, 방마다 따로 켜고 끌 수 있어요. 바꾸면 바로 저장돼요.">
          {info.features!.map((f) => {
            const on = f.room === "on" ? true : f.room === "off" ? false : f.global;
            return (
              <div key={f.key} class="mem-sub-card">
                <span class="mem-tags">
                  <b>{f.label}</b>
                  <Tag tone={on ? "ok" : undefined}>{on ? "켜짐" : "꺼짐"}</Tag>
                </span>
                <Toggle label="모든 방 기본값" hint={f.description} checked={f.global} onChange={(v) => global("/settings/features", { key: f.key, on: v }, `${f.label} 모든 방 기본값을 ${v ? "켰어요" : "껐어요"}.`)} />
                <Select
                  label={sw`이 방의 ${f.label}`}
                  value={f.room}
                  options={[
                    ["default", `기본값 따름 (지금 ${f.global ? "켜기" : "끄기"})`],
                    ["on", "켜기"],
                    ["off", "끄기"],
                  ]}
                  onChange={(mode) => void post(room(chatId, "/feature-mode"), { key: f.key, mode }, sw`이 방의 ${f.label} 설정을 저장했어요.`)}
                />
              </div>
            );
          })}
        </Section>
      )}
      <CommonSection s={s} conns={conns} onStatus={onStatus} info={info} full={fullStateOf(status, info)} />
      <LanguageSection s={s} conns={conns} onStatus={onStatus} info={info} />
      <EmbeddingSection s={s} status={status} onStatus={onStatus} info={info} />
      {orphans && (
        <Section title="지운 방의 기억" count={orphans.length} open={false} hint="방을 지우면 그 방의 기억도 같이 지워져요. 이 기능이 생기기 전에 지운 방의 기억은 저절로 지우지 않고 여기 남겨 두었어요. 지우면 되돌릴 수 없어요.">
          {orphans.length ? (
            <>
              {orphans.map((o) => (
                <div key={o.id} class="mem-recent">
                  <span>
                    <b>{o.name || o.hint || o.id}</b>
                    <small class="field-hint"> {o.settingsOnly ? "방 설정만 남아 있음" : [o.files ? `장면 ${o.scenes}개, 파일 ${o.files}개` : "", o.copies ? `사본 ${o.copies}개` : "", `${Math.max(1, Math.round((o.bytes ?? 0) / 1024))}KB`].filter(Boolean).join(", ")}</small>
                  </span>
                  <button
                    class="btn small danger"
                    onClick={async () => {
                      if (!(await confirm("이 지운 방의 기억을 아주 지울까요?", { ok: "지우기", danger: true }))) return;
                      if (await act(() => mm.del(`/orphans/${enc(o.id)}`), "지운 방의 기억을 지웠어요.", [])) setOrphans(orphans.filter((x) => x.id !== o.id));
                    }}
                  >
                    지우기
                  </button>
                </div>
              ))}
              <button
                class="btn small danger"
                onClick={async () => {
                  if (!(await confirm(`지운 방 ${orphans.length}개의 기억을 모두 지울까요?`, { body: "되돌릴 수 없어요.", ok: "모두 지우기", danger: true }))) return;
                  if (await act(() => mm.post("/orphans/delete-all"), "지운 방의 기억을 모두 지웠어요.", [])) setOrphans([]);
                }}
              >
                모두 지우기
              </button>
            </>
          ) : (
            <p class="field-hint">지운 방의 기억이 없어요.</p>
          )}
        </Section>
      )}
    </>
  );
}

type Post = (path: string, body: unknown, done: string, reload?: Array<"info" | "store" | "threads">) => Promise<boolean>;

const CONVO_ROOM_HINT = "문자 방이라 역할극에만 쓰는 설정은 보이지 않아요. 날짜는 메시지를 주고받은 실제 날짜와 시각을 쓰고, 저장하는 대사는 보낸 사람의 말로 적어요.";

function RoomSection({ info, post, chatId, conns, connsReady }: { info: MmInfo; post: Post; chatId: string; conns: Array<{ id: string; name: string; model?: string }>; connsReady: boolean }) {
  const { convo, story } = useMem();
  const connLabel = (c: { name: string; model?: string }) => (c.model ? `${c.name} (${c.model})` : c.name);
  const globalConn = info.liteConnection?.global ?? "";
  const roomConn = info.liteConnection?.room ?? "follow";
  const globalConnName = globalConn ? (conns.find((c) => c.id === globalConn)?.name ?? (connsReady ? "없어진 연결" : "…")) : "고르지 않음";
  const roomConnGone = roomConn !== "follow" && connsReady && !conns.some((c) => c.id === roomConn);
  const connOptions: Array<[string, string]> = [
    ["follow", `기본값 따름 (지금 ${globalConnName})`],
    ...(roomConn !== "follow" && !conns.some((c) => c.id === roomConn) ? [[roomConn, connsReady ? "없어진 연결 (다시 골라 주세요)" : "…"] as [string, string]] : []),
    ...conns.map((c) => [c.id, connLabel(c)] as [string, string]),
  ];
  const [resetting, setResetting] = useState(false);
  const [organize, setOrganize] = useState({ detailLevel: info.organize?.detailLevel ?? "standard", npcCoverage: info.organize?.npcCoverage ?? "standard", quoteMode: info.organize?.quoteMode ?? "dialogue" });
  const showMode = !story && (!convo || info.mode === "simulator");
  const showQuote = !convo || (info.organize?.quoteMode ?? "dialogue") !== "dialogue";
  const loreOnly = convo || story;
  const oldLore = (info.setup?.lore ?? "").trim();
  const oldRules = loreOnly ? "" : (info.setup?.rules ?? "").trim();
  const clearSetup = async () => {
    if (!(await confirm("예전 배경 설정을 비울까요?", { body: "비운 글은 되돌릴 수 없어요. 남길 글은 먼저 다른 곳에 옮겨 적어 두세요.", ok: "비우기", danger: true }))) return;
    await post(room(chatId, "/setup"), loreOnly ? { lore: "" } : { lore: "", rules: "" }, "예전 배경 설정을 비웠어요.");
  };
  return (
    <Section title={sw("이 방")} hint={convo ? CONVO_ROOM_HINT : undefined}>
      <Toggle label="기억 쓰기" hint={sw("켜면 답장마다 장부와 장면을 저절로 정리해요.")} checked={info.enabled} onChange={(on) => void post(room(chatId, on ? "/enable" : "/disable"), {}, on ? sw("이 방에서 기억을 써요.") : sw("이 방에서 기억을 쓰지 않아요. 정리한 기억은 그대로 있어요."))} />
      {/* 세계 시뮬레이터는 역할극 방의 것 (문자 방에서는 뺀다. 예전에 세계 시뮬레이터로 바꿔 둔 문자 방에서만, 되돌릴 수 있게 보인다) */}
      {showMode && (
        <Select
          label="기억 관리 방식"
          value={info.mode === "simulator" ? "simulator" : "character"}
          options={[
            ["character", "캐릭터 역할극"],
            ["simulator", "세계 시뮬레이터"],
          ]}
          onChange={(mode) => void post(room(chatId, "/mode"), { mode }, mode === "simulator" ? "세계 시뮬레이터로 바꿨어요. 다음 정리부터 맞춰요." : "캐릭터 역할극으로 바꿨어요. 다음 정리부터 맞춰요.")}
          hint={
            convo
              ? "세계 시뮬레이터는 역할극 방에 쓰는 방식이에요. '캐릭터 역할극'으로 바꾸면 문자 방에서는 이 고르기가 보이지 않아요. 바꿔도 지우는 기억은 없어요."
              : "세계 시뮬레이터는 캐릭터 카드를 이야기를 진행하는 해설자로 보고, 카드가 연기하는 사람들을 한 명씩 기억해요. 바꿔도 지우는 기억은 없어요."
          }
        />
      )}
      {/* 역할극 답장의 지시문에만 들어가는 것 (문자 방에서는 뺀다. 문자 방 답장에는 원래 들어가지 않았다. 소설에서도) */}
      {!convo && !story && (
        <>
          <Toggle label="말풍선 태그 되살리기" hint="여러 캐릭터 방에서 AI 가 숨은 화자 태그를 내도록 지시를 보태요." checked={Boolean(info.speakerTags)} onChange={(on) => void post(room(chatId, "/speaker-tags"), { on }, on ? "말풍선 태그 되살리기를 켰어요." : "말풍선 태그 되살리기를 껐어요.")} />
          <Toggle label="대사 앞에 이름 표시" hint="캐릭터 대사에 '이름 | 대사'를 쓰도록 부탁해요." checked={Boolean(info.speakerNames)} onChange={(on) => void post(room(chatId, "/speaker-names"), { on }, on ? "대사 앞에 이름 표시를 켰어요." : "대사 앞에 이름 표시를 껐어요.")} />
        </>
      )}
      <Select
        label="장면의 디테일"
        value={organize.detailLevel}
        options={[
          ["standard", "보통"],
          ["detailed", "자세히"],
          ["very_detailed", "아주 자세히"],
        ]}
        onChange={(detailLevel) => setOrganize({ ...organize, detailLevel })}
        hint="자세할수록 행동과 반응, 사건의 앞뒤를 더 세밀하게 적어요. 정리와 회상에 드는 토큰이 늘 수 있어요."
      />
      <Select
        label="주변 인물 정리"
        value={organize.npcCoverage}
        options={[
          ["standard", "기본"],
          ["expanded", "주변 인물까지 자세히"],
        ]}
        onChange={(npcCoverage) => setOrganize({ ...organize, npcCoverage })}
      />
      {/* 문자에는 서술이 없다: 줄마다 보낸 사람의 말로 적는다 (문자 방에서는 뺀다. 예전에 '대사 위주'가 아닌 것으로 바꿔 둔 문자 방에서만 보인다) */}
      {showQuote && (
        <Select
          label="원문 인용 방식"
          value={organize.quoteMode}
          options={[
            ["dialogue", "대사 위주"],
            ["narration", "서술 위주"],
            ["both", "대사와 서술 둘 다 (토큰이 많이 들어요)"],
          ]}
          onChange={(quoteMode) => setOrganize({ ...organize, quoteMode })}
          hint={
            convo
              ? "문자 방에서는 무엇을 골라도 줄마다 보낸 사람의 말로 적어요. '둘 다'는 사건마다 남기는 줄이 더 많고 토큰이 더 들어요. '대사 위주'로 저장하면 문자 방에서는 이 고르기가 보이지 않아요."
              : sw("이 방에만, 새로 정리하는 장면부터 맞춰요. 이미 정리한 장면을 바꾸려면 처음부터 다시 정리해야 해요.")
          }
        />
      )}
      <button class="btn small" onClick={() => void post(room(chatId, "/organize-preferences"), organize, "정리 방식을 저장했어요. 새로 정리하는 것부터 맞춰요.")}>
        정리 방식 저장
      </button>
      {/* 문자 방은 대사 확인을 하지 않는다 (보낸 사람이 곧 말한 사람) */}
      {!convo && (
        <Select
          label={sw("이 방의 대사 확인 방식")}
          value={info.attributionCheck?.room ?? "follow"}
          options={[["follow", `기본값 따름 (지금 ${shortLabel(ATTRIBUTION, info.attributionCheck?.global ?? ATTR_DEFAULT)})`], ...ATTRIBUTION.map(([v, t]) => [v, t.replace(", 기본)", ")")] as [string, string])]}
          onChange={(mode) => void post(room(chatId, "/attribution-check"), { mode }, sw("이 방의 대사 확인 방식을 저장했어요. 다음 정리부터 맞춰요."))}
          hint={ATTR_HINT}
        />
      )}
      <Select
        label={sw("이 방의 회상 방식")}
        value={info.liteRecall?.room ?? "follow"}
        options={[["follow", `기본값 따름 (지금 ${sw(shortLabel(RECALL, info.liteRecall?.global ?? RECALL_DEFAULT))})`], ...RECALL.map(([v, t]) => [v, sw(t.replace(", 기본)", ")"))] as [string, string])]}
        onChange={(mode) => void post(room(chatId, "/lite-recall"), { mode }, sw("이 방의 회상 방식을 저장했어요. 다음 답장부터 맞춰요."))}
        hint={sw(RECALL_HINT)}
      />
      <Select
        label={sw("이 방의 기억 정리 연결")}
        value={roomConn}
        options={connOptions}
        onChange={(connection) => void post(room(chatId, "/lite-connection"), { connection }, connection === "follow" ? sw("이 방은 모든 방 공통의 연결을 따라요.") : sw("이 방의 기억 정리 연결을 저장했어요. 다음 정리부터 이 연결을 써요."))}
        hint={sw(`이 방의 ${convo ? "장면 정리 · 장부 · 회상" : "장면 정리 · 장부 · 대사 확인 · 회상"}이 쓰는 연결이에요. 값이 싼 연결을 따로 골라 둘 수 있어요. 뜻으로 찾기(임베딩)는 모든 방이 같은 것을 쓰고, 번역에 쓸 연결을 따로 골라 두었으면 번역은 그 연결이 해요.`)}
      />
      {roomConnGone && <p class="mem-note warn">{sw("이 방이 골라 둔 연결이 없어졌어요. 다시 고르기 전에는 이 방의 기억 정리가 멈춰요.")}</p>}
      {roomConn !== "follow" && !globalConn && <p class="mem-note warn">{sw("'모든 방 공통'의 '기억 정리에 쓸 연결'이 비어 있어요. 이 방은 위에서 고른 연결로 정리하지만, 따로 고르지 않은 방은 정리하지 못하고 뜻으로 찾기(임베딩)는 모든 방에서 쉬어요.")}</p>}
      {(oldLore || oldRules) && (
        <div class="mem-block mem-old-setup">
          <span class="field-label">예전에 적어 둔 배경 설정</span>
          <span class="field-hint">{sw("배경 설정을 적는 화면은 없어졌지만, 이 방에 적어 둔 글이 남아 있어서 지금도 답장에 들어가요. 필요 없으면 비워 주세요.")}</span>
          {oldLore && <pre class="mem-pre">{oldLore}</pre>}
          {oldRules && (
            <>
              <span class="field-hint">진행 규칙</span>
              <pre class="mem-pre">{oldRules}</pre>
            </>
          )}
          <button class="btn small danger" onClick={() => void clearSetup()}>
            비우기
          </button>
        </div>
      )}
      <div class="mem-block">
        <span class="field-label">기억 초기화</span>
        <span class="field-hint">{sw("이 방의 기억을 모두 지우고 메시지 1번부터 다시 정리해요. 누르면 무엇이 지워지는지 먼저 보여 주고, 지우기 전에 사본을 남길지 고를 수 있어요.")}</span>
        <button class="btn small danger" disabled={running(info)} onClick={() => setResetting(true)}>
          기억 초기화
        </button>
      </div>
      {resetting && <ResetSheet onClose={() => setResetting(false)} />}
    </Section>
  );
}

const CLOCK_HINT = {
  real: "문자 방은 메시지를 주고받은 실제 날짜와 시각을 써요. 약속이나 기한이 며칠 남았는지도 그 날짜로 세요.",
  watch:
    "워치가 답장마다 적어 둔 날짜 · 시각 · 날씨를 읽어요. 메시지 글에 날짜 줄이 있으면 그쪽이 먼저예요. 잘못 읽었으면 여기서 바로잡아요. 정한 날짜는 그 메시지부터 다음 날짜가 나올 때까지 이어져요.",
  text: "메시지 글의 날짜 줄과 마리나라 트래커의 날짜에서 저절로 읽어요. 잘못 읽었으면 여기서 바로잡아요. 정한 날짜는 그 메시지부터 다음 날짜가 나올 때까지 이어져요.",
} as const;

function BaseYear({ d, post, chatId }: { d: NonNullable<MmInfo["dates"]>; post: Post; chatId: string }) {
  const { store, clock } = useMem();
  const [year, setYear] = useState("");
  const guess = useMemo(() => {
    const days = [...sceneDaysOf((store?.scenes ?? []).filter((s) => !s.ooc), null).values()];
    if (days.some((day) => day && !day.yearless)) return null;
    return days.find((day) => day?.yearless)?.y ?? null;
  }, [store]);
  const where = clock === "watch" ? "워치 날짜에" : "메시지 글의 날짜 줄에";
  const path = `/lite/chats/${enc(chatId)}/dates/year`;
  const set = d.baseYear ?? null;
  return (
    <div class="mem-year">
      {set ? (
        <div class="mem-recent">
          <span>
            기준 연도 <b>{set}년</b>
          </span>
          <button class="btn small ghost" onClick={() => void post(path, { year: null }, "기준 연도를 지웠어요.", ["info", "store"])}>
            지우기
          </button>
        </div>
      ) : (
        <div class="mem-grid">
          <TextField label="기준 연도" value={year} onValue={(v) => setYear(v.replace(/[^\d]/g, "").slice(0, 4))} placeholder={`예: ${guess ?? new Date().getFullYear()}`} />
          <button
            class="btn small primary"
            disabled={!year.trim()}
            onClick={() => void post(path, { year: Number(year) }, `${Number(year)}년부터 세요.`, ["info", "store"]).then((ok) => ok && setYear(""))}
          >
            이 해부터 세기
          </button>
        </div>
      )}
      <p class="field-hint">
        {set
          ? `연도가 적히지 않은 날짜를 ${set}년부터 세고, 12월 다음에 1월이 오면 다음 해로 넘겨 세요. 연도가 든 날짜(메시지 글의 날짜 줄 · 아래에서 정한 날짜)가 나오면 그쪽이 먼저예요.`
          : `${where} 연도가 없을 때 이 해부터 세요. 12월 다음에 1월이 오면 다음 해로 넘겨 세요.${guess ? ` 장면에 적힌 요일이 맞는 해는 ${guess}년이에요.` : ""}`}
      </p>
    </div>
  );
}

function DatesSection({ info, post, chatId }: { info: MmInfo; post: Post; chatId: string }) {
  const { clock } = useMem();
  const [number, setNumber] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const d = info.dates;
  if (!d) return null;
  const rows: Array<{ at: number; key: string; node: ComponentChildren }> = [];
  for (const f of d.fixes ?? [])
    rows.push({
      at: f.number,
      key: f.id,
      node: (
        <div key={f.id} class="mem-recent">
          <span>
            {sw("메시지 ")}{f.number}번부터 <b>{f.date}{f.time ? ` ${f.time}` : ""}</b>
          </span>
          <button class="btn small ghost" onClick={() => void post(room(chatId, "/dates"), { action: "remove", id: f.id }, "직접 정한 날짜를 지웠어요.", ["info", "store"])}>
            지우기
          </button>
        </div>
      ),
    });
  for (const p of d.pins ?? [])
    rows.push({
      at: p.from,
      key: p.pin,
      node: (
        <div key={p.pin} class="mem-recent">
          <span>
            {sw("메시지 ")}{p.from === p.to ? `${p.from}번` : `${p.from}~${p.to}번`} ({p.count.toLocaleString()}개) <b>{p.date}</b>
          </span>
          <button class="btn small ghost" onClick={() => void post(`/lite/chats/${enc(chatId)}/dates/pin`, { pin: p.pin, date: null }, "묶음으로 정한 날짜를 거뒀어요.", ["info", "store"])}>
            지우기
          </button>
        </div>
      ),
    });
  const fixes = rows.sort((x, y) => x.at - y.at).map((r) => r.node);
  if (clock === "real") {
    if (!fixes.length) return null;
    return (
      <Section title="작중 날짜" tools={<Tag>{d.today ?? "모름"}</Tag>} open={false} hint={CLOCK_HINT.real}>
        {fixes}
      </Section>
    );
  }
  return (
    <Section title="작중 날짜" tools={<Tag>{d.today ?? "모름"}</Tag>} open={false} hint={sw(CLOCK_HINT[clock])}>
      {clock === "watch" && !d.today && (
        <p class="field-hint">워치의 날짜에 연도가 없으면 그 날짜 이름만 기억에 전하고, 며칠이 지났는지는 세지 못해요. 세게 하려면 아래에 기준 연도를 정하거나, 연도가 든 날짜를 여기서 한 번 정해 주세요.</p>
      )}
      <BaseYear d={d} post={post} chatId={chatId} />
      <div class="mem-grid">
        <TextField label={sw("메시지 번호")} value={number} onValue={setNumber} placeholder={sw("비우면 마지막 메시지")} />
        <TextField label="날짜 (연도-월-일)" value={date} onValue={setDate} placeholder="예: 2024-03-01" />
        <TextField label="시각 (없어도 돼요)" value={time} onValue={setTime} placeholder="예: 14:30" />
      </div>
      <button
        class="btn small primary"
        disabled={!date.trim()}
        onClick={() => void post(room(chatId, "/dates"), { action: "add", number: number.trim() ? Number(number) : null, date, time }, "작중 날짜를 정했어요.", ["info", "store"]).then((ok) => ok && (setNumber(""), setDate(""), setTime("")))}
      >
        {sw("이 메시지부터 이 날짜로")}
      </button>
      {fixes}
      <Toggle
        label={sw("메시지 글에서도 날짜 읽기")}
        hint={sw("끄면 메시지 글(상태창 같은 것)의 날짜는 읽지 않고 트래커와 여기서 정한 날짜만 써요. 상태창의 숫자를 날짜로 잘못 읽을 때 꺼요.")}
        checked={d.fromText !== false}
        onChange={(fromText) => void post(room(chatId, "/dates"), { fromText }, fromText ? sw("메시지 글에서도 날짜를 읽어요.") : sw("메시지 글의 날짜는 읽지 않아요."), ["info", "store"])}
      />
    </Section>
  );
}

function CommonSection({ s, conns, onStatus, info, full }: { s: Record<string, any>; conns: Array<{ id: string; name: string; model?: string }>; onStatus: () => Promise<void>; info: MmInfo; full: FullState | null }) {
  const { act } = useMem();
  const recallNow = String(s.recall ?? info.liteRecall?.global ?? RECALL_DEFAULT);
  const attributionNow = String(s.attributionCheck ?? info.attributionCheck?.global ?? ATTR_DEFAULT);
  const [f, setF] = useState({
    connection: String(s.connection ?? ""),
    thinking: String(s.liteThinking ?? "auto"),
    pace: String(s.liteLedgerPace ?? "volume"),
    recall: recallNow,
    toc: String(s.liteRecallToc ?? "short"),
    amount: String(s.recallAmount ?? "normal"),
    length: String(s.chapterLength ?? "normal"),
    style: String(s.recallStyle ?? "natural"),
    attribution: attributionNow,
  });
  useEffect(() => {
    setF({ connection: String(s.connection ?? ""), thinking: String(s.liteThinking ?? "auto"), pace: String(s.liteLedgerPace ?? "volume"), recall: recallNow, toc: String(s.liteRecallToc ?? "short"), amount: String(s.recallAmount ?? "normal"), length: String(s.chapterLength ?? "normal"), style: String(s.recallStyle ?? "natural"), attribution: attributionNow });
  }, [JSON.stringify(s), recallNow, attributionNow]);
  const save = () => {
    const changes: Array<[string, unknown]> = [];
    if (f.connection && f.connection !== (s.connection ?? "")) changes.push(["/settings", { connection: f.connection }]);
    if (f.thinking !== (s.liteThinking ?? "auto")) changes.push(["/settings/lite-thinking", { thinking: f.thinking }]);
    if (f.pace !== (s.liteLedgerPace ?? "volume")) changes.push(["/settings/lite-ledger-pace", { pace: f.pace }]);
    if (f.recall !== recallNow) changes.push(["/settings/recall", { mode: f.recall }]);
    if (f.toc !== (s.liteRecallToc ?? "short")) changes.push(["/settings/lite-recall-toc", { toc: f.toc }]);
    if (f.amount !== (s.recallAmount ?? "normal")) changes.push(["/settings/recall-amount", { amount: f.amount }]);
    if (f.length !== (s.chapterLength ?? "normal")) changes.push(["/settings/chapter-length", { length: f.length }]);
    if (f.style !== (s.recallStyle ?? "natural")) changes.push(["/settings/recall-style", { style: f.style }]);
    if (f.attribution !== attributionNow) changes.push(["/settings/attribution-check", { mode: f.attribution }]);
    if (!changes.length) return toast("바뀐 설정이 없어요.");
    void act(async () => {
      for (const [path, body] of changes) await mm.post(path, body);
      await onStatus();
    }, "설정을 저장했어요.", ["info"]);
  };
  return (
    <Section title="모든 방 공통">
      {full && <FullSwitch full={full} onChanged={onStatus} hint={`${full.keys ? FULL_HINT_ORIGINAL : FULL_HINT} 사실 탭의 +에서도 바꿀 수 있어요.`} />}
      <Select label="기억 정리에 쓸 연결" value={f.connection} options={[...(f.connection ? [] : [["", "고르지 않음"] as [string, string]]), ...conns.map((c) => [c.id, c.model ? `${c.name} (${c.model})` : c.name] as [string, string])]} onChange={(connection) => setF({ ...f, connection })} />
      <Select
        label="정리할 때 생각"
        value={f.thinking}
        options={[
          ["auto", "자동 (추천): 끌 수 있으면 끄고, 못 끄는 모델은 가볍게"],
          ["low", "가볍게"],
          ["medium", "보통"],
          ["high", "깊게"],
        ]}
        onChange={(thinking) => setF({ ...f, thinking })}
        hint={sw("기억 정리와 번역, 회상에 쓰는 생각(추론)이에요. 답장의 생각은 마리나라의 Reasoning Effort에서 따로 정해요. 깊게 할수록 느리고 토큰을 더 써요. 생각하느라 답 쓸 자리가 모자라 답이 비거나 잘리면 자리를 늘려 한 번 더 물어요. Gemini 4(Neon 같은 것)처럼 생각을 끌 수 없는 모델은 정리 한 번마다 생각한 만큼 시간과 값이 더 들어요.")}
      />
      <Select
        label="끝나지 않은 일을 읽는 때"
        value={f.pace}
        options={[
          ["volume", "분량이 쌓였을 때 (추천)"],
          ["reply", "답변마다 (예전 방식)"],
        ]}
        onChange={(pace) => setF({ ...f, pace })}
        hint="답변 뒤에 '끝나지 않은 일'과 '최근 생활'을 고쳐 적는 호출이에요. 부를 때마다 긴 지침과 열린 항목 목록을 다시 보내서, '분량이 쌓였을 때'는 답변 두세 개를 모아 한 번에 읽어요(글이 길면 두 개씩). 그 사이의 대화는 답변 모델이 원문으로 보고 있어요. 대신 방금 지킨 약속이 한두 번 더 끝나지 않은 일로 남아 있을 수 있어요. 바로 읽히려면 한눈에 탭의 '이어서 정리'를 눌러요."
      />
      <Select label="회상 방식" value={f.recall} options={RECALL.map(([v, t]) => [v, sw(t)] as [string, string])} onChange={(recall) => setF({ ...f, recall })} hint={sw(`${RECALL_HINT} '이 방'에서 따로 고를 수도 있어요.`)} />
      {f.recall === "model" && (
        <Select
          label="기억 모델이 읽는 목차"
          value={f.toc}
          options={[
            ["short", "가까운 후보만 (추천)"],
            ["full", "전체 목차 (예전 방식, 50,000자까지)"],
          ]}
          onChange={(toc) => setF({ ...f, toc })}
          hint={sw("답장마다 기억 모델이 지난 장면을 고를 때 읽는 글이에요. '가까운 후보만'은 뜻으로 찾기(임베딩)와 낱말로 추린 장면을 20,000자 안에서 가까운 것부터 내용까지, 그다음은 제목만 읽어요. 나머지는 챕터 제목만 읽어서 호출이 가벼워요. 전체 목차가 20,000자를 넘지 않는 방과 뜻으로 찾기를 쓸 수 없을 때는 저절로 전체 목차를 읽어요.")}
        />
      )}
      <Select
        label="회상 양"
        value={f.amount}
        options={[
          ["less", "적게 (장면 2개, 원문 1곳)"],
          ["normal", "보통 (장면 4개, 가까운 사건 3개, 원문 2곳)"],
          ["more", "많이 (장면 6개, 가까운 사건 6개, 원문 2곳)"],
        ]}
        onChange={(amount) => setF({ ...f, amount })}
      />
      <Select
        label="지난 이야기 흐름 길이"
        value={f.length}
        options={[
          ["short", "짧게 (2,000자, 약 1,000토큰)"],
          ["normal", "보통 (4,000자, 약 2,000토큰, 기본)"],
          ["long", "길게 (8,000자, 약 4,000토큰)"],
          ["full", "아주 길게 (16,000자, 약 8,000토큰)"],
        ]}
        onChange={(length) => setF({ ...f, length })}
        hint={sw("길수록 오래된 챕터의 요약과 세부 사항이 더 많이 들어가지만 답장마다 그만큼 입력이 늘어요. 기억 전체 한도(40,000자) 안에서 나눠 써요.")}
      />
      <Select
        label="캐릭터가 지난 일을 먼저 꺼내는 정도"
        value={f.style}
        options={[
          ["quiet", "은은하게 (꼭 필요할 때만 살짝)"],
          ["natural", "자연스럽게 (상황에 맞으면 먼저 꺼냄)"],
          ["active", "적극적으로 (지난 약속 · 했던 말을 자주 끌어옴)"],
        ]}
        onChange={(style) => setF({ ...f, style })}
        hint="어느 쪽이든 지난 일을 줄줄이 설명하지는 않게 해요."
      />
      <Select label="대사 확인 방식 (모든 방 기본값)" value={f.attribution} options={ATTRIBUTION} onChange={(attribution) => setF({ ...f, attribution })} hint={ATTR_HINT} />
      <button class="btn small primary" onClick={save}>
        저장
      </button>
      {!info.enabled && <p class="field-hint">{sw("이 방은 아직 기억을 쓰지 않아요. '이 방'의 기억 쓰기를 켜면 정리를 시작해요.")}</p>}
    </Section>
  );
}

function LanguageSection({ s, conns, onStatus, info }: { s: Record<string, any>; conns: Array<{ id: string; name: string; model?: string }>; onStatus: () => Promise<void>; info: MmInfo }) {
  const { act, chatId, convo, story } = useMem();
  const init = () => ({
    write: ["ko", "en", "zh"].includes(s.writeLanguage) ? String(s.writeLanguage) : "auto",
    memory: String(s.memoryLanguage ?? "auto"),
    trConn: String(s.translateConnection ?? ""),
    autoTr: s.autoTranslate !== false,
    trQuotes: Boolean(s.translateQuotes),
  });
  const [f, setF] = useState(init);
  useEffect(() => setF(init()), [JSON.stringify(s)]);
  const [rows, setRows] = useState(() => (info.speechMarks ?? []).flatMap((r) => Object.entries(r.marks ?? {}).map(([mark, lang]) => ({ from: r.from, mark, lang }))));
  const saveSpeech = () => {
    const rules = new Map<number, Record<string, string>>();
    for (const r of rows) {
      const from = Math.max(1, Math.floor(Number(r.from) || 1));
      rules.set(from, { ...(rules.get(from) ?? {}), [r.mark]: r.lang });
    }
    void act(() => mm.post(room(chatId, "/speech-marks"), { rules: [...rules].map(([from, marks]) => ({ from, marks })) }), rules.size ? "페르소나 말 표시를 저장했어요. 저장된 대사도 다음 정리 때 언어를 붙여요." : "페르소나 말 표시를 지웠어요.", ["info"]);
  };
  const p = info.translationPrep;
  return (
    <Section title="기억 언어" open={false} hint={sw("정리할 언어는 기억 서재에 저장되는 언어, 넣을 언어는 답장을 만들 때 지시문에 넣는 언어예요. 넣을 언어만 바꾸면 저장된 기억은 그대로 두고 넣을 때만 번역해서 다시 정리할 필요가 없어요.")}>
      {info.chatLang && <p class="field-hint">{sw("이 방은 ")}{({ en: "영어", zh: "중국어" } as Record<string, string>)[info.chatLang] ?? "한국어"}{sw("로 진행되는 것 같아요(최근 메시지 기준).")}</p>}
      {p && p.total > 0 && <p class="field-hint">{p.working ? sw`이 방 기억을 옮기는 중이에요 (${p.total - p.left}/${p.total}줄).` : p.error ? `번역하지 못했어요. 남은 ${p.left}줄은 원래 언어로 들어가요. (${p.error})` : p.left ? `기억 ${p.total}줄 중 ${p.left}줄이 아직 번역되지 않았어요.` : sw`이 방 기억은 넣을 준비가 끝났어요 (${p.total}줄).`}</p>}
      <Select
        label="기억을 정리할 언어 (모든 방 기본값)"
        value={f.write}
        options={[
          ["auto", sw("채팅 언어로 (기본)")],
          ["ko", "한국어로"],
          ["en", "영어로"],
          ["zh", "중국어로 (간체)"],
        ]}
        onChange={(write) => setF({ ...f, write })}
        hint="새로 정리하는 기억부터 그 언어로 저장해요. 이미 정리된 기억은 넣을 때 번역해요. 대사 인용과 이름은 늘 원문 그대로예요."
      />
      <Select
        label={sw("이 방의 기억 정리 언어")}
        value={info.roomWriteLanguage ?? "follow"}
        options={[
          ["follow", "모든 방 설정 따름"],
          ["chat", sw("채팅 언어로")],
          ["ko", "한국어로"],
          ["en", "영어로"],
          ["zh", "중국어로 (간체)"],
        ]}
        onChange={(lang) => void act(() => mm.post(room(chatId, "/write-language"), { lang }), lang === "follow" ? sw("이 방은 모든 방 설정을 따라요.") : sw("이 방의 기억 정리 언어를 저장했어요. 새로 정리하는 기억부터 맞춰요."), ["info"])}
        hint={
          story
            ? "바꾸면 바로 저장돼요. 소설은 처음에 '글 언어로'로 맞춰 둬요: 영어 소설의 기억은 영어로 저장되고, 서재 화면에는 한국어 번역이 같이 보여요. 일본어 글은 아직 일본어로 정리하지 못해서 한국어로 정리해요."
            : "바꾸면 바로 저장돼요."
        }
      />
      {/* 표시마다 다른 언어로 말하는 것은 역할극의 것 (문자 방에서는 뺀다. 예전에 적어 둔 줄이 있는 문자 방에서만, 지울 수 있게 보인다. 소설에서도) */}
      {((!convo && !story) || (info.speechMarks ?? []).length > 0) && (
        <div class="mem-sub-card">
          <b>페르소나 말 표시</b>
          <p class="field-hint">{sw("내 캐릭터가 표시마다 다른 언어로 말할 때 써요. 예를 들어 \"…\"는 영어, […]는 이탈리아어로 정해 두면 기억에 \"(이탈리아어로)\"처럼 무슨 언어로 한 말인지 같이 남아요. 뜻을 바꿀 때는 지우지 말고 그때 메시지 번호로 시작하는 줄을 새로 더해요.")}</p>
          {rows.map((r, i) => (
            <div key={i} class="mem-grid">
              <TextField label={sw("시작 메시지")} value={String(r.from)} onValue={(v) => setRows(rows.map((x, j) => (j === i ? { ...x, from: Number(v) || 1 } : x)))} />
              <Select label="표시" value={r.mark} options={SPEECH_MARKS} onChange={(mark) => setRows(rows.map((x, j) => (j === i ? { ...x, mark } : x)))} />
              <Select label="언어" value={r.lang} options={SPEECH_LANGS} onChange={(lang) => setRows(rows.map((x, j) => (j === i ? { ...x, lang } : x)))} />
              <button class="btn small ghost" onClick={() => setRows(rows.filter((_, j) => j !== i))}>
                빼기
              </button>
            </div>
          ))}
          <div class="btn-row">
            <button class="btn small" onClick={() => setRows([...rows, { from: rows.at(-1)?.from ?? 1, mark: rows.length ? "[" : '"', lang: rows.at(-1)?.lang === "en" ? "it" : "en" }])}>
              <Icon name="plus" />
              줄 더하기
            </button>
            <button class="btn small" onClick={saveSpeech}>
              말 표시 저장
            </button>
          </div>
        </div>
      )}
      <Select
        label="기억을 넣을 언어"
        value={f.memory}
        options={[
          ["auto", "정리한 언어 그대로 (기본, 번역 없음)"],
          ["ko", "한국어"],
          ["en", "영어 (번역해서 넣음)"],
          ["zh", "중국어 (간체로 번역해서 넣음)"],
        ]}
        onChange={(memory) => setF({ ...f, memory })}
      />
      <Select label="번역에 쓸 연결" value={f.trConn} options={[["", "기억 정리 연결 그대로"], ...conns.map((c) => [c.id, c.model ? `${c.name} (${c.model})` : c.name] as [string, string])]} onChange={(trConn) => setF({ ...f, trConn })} />
      <Toggle label="영어 · 중국어 기억을 한국어로 저절로 번역" hint="이 화면에서 볼 때 한국어 번역을 만들어요. 끄면 번역 없는 것은 원래 언어로 보여요." checked={f.autoTr} onChange={(autoTr) => setF({ ...f, autoTr })} />
      <Toggle label="영어 대사도 한국어로 보기" hint="이 화면에서 영어 대사 아래에 번역을 같이 보여 줘요. 기억 칸의 대사는 늘 원문 그대로예요." checked={f.trQuotes} onChange={(trQuotes) => setF({ ...f, trQuotes })} />
      <button
        class="btn small primary"
        onClick={() =>
          void act(async () => {
            await mm.post("/settings/language", { memoryLanguage: f.memory, writeLanguage: f.write, translateConnection: f.trConn, translateQuotes: f.trQuotes, autoTranslate: f.autoTr });
            await onStatus();
          }, "기억 언어를 저장했어요.", ["info"])
        }
      >
        저장
      </button>
    </Section>
  );
}

function EmbeddingSection({ s, status, onStatus, info }: { s: Record<string, any>; status: MmStatus | null; onStatus: () => Promise<void>; info: MmInfo }) {
  const { act, chatId } = useMem();
  const modeOf = () => (s.embedding === null ? "off" : s.embedding?.model ? "manual" : "connection");
  const [mode, setMode] = useState(modeOf);
  const [model, setModel] = useState(String(s.embedding?.model ?? ""));
  useEffect(() => {
    setMode(modeOf());
    setModel(String(s.embedding?.model ?? ""));
  }, [JSON.stringify(s.embedding ?? null)]);
  const e = status?.embedding;
  const save = () =>
    void act(async () => {
      const r = await mm.post<{ model?: string; dimensions?: number }>("/settings/embedding", { mode, model });
      await onStatus();
      if (mode !== "off" && info.enabled) await mm.post(room(chatId, "/start"), {}).catch(() => undefined);
      toast(mode === "off" ? "뜻으로 찾기를 껐어요." : `임베딩을 이었어요: ${r.model} (${r.dimensions}차원${(r.dimensions ?? 0) > 1024 ? ", 색인에는 앞의 1,024개만 간직해요" : ""}). 임베딩이 없는 조각은 아래 '임베딩하기'에서 볼 수 있어요.`);
    }, undefined, ["info"]);
  return (
    <Section title="뜻으로 찾기 (임베딩)" hint="말을 바꿔 물어도 비슷한 지난 장면을 찾아요. 한국어라면 Qwen3-Embedding 이나 bge-m3 같은 다국어 임베딩 모델이 좋아요.">
      <Select
        label="임베딩 모델을 어디서 가져올까요"
        value={mode}
        options={[
          ["connection", "기억 정리 연결의 임베딩 설정 그대로 (추천)"],
          ["manual", "여기서 직접 적기"],
          ["off", "끄기"],
        ]}
        onChange={setMode}
        hint="'그대로'는 위 '기억 정리에 쓸 연결' 계정의 뜻 찾기 임베딩(연결 화면의 계정 고치기에서 정함)을 써요. '직접 적기'는 모델 이름만 바꾸고, 그 계정에 임베딩 연결이 있으면 그 주소와 키로 불러요."
      />
      {mode === "manual" && (
        <label class="field">
          <span class="field-label">직접 적을 임베딩 모델</span>
          <input class="input" list="mem-embed-models" value={model} placeholder="예: qwen/qwen3-embedding-8b" spellcheck={false} onInput={(ev) => setModel((ev.target as HTMLInputElement).value)} />
          <datalist id="mem-embed-models">
            <option value="qwen/qwen3-embedding-8b" />
            <option value="Qwen/Qwen3-Embedding-8B" />
            <option value="BAAI/bge-m3" />
            <option value="Qwen/Qwen3-Embedding-0.6B" />
          </datalist>
        </label>
      )}
      <p class="field-hint">
        지금: {e?.model ? `${e.model} (${e.label ?? ""})` : e?.error ? e.error : mode === "off" ? "꺼져 있어요." : "임베딩 모델을 찾지 못했어요. 연결 화면의 계정에 임베딩 모델을 넣거나 여기서 직접 적어 주세요."}
      </p>
      <p class="field-hint">숫자가 1,024개보다 많은 모델(Qwen3-Embedding-8B 는 4,096개)은 조각마다 앞의 1,024개만 간직해요. 서버 메모리를 아끼려는 것이에요. Qwen3-Embedding 은 앞쪽 숫자에 뜻을 모아 두는 모델이라 찾는 힘이 거의 같아요.</p>
      {info.vectors && (
        <p class="field-hint">
          {sw("이 방: 장면 ")}{info.vectors.total}개 중 {info.vectors.indexed}개 색인
          {info.vectors.error ? `, 최근 색인 실패: ${info.vectors.error}` : ""}
        </p>
      )}
      <button class="btn small primary" disabled={mode === "manual" && !model.trim()} onClick={save}>
        임베딩 저장 · 연결 확인
      </button>
      {/* 임베딩하기 (누르면 지금 만든다) · 누를 때만 만들기. 한눈에 › 서재 상태의 '임베딩' 줄에도 단추가 있다 */}
      <EmbedNow full />
      {/* 이 방의 임베딩만 따로 내려받고 올리기 (백업 탭에도 같은 것이 있다) */}
      <VectorBackup bare />
    </Section>
  );
}
