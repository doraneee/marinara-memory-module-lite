// The meaning-search index on its own: download and upload (too big for the memory backup).
import { useEffect, useRef, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { pickFile, Toggle } from "../../components/ui.tsx";
import { api, downloadFrom } from "../../lib/api.ts";
import { toast } from "../../lib/store.ts";
import { lite, mm, running } from "./mm.ts";
import { Section, useMem } from "./parts.tsx";
import { sw } from "./words.ts";

export interface VectorsInfo {
  on: boolean;
  model: string | null;
  file: { pieces: number; bytes: number; model: string; dims: number } | null;
  busy: boolean;
  can: boolean;
}
export interface VectorsPut {
  model: string;
  pieces: number;
  added: number;
  had: number;
  apart: number;
  wrong: number;
  total: number;
  before: number;
  after: number;
}

const UPLOAD_MAX = 96 * 1024 * 1024;
const n = (value: number) => value.toLocaleString("ko-KR");
export const sizeWords = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(bytes >= 10 * 1024 * 1024 ? 0 : 1)}MB` : `${Math.max(1, Math.round(bytes / 1024))}KB`);

export function putWords(r: VectorsPut): string {
  const left = [r.had ? `이미 있던 것 ${n(r.had)}개` : "", r.apart ? `지금 장면과 맞지 않는 것 ${n(r.apart)}개` : "", r.wrong ? `숫자의 수가 달라 못 넣는 것 ${n(r.wrong)}개` : ""].filter(Boolean);
  const now = sw`이 방의 조각 ${n(r.total)}개 중 ${n(r.after)}개에 임베딩이 있어요.${r.after < r.total ? " 남은 것은 '임베딩하기'로 만들 수 있어요." : ""}`;
  if (r.added) return `파일의 임베딩 ${n(r.pieces)}개 중 ${n(r.added)}개를 넣었어요.${left.length ? ` ${left.join(", ")}는 넣지 않았어요.` : ""} ${now}`;
  if (r.had && !r.apart && !r.wrong) return sw`파일의 임베딩은 이 방에 이미 다 있어요. 바뀐 것은 없어요. ${now}`;
  if (r.apart && !r.had) return sw("이 방의 지금 장면과 맞는 임베딩이 없어서 아무것도 넣지 않았어요. 다른 방의 임베딩이거나, 기억을 다시 정리해서 장면의 글이 달라진 거예요. 기억 백업을 먼저 넣은 뒤에 올려 주세요.");
  return `새로 넣을 것이 없어요 (${left.join(", ")}). 바뀐 것은 없어요. ${now}`;
}

export function VectorBackup({ bare = false }: { bare?: boolean }) {
  const { info, chatId, reload } = useMem();
  const [state, setState] = useState<VectorsInfo | null>(null);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const [getting, setGetting] = useState(false);
  const [put, setPut] = useState<VectorsPut | null>(null);
  const busy = running(info);
  const load = () =>
    mm
      .get<VectorsInfo>(lite(chatId, "/vectors"))
      .then((next) => (setState(next), setFailed(false)))
      .catch(() => setFailed(true));
  useEffect(() => {
    void load();
  }, [chatId, info?.vectors?.indexed, info?.vectors?.total, busy]);
  useEffect(() => setPut(null), [chatId]);

  const file = state?.file ?? null;
  const download = async () => {
    setGetting(true);
    toast("임베딩 백업을 받는 중이에요. 파일이 크면 조금 걸려요.");
    try {
      await downloadFrom(`/memory-module${lite(chatId, "/vectors/download")}`, "임베딩백업.json");
    } catch (error) {
      toast(error instanceof Error ? error.message : String(error), "error");
    } finally {
      setGetting(false);
    }
  };
  const upload = async () => {
    const picked = await pickFile("");
    if (!picked) return;
    if (picked.size > UPLOAD_MAX) {
      toast(`임베딩 백업이 너무 커요 (${sizeWords(UPLOAD_MAX)}까지).`, "error");
      return;
    }
    setSending(true);
    setPut(null);
    try {
      const result = await api.sendFile<VectorsPut>(`/memory-module${lite(chatId, "/vectors/upload")}`, picked);
      setPut(result);
      toast(result.added ? `임베딩 ${n(result.added)}개를 넣었어요.` : "새로 넣은 임베딩은 없어요.");
      await Promise.all([load(), reload(["info"])]);
    } catch (error) {
      toast(error instanceof Error ? error.message : String(error), "error");
    } finally {
      setSending(false);
    }
  };

  const now = failed ? "임베딩이 얼마나 있는지 읽지 못했어요." : !state ? "세는 중…" : file ? sw`이 방의 임베딩: 조각 ${n(file.pieces)}개, ${sizeWords(file.bytes)} (${file.model})` : sw("이 방에는 아직 임베딩이 없어요.");
  const why = !state
    ? ""
    : !state.on
      ? "뜻으로 찾기가 꺼져 있어요. 켠 뒤에 올릴 수 있어요."
      : file && state.model && file.model.toLowerCase() !== state.model.toLowerCase()
        ? `지금 임베딩 모델(${state.model})과 달라서 이 임베딩은 찾기에 쓰이지 않아요. 지금 모델의 임베딩은 새로 만들어야 해요('임베딩하기').`
        : "";
  const body = (
    <>
      <span class="field-hint">{now}</span>
      {why && <span class="field-hint">{why}</span>}
      <div class="btn-row">
        <button class="btn small" disabled={!file || getting} onClick={() => void download()}>
          <Icon name="download" />
          {getting ? "받는 중…" : "임베딩 내려받기"}
        </button>
        <button class="btn small" disabled={busy || sending || !state?.on || !state.can} onClick={() => void upload()}>
          <Icon name="upload" />
          {sending ? "올리는 중…" : "임베딩 올리기"}
        </button>
      </div>
      {busy && <span class="field-hint">정리하는 중에는 올릴 수 없어요. 지금 내려받으면 지금까지 만든 임베딩만 들어 있어요.</span>}
      {put && <p class="mem-note">{putWords(put)}</p>}
    </>
  );
  const hint = "뜻으로 찾기 색인(임베딩)만 따로 주고받아요. 색인은 커서 기억 백업에는 8MB까지만 들어가요. 기억 백업을 먼저 넣고 그다음에 이 파일을 올리면, 지금 장면과 맞는 것만 넣어서 임베딩을 다시 만들지 않아도 돼요. 지금 있는 임베딩은 지우지 않아요.";
  if (bare)
    return (
      <div class="mem-vectors">
        <b>{sw("이 방의 임베딩 백업")}</b>
        <span class="field-hint">{hint}</span>
        {body}
      </div>
    );
  return (
    <Section title="임베딩 백업" hint={hint}>
      {body}
    </Section>
  );
}

export interface EmbedView {
  on: boolean;
  model: string | null;
  manual: boolean;
  total: number | null;
  left: number | null;
  tidying: boolean;
  job: { state: "running" | "done" | "stopped" | "failed"; done: number; error: string | null; startedAt: string; finishedAt: string | null } | null;
  started?: boolean;
}

export function useEmbed() {
  const { info, chatId, reload } = useMem();
  const [view, setView] = useState<EmbedView | null>(null);
  const [failed, setFailed] = useState(false);
  const [doing, setDoing] = useState(false);
  const tidying = running(info);
  const say = (error: unknown) => toast(error instanceof Error ? error.message : String(error), "error");
  const load = () =>
    mm
      .get<EmbedView>(lite(chatId, "/embed"))
      .then((next) => (setView(next), setFailed(false)))
      .catch(() => setFailed(true));
  useEffect(() => {
    void load();
  }, [chatId, tidying, info?.vectors?.indexed, info?.vectors?.total, info?.scenes?.count]);
  const state = view?.job?.state ?? null;
  useEffect(() => {
    if (state !== "running") return;
    const timer = setInterval(() => void load(), 2000);
    return () => clearInterval(timer);
  }, [state, chatId]);
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (last.current === "running" && state && state !== "running") {
      const job = view!.job!;
      if (state === "done") toast(`임베딩을 다 만들었어요 (조각 ${n(job.done)}개).`);
      else if (state === "stopped") toast("임베딩을 멈췄어요. 만든 데까지는 남아 있어요.");
      else toast(`임베딩이 멈췄어요. ${job.error ?? ""}`, "error");
      void reload(["info"]);
    }
    last.current = state;
  }, [state]);
  useEffect(() => {
    last.current = null;
  }, [chatId]);

  const start = async () => {
    setDoing(true);
    try {
      const next = await mm.post<EmbedView>(lite(chatId, "/embed"));
      setView(next);
      if (!next.started && next.job?.state !== "running") toast("임베딩은 이미 다 만들어져 있어요.");
    } catch (error) {
      say(error);
    } finally {
      setDoing(false);
    }
  };
  const stop = () =>
    mm
      .post<EmbedView>(lite(chatId, "/embed/stop"))
      .then(setView)
      .catch(say);
  const setManual = async (manual: boolean) => {
    try {
      await mm.post("/settings/lite-embed-manual", { manual });
      toast(manual ? "임베딩은 이제 '임베딩하기'를 누를 때만 만들어요." : "임베딩을 다시 저절로 만들어요.");
      await load();
    } catch (error) {
      say(error);
    }
  };
  return { view, failed, doing, tidying, start, stop, setManual };
}

export function embedWords(view: EmbedView, bare = false): string {
  const total = view.total ?? 0;
  const left = view.left ?? 0;
  const job = view.job;
  if (job?.state === "running") return `임베딩하는 중이에요: 조각 ${n(total)}개 중 ${n(total - left)}개가 있어요 (이번에 ${n(job.done)}개 만듦).${view.tidying ? " 지금 도는 정리가 끝나면 이어서 해요." : ""}`;
  const head = bare ? "" : "임베딩: ";
  if (!total) return `${head}아직 임베딩할 장면이 없어요.`;
  if (left) return `${head}조각 ${n(total)}개 중 ${n(total - left)}개가 있어요. ${view.manual ? "나머지는 '임베딩하기'를 누르면 만들어요." : "나머지는 다음 정리 때 저절로 만들고, 지금 만들려면 '임베딩하기'를 눌러요."}`;
  return `${head}조각 ${n(total)}개가 모두 있어요.`;
}

export function EmbedNow({ full = false }: { full?: boolean }) {
  const { view, failed, doing, tidying, start, stop, setManual } = useEmbed();

  if (!view) return full ? <span class="field-hint">{failed ? "임베딩이 얼마나 있는지 읽지 못했어요." : "세는 중…"}</span> : null;
  const manualSwitch = full ? (
    <Toggle
      label="임베딩은 누를 때만 만들기"
      hint="꺼 두면(처음 모습) 기억을 정리하거나 고칠 때마다 저절로 만들어요. 켜면 '임베딩하기'를 누를 때만 만들어요. 서재를 다 고친 뒤에 한 번에 만들고 싶을 때 켜요. 임베딩이 없는 조각은 뜻으로 찾기에서 빠지고 낱말로만 찾아요. 모든 방에 같이 적용돼요."
      checked={view.manual}
      onChange={(manual) => void setManual(manual)}
    />
  ) : null;
  if (!view.on || !view.model) return manualSwitch;
  const left = view.left ?? 0;
  const job = view.job;
  const on = job?.state === "running";
  const words = embedWords(view);
  return (
    <div class="mem-embed">
      <span class="field-hint">{words}</span>
      {job?.state === "failed" && job.error && <p class="mem-note warn">임베딩이 멈췄어요. {job.error}</p>}
      {full && !on && tidying && left > 0 && !view.manual && <span class="field-hint">지금 정리하는 중이에요. 임베딩은 이 정리의 맨 끝에 만들어서, 정리가 끝날 때까지는 숫자가 그대로예요.</span>}
      <div class="btn-row">
        {on ? (
          <button class="btn small" onClick={() => void stop()}>
            <Icon name="stop" />
            임베딩 멈추기
          </button>
        ) : (
          <button class="btn small" disabled={doing || tidying || !left} onClick={() => void start()}>
            <Icon name="scan" />
            임베딩하기
          </button>
        )}
      </div>
      {!on && tidying && left > 0 && <span class="field-hint">정리하는 중에는 누를 수 없어요. 정리가 끝난 뒤에 눌러 주세요.</span>}
      {manualSwitch}
    </div>
  );
}
