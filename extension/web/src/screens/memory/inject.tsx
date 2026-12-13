// 한눈에 › 주입 확인: the memory text the next reply gets, its parts and cost, recall, and a recall test.
import { useEffect, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { mm, recallTocWords, room, tokensOf, usageWords, type RecallToc } from "./mm.ts";
import { EmptyNote, MarkButtons, SceneLink, Section, Tag, useMem, useShown } from "./parts.tsx";
import type { MmStatus } from "./home.tsx";
import { sw } from "./words.ts";

interface Reason {
  kind?: string;
  label: string;
  why?: string;
}
interface Report {
  sections?: Array<{ section: string; items: Array<{ id?: string; title: string; reasons?: Reason[] }> }>;
  marks?: Array<{ id: string; title: string; state: "pinned" | "excluded" }>;
}
interface RecallTest {
  picks: Array<{ id: string; title?: string | null; why?: string | null }>;
  used?: string;
  ms?: number;
  candidates?: number;
  alreadyShown?: string | null;
  error?: string | null;
  vectors?: boolean;
  semantic: Array<{ id: string; title?: string | null; score: number; strong?: boolean; event?: string | null }>;
  semanticError?: string | null;
  direct?: { id: string; title?: string | null; hits: string[] } | null;
  raw: Array<{ number: number; text: string }>;
  liteToc?: RecallToc | null;
}
const TITLES: Record<string, string> = {
  chapters: "지난 이야기 흐름",
  overview: "지난 장면들 (한 줄 요약)",
  recalled: "지금 떠오르는 지난 장면",
  near: "뜻이 가까운 지난 사건",
  raw: "원문에서 떠오른 대목",
  facts: "알게 된 사실",
  threads: "아직 끝나지 않은 일",
  selected: "직접 고른 기억",
};

export function InjectTab({ status }: { status: MmStatus | null }) {
  const { info, store, chatId, act, jump, openScene } = useMem();
  const shown = useShown();
  const [report, setReport] = useState<{ chatId: string; data: Report | null; error: string | null } | null>(null);
  const [text, setText] = useState("");
  const [test, setTest] = useState<{ chatId: string; data: RecallTest } | null>(null);
  const prefsKey = `${info?.recallPrefs?.pinned.join(",")}|${info?.recallPrefs?.excluded.join(",")}`;
  useEffect(() => {
    let alive = true;
    mm.get<Report>(room(chatId, "/recall-report"))
      .then((data) => alive && setReport({ chatId, data, error: null }))
      .catch((error) => alive && setReport({ chatId, data: null, error: error instanceof Error ? error.message : String(error) }));
    return () => {
      alive = false;
    };
  }, [chatId, prefsKey, info?.rendered]);
  useEffect(() => {
    setText("");
    setTest(null);
  }, [chatId]);

  if (!info) return <div class="loading">펼치는 중…</div>;
  const rendered = info.rendered ?? "";
  const rc = info.recall ?? {};
  const sceneTitle = (id: string, title?: string | null) => title || store?.scenes.find((s) => s.id === id)?.title || "";
  const mine = report?.chatId === chatId ? report : null;
  const result = test?.chatId === chatId ? test.data : null;

  const parts: Array<{ name: string; size: number }> = [];
  let current = { name: "안내문", size: 0 };
  for (const line of rendered.split("\n")) {
    const head = line.match(/^\[([^\]\n]{1,40})\]/);
    if (/^\[(Memory:|End of memory)/.test(line)) {
      parts.push(current);
      current = { name: "안내문", size: 0 };
    } else if (head) {
      parts.push(current);
      current = { name: head[1]!, size: 0 };
    }
    current.size += line.length + 1;
  }
  parts.push(current);
  const total = parts.reduce((n, p) => n + p.size, 0) || 1;
  const merged = [...parts.reduce((m, p) => m.set(p.name, (m.get(p.name) ?? 0) + p.size), new Map<string, number>())].filter(([, size]) => size > 0).sort((a, b) => b[1] - a[1]);

  const isShown = (id: string) => (mine?.data?.sections ?? []).some((s) => s.items.some((it) => it.id === id));
  const left = (mine?.data?.marks ?? []).filter((m) => m.state === "excluded" || !isShown(m.id));
  const sections = (mine?.data?.sections ?? []).filter((s) => s.items.length);

  return (
    <>
      <p class="field-hint mem-lead">
        지금 지침 틀의 {"{{기억}}"}{sw(" 자리에 들어가는 내용 그대로예요. 떠올린 장면은 답장마다 바뀌어요. 지금은 대략 ")}{tokensOf(rendered).toLocaleString("ko-KR")} 토큰이에요.
      </p>
      {rendered && (
        <Section title="섹션마다 차지하는 양">
          <div class="mem-bars">
            {merged.map(([name, size]) => {
              const pct = Math.round((size / total) * 100);
              return (
                <div key={name} class="mem-bar-row">
                  <span class="mem-bar-name">{name}</span>
                  <span class="mem-bar" aria-hidden="true">
                    <span style={{ width: `${Math.max(1, pct)}%` }} />
                  </span>
                  <small>{pct}%</small>
                </div>
              );
            })}
          </div>
        </Section>
      )}
      {status?.usage && (
        <Section title="기억 비용" hint={sw("기억 서재가 정리, 점검, 번역에 쓴 모델 호출이에요(답장 자체는 빼고, 모든 방 합계). 출력은 생각에 쓴 토큰까지 센 수예요.")}>
          <div class="mem-rows">
            {(
              [
                ["오늘", status.usage.today],
                ["최근 7일", status.usage.week],
              ] as const
            ).map(([label, d]) => (
              <div key={label} class="mem-cost">
                <span>{label}</span>
                <b>호출 {d.calls}번</b>
                <small>{usageWords(d)}</small>
              </div>
            ))}
          </div>
        </Section>
      )}
      {/* 늘 보인다. 아직 답장을 받지 않은 방에서는 언제 채워지는지 알린다 */}
      <Section title={sw("이번 답장에 떠오른 장면")}>
        {rc.at ? (
          <>
            <span class="field-hint">
              {rc.used === "model" ? "기억 모델이 골랐어요" : "빠른 방식으로 골랐어요"}, {((rc.ms ?? 0) / 1000).toFixed(1)}초
              {rc.used === "model" && rc.toc ? `. ${recallTocWords(rc.toc)}` : ""}
            </span>
            {(rc.picks ?? []).length ? (
              <div class="mem-rows">
                {rc.picks!.map((p) => (
                  <button key={p.id} class="mem-link" onClick={() => openScene(p.id)}>
                    <span class="mem-link-id">{p.id}</span>
                    <span class="mem-link-title">{shown(sceneTitle(p.id, p.title) || p.id)}</span>
                    {p.why && <small>{p.why}</small>}
                  </button>
                ))}
              </div>
            ) : (
              <span class="field-hint">고른 장면이 없어요.</span>
            )}
            {(rc.semantic ?? []).length > 0 && (
              <>
                <span class="field-label">뜻이 가까운 장면 (임베딩)</span>
                <span class="mem-links">
                  {rc.semantic!.map((x) => (
                    <SceneLink key={x.id} scene={{ id: x.id, title: sceneTitle(x.id, x.title) || x.id }} label={`${x.score}${x.strong ? " 뚜렷함" : ""}`} />
                  ))}
                </span>
                <span class="field-hint">숫자는 비슷한 정도예요. 다른 장면보다 눈에 띄게 가까운 장면(뚜렷함)은 모델이 놓쳐도 같이 떠올려요.</span>
              </>
            )}
            {(rc.raw?.length ?? 0) > 0 && <span class="field-hint">원문에서 찾은 대목: {rc.raw!.map((x) => `${x.number}번`).join(", ")}</span>}
            {rc.error && <p class="mem-note warn">{rc.error}</p>}
            {rc.semanticError && <p class="mem-note warn">뜻 찾기 오류: {rc.semanticError}</p>}
          </>
        ) : (
          <span class="field-hint">{sw("다음 답장부터 보여요.")}</span>
        )}
      </Section>
      <Section title="회상 시험" hint={sw("보낼 메시지를 적으면, 답장은 만들지 않고 어떤 지난 장면이 떠오를지만 보여 줘요. 기억 모델을 한 번 불러요.")}>
        <label class="field">
          <span class="field-label">{sw("보낼 메시지")}</span>
          <textarea class="textarea mem-area" rows={3} value={text} placeholder="예: 그때 바다에서 했던 약속 기억나?" onInput={(e) => setText((e.target as HTMLTextAreaElement).value)} />
        </label>
        <div class="btn-row">
          <button
            class="btn primary small"
            disabled={!text.trim()}
            onClick={() =>
              void act(async () => {
                setTest({ chatId, data: await mm.post<RecallTest>(room(chatId, "/recall-test"), { text }) });
              }, "회상 시험을 마쳤어요.", [])
            }
          >
            <Icon name="search" />
            시험하기
          </button>
        </div>
        {result && (
          <div class="mem-test">
            <span class="field-label">떠오를 장면</span>
            <span class="field-hint">장면을 통째로, 설정의 회상 양만큼 넣어요.</span>
            {result.picks.length ? (
              <div class="mem-rows">
                {result.picks.map((p) => (
                  <button key={p.id} class="mem-link" onClick={() => openScene(p.id)}>
                    <span class="mem-link-id">{p.id}</span>
                    <span class="mem-link-title">{shown(sceneTitle(p.id, p.title) || p.id)}</span>
                    {p.why && <small>{p.why}</small>}
                  </button>
                ))}
              </div>
            ) : (
              <span class="field-hint">떠오를 장면이 없어요.</span>
            )}
            <span class="field-hint">
              {result.used === "model" ? "기억 모델이 골랐어요" : "빠른 방식으로 골랐어요"}. {((result.ms ?? 0) / 1000).toFixed(1)}초 걸렸고, 회상 후보는 {result.candidates ?? 0}개였어요.
              {result.used === "model" && result.liteToc ? ` ${recallTocWords(result.liteToc, true)}` : ""}
              {result.alreadyShown ? ` ${result.alreadyShown}는 원문이나 전체 장면으로 이미 들어가 있어서 회상 대상이 아니에요.` : ""}
            </span>
            {result.error && <p class="mem-note warn">{result.error}</p>}
            <span class="field-label">뜻이 가까운 장면 (임베딩)</span>
            <span class="field-hint">위에 없는 것은 그 사건만 들어가요.</span>
            {result.vectors ? (
              result.semantic.length ? (
                <div class="mem-rows">
                  {result.semantic.map((x) => (
                    <button key={x.id} class="mem-link" onClick={() => openScene(x.id)}>
                      <span class="mem-link-id">{x.id}</span>
                      <span class="mem-link-title">{shown(sceneTitle(x.id, x.title) || x.id)}</span>
                      <small>
                        {x.score}
                        {x.strong ? " 뚜렷함" : ""}
                        {x.event ? ` 가까운 사건: ${x.event}` : " 장면 개요"}
                      </small>
                    </button>
                  ))}
                </div>
              ) : (
                <span class="field-hint">찾지 못했어요{result.semanticError ? `: ${result.semanticError}` : ""}.</span>
              )
            ) : (
              <span class="field-hint">꺼져 있어요. 설정에서 임베딩 모델을 정하면 켜져요.</span>
            )}
            <span class="field-label">드문 낱말로 찾은 장면</span>
            {result.direct ? (
              <button class="mem-link" onClick={() => openScene(result.direct!.id)}>
                <span class="mem-link-id">{result.direct.id}</span>
                <span class="mem-link-title">{shown(sceneTitle(result.direct.id, result.direct.title) || result.direct.id)}</span>
                <small>{result.direct.hits.join(", ")}</small>
              </button>
            ) : (
              <span class="field-hint">없어요.</span>
            )}
            <span class="field-label">원문에서 찾은 대목</span>
            {result.raw.length ? (
              result.raw.map((x, i) => (
                <div key={i} class="mem-quote">
                  <small>#{x.number}</small>
                  <span class="mem-quote-text">{x.text}</span>
                </div>
              ))
            ) : (
              <span class="field-hint">없어요.</span>
            )}
          </div>
        )}
      </Section>
      {!mine ? (
        <Section title="왜 이 기억이 들어갔나">
          <span class="field-hint">읽는 중…</span>
        </Section>
      ) : mine.error ? (
        <Section title="왜 이 기억이 들어갔나">
          <p class="mem-note warn" role="alert">
            읽지 못했어요. {mine.error}
          </p>
        </Section>
      ) : sections.length || left.length ? (
        <Section title="왜 이 기억이 들어갔나" hint={sw("아래 이유는 보여 주기만 하고, 답장에 넣는 기억의 글에는 들어가지 않아요. '중요'는 정해진 크기 안에서 먼저 넣고, '빼기'는 저절로 넣지 않아요(기록은 지워지지 않고 서재에 그대로 있어요).")}>
          {sections.map((s) => (
            <div key={s.section} class="mem-reasons">
              <span class="field-label">
                {TITLES[s.section] ?? s.section} <span class="mem-count">{s.items.length}</span>
              </span>
              {s.items.map((it, i) => (
                <div key={it.id ?? i} class="mem-reason">
                  <span class="mem-reason-main">
                    <b>{shown(it.title)}</b>
                    {it.id && <small class="field-hint">{it.id}</small>}
                    <span class="mem-tags">
                      {(it.reasons ?? []).map((r, k) => (
                        <span key={k} title={r.why ?? ""}>
                          <Tag tone={r.kind === "pinned" ? "ok" : undefined}>{r.label}</Tag>
                        </span>
                      ))}
                    </span>
                  </span>
                  {it.id && <MarkButtons id={it.id} />}
                </div>
              ))}
            </div>
          ))}
          {left.length > 0 && (
            <div class="mem-reasons">
              <span class="field-label">
                중요하거나 뺀 것 가운데 지금 들어가지 않는 것 <span class="mem-count">{left.length}</span>
              </span>
              {left.map((m) => (
                <div key={m.id} class="mem-reason">
                  <span class="mem-reason-main">
                    <b>{shown(m.title)}</b>
                    <small class="field-hint">{m.id}</small>
                    <span class="mem-tags">
                      <Tag>{m.state === "pinned" ? "중요" : "뺌"}</Tag>
                    </span>
                  </span>
                  <MarkButtons id={m.id} />
                </div>
              ))}
            </div>
          )}
        </Section>
      ) : null}
      <span class="field-label">{sw("답장에 넣는 기억")}</span>
      {rendered ? (
        <pre class="mem-pre">{rendered}</pre>
      ) : (
        <EmptyNote title={info.enabled ? "아직 들어가는 기억이 없어요." : sw("이 방은 기억을 쓰지 않아요.")}>{info.enabled ? undefined : "그래서 {{기억}} 자리에 아무것도 들어가지 않아요. 저장된 기억은 그대로 남아 있어요."}</EmptyNote>
      )}
    </>
  );
}
