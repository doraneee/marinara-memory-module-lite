// 할 일: open threads (promises, feelings, states, secrets, pending), filters, closing several, undo.
import { useEffect, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { SelectBox } from "../../components/Library.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { deadlineLabel, lite, enc, isGroup, KIND, KIND_ORDER, lastMention, listText, mm, OLD_AFTER, quoteLine, room, sceneOf, storyReach, type MmThread, type ThreadKind } from "./mm.ts";
import { EmptyNote, Ko, MarkButtons, MoreButton, SceneLink, Section, Tag, TextField, useMem, useShown } from "./parts.tsx";
import { sw } from "./words.ts";

function ThreadCard({ t, onOpen, pick, picked, onPick, badge }: { t: MmThread; onOpen: () => void; pick?: boolean; picked?: boolean; onPick?: () => void; badge?: string | null }) {
  const { info } = useMem();
  const shown = useShown();
  const closed = t.status !== "open";
  const who = [t.who, t.toward].filter(Boolean).join(" → ");
  const when = t.due ? `약속한 때 ${[t.due.date, t.due.time].filter(Boolean).join(" ")}` : t.period ? `기간 ${t.period.from.slice(2, 10)}~${t.period.to.slice(2, 10)}` : "";
  return (
    <div class={`mem-thread${closed ? " is-off" : ""}`} data-tid={t.id}>
      {pick && (
        <button class="mem-pick" aria-label={`${t.id} 고르기`} aria-pressed={picked} onClick={onPick}>
          <SelectBox on={Boolean(picked)} />
        </button>
      )}
      <button class="mem-card-main" onClick={onOpen}>
        <span class="mem-tags">
          {badge && <span class="mem-badge">{badge}</span>}
          <Tag tone={closed ? undefined : "ink"}>{t.plan ? "작가 계획" : KIND[t.kind] ?? t.kind}</Tag>
          {info?.recallPrefs?.pinned.includes(t.id) && <Tag tone="ok">중요</Tag>}
          {info?.recallPrefs?.excluded.includes(t.id) && <Tag tone="warn">뺌</Tag>}
        </span>
        <b class="mem-title">{shown(t.title)}</b>
        {t.latest && !closed && <span class="mem-now">지금: {shown(t.latest.text)}</span>}
        <span class="mem-meta">
          <span>{t.id}</span>
          {who && <span>{who}</span>}
          {when && <span>{when}</span>}
          {(t.unaware?.length ?? 0) > 0 && <span>모름: {t.unaware!.join(", ")}</span>}
          {(t.guess?.length ?? 0) > 0 && <span>짐작만: {t.guess!.join(", ")}</span>}
          {closed && <span>닫힘: {shown(t.closed?.how)}</span>}
        </span>
      </button>
      {!pick && <MoreButton label={`${t.id} 항목 고치기`} onClick={onOpen} />}
    </div>
  );
}

export function LedgerTab({ focus }: { focus: string | null }) {
  const { info, threads, act, chatId, actions, log, trim, jump } = useMem();
  const [filter, setFilter] = useState<"all" | "old" | ThreadKind>("all");
  const [who, setWho] = useState("all");
  const [edit, setEdit] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (focus) setEdit(focus);
  }, [focus]);
  if (!threads || !info) return <div class="loading">펼치는 중…</div>;

  const reach = storyReach(info, threads);
  const isOld = (t: MmThread) => reach - lastMention(t) >= OLD_AFTER;
  const open = threads.filter((t) => t.status === "open");
  const closed = threads.filter((t) => t.status !== "open");
  const plans = open.filter((t) => t.plan);
  const people = [...new Set(open.flatMap((t) => [t.who, t.toward]).filter(Boolean).flatMap((n) => String(n).split(/\s*[·,]\s*/)))];
  const match = (t: MmThread) => {
    if (who !== "all" && ![t.who, t.toward].some((n) => n && String(n).includes(who))) return false;
    if (filter === "all") return true;
    if (filter === "old") return isOld(t);
    return t.kind === filter;
  };
  const dueOf = (t: MmThread) => t.due?.date || t.period?.to || "";
  const byDue = (a: MmThread, b: MmThread) => (dueOf(a) ? 0 : 1) - (dueOf(b) ? 0 : 1) || dueOf(a).localeCompare(dueOf(b));
  const groups = KIND_ORDER.map((k) => [k, open.filter((t) => t.kind === k && !t.plan && match(t)).sort(k === "promise" ? byDue : () => 0)] as const).filter(([, l]) => l.length);
  const visible = open.filter((t) => !t.plan && match(t));
  const thread = edit ? threads.find((t) => t.id === edit) : null;
  const lastUndo = actions[0]?.undo ? actions[0] : null;
  const toggle = (id: string) => {
    const next = new Set(picked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setPicked(next);
  };
  const bulkClose = async () => {
    const ids = [...picked];
    const done: string[] = [];
    const ok = await act(async () => {
      try {
        for (const id of ids) {
          await mm.post(room(chatId, `/threads/${enc(id)}/close`), { how: "직접 닫음" });
          done.push(id);
        }
      } finally {
        if (done.length)
          log(`${done.join(", ")} 닫음`, async () => {
            for (const id of done) await mm.post(room(chatId, `/threads/${enc(id)}/reopen`));
          });
      }
    }, `${ids.length}개를 닫았어요. 위의 '되돌리기'로 다시 열 수 있어요.`, ["threads", "info"]);
    if (ok) {
      setPicked(new Set());
      setPicking(false);
    }
  };

  const bulkRemove = async () => {
    const ids = [...picked];
    if (!(await confirm(`항목 ${ids.length}개를 지울까요?`, { body: "기억에서 아예 지워요. 다시 정리해도 되살아나지 않고, 되돌릴 수 없어요. 끝난 일이면 '닫기'가 나아요.", ok: "지우기", danger: true }))) return;
    const ok = await act(async () => {
      for (const id of ids) await mm.del(lite(chatId, `/threads/${enc(id)}`));
    }, `항목 ${ids.length}개를 지웠어요.`, ["threads", "info"]);
    if (ok) {
      setPicked(new Set());
      setPicking(false);
    }
  };

  return (
    <>
      <p class="field-hint mem-lead">
        약속 · 감정 · 상태 · 비밀 · 미해결 일이에요. ⋮ 를 누르면 고치거나 지우고, 잘못 닫힌 것은 다시 열고, 끝난 일은 닫아요. 직접 고친 것은 다시 써도 남아요. 여러 개를 말로 한꺼번에 닫거나 고치려면{" "}
        {/* "끝나지 않은 일에서 A와 B를 제외하고 나머지를 닫아 줘" 같은 부탁은 AI 정리(curate.tsx)에서 */}
        <button class="mem-inline" onClick={() => jump({ tab: "curate" })}>
          AI 정리
        </button>
        에 부탁할 수 있어요.
      </p>
      {lastUndo && (
        <div class="mem-note" role="status">
          <span>{lastUndo.text}</span>
          <button
            class="btn small"
            onClick={() =>
              void act(async () => {
                await lastUndo.undo!();
                lastUndo.undo = null;
                lastUndo.text += " (되돌림)";
              }, "되돌렸어요.", ["threads", "info"])
            }
          >
            <Icon name="undo" />
            되돌리기
          </button>
        </div>
      )}
      {plans.length > 0 && (
        <Section
          title="작가 계획"
          count={plans.length}
          hint={
            trim
              ? sw("작가 계획은 쓰지 않기로 해서, 답장에 넣지 않고 새로 만들지도 않아요. 예전에 남은 것은 여기서 닫거나 지울 수 있어요.")
              : sw("OOC(이야기 밖 대화)에서 정한 앞으로의 전개예요. 답장에는 기본으로 '감추는 것'(답 없는 한 줄)만 '아직 밝히지 말 것'으로 들어가서, 인물이 미리 알아채지 않아요. 이야기에서 다 드러나면 닫혀요.")
          }
        >
          {/* 덜어 낸 방: 답장에 넣지 않으니 '답까지 넣기'를 고를 것도 없다 */}
          {!trim && (
          <button
            class={`chip${info.planAnswers ? " on" : ""}`}
            aria-pressed={Boolean(info.planAnswers)}
            onClick={() =>
              void act(() => mm.post(room(chatId, "/plan-answers"), { on: !info.planAnswers }), info.planAnswers ? sw("작가 계획은 감추는 것만 답장에 넣어요.") : sw("작가 계획의 답까지 답장에 넣어요."), ["info"])
            }
          >
            {info.planAnswers ? "답까지 넣는 중" : "답은 넣지 않는 중"}
          </button>
          )}
          {!trim && info.planAnswers && <p class="field-hint">답까지 넣으면 복선을 맞춰 깔기는 쉬워지지만, AI 가 인물 생각이나 서술에 답을 흘릴 수 있어요.</p>}
          {plans.map((t) => (
            <ThreadCard key={t.id} t={t} onOpen={() => setEdit(t.id)} />
          ))}
        </Section>
      )}
      <div class="mem-chips" role="group" aria-label="거르기">
        {(
          [
            ["all", "전체"],
            ["old", `오래됨 ${open.filter((t) => !t.plan && isOld(t)).length}`],
            ...KIND_ORDER.map((k) => [k, KIND[k]] as const),
          ] as Array<[typeof filter, string]>
        ).map(([key, label]) => (
          <button key={key} class="chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
        {people.length > 0 && (
          <select class="select mem-who" aria-label="사람으로 거르기" value={who} onChange={(e) => setWho((e.target as HTMLSelectElement).value)}>
            <option value="all">모든 사람</option>
            {people.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        )}
      </div>
      {filter === "old" && <p class="field-hint">{sw("메시지가 ")}{OLD_AFTER}개 넘게 쌓이도록 말이 없는 일이에요. 끝났는지 보고 여럿 골라 닫을 수 있어요.</p>}
      {visible.length > 0 && (
        <div class="btn-row">
          <button
            class="btn small"
            aria-pressed={picking}
            onClick={() => {
              setPicking(!picking);
              setPicked(new Set());
            }}
          >
            <Icon name="check" />
            {picking ? "고르기 끝" : "여럿 골라 닫거나 지우기"}
          </button>
          {picking && (
            <button class="btn small ghost" onClick={() => setPicked(new Set(visible.map((t) => t.id)))}>
              보이는 {visible.length}개 모두
            </button>
          )}
        </div>
      )}
      {!groups.length && !plans.length && <EmptyNote title="열린 항목이 없어요." />}
      {groups.map(([kind, list]) => (
        <Section key={kind} title={KIND[kind]} count={list.length}>
          {list.map((t) => (
            <ThreadCard key={t.id} t={t} onOpen={() => setEdit(t.id)} pick={picking} picked={picked.has(t.id)} onPick={() => toggle(t.id)} />
          ))}
        </Section>
      ))}
      {closed.length > 0 && (
        <Section title="닫힌 항목" count={closed.length} open={false}>
          {closed.map((t) => (
            <ThreadCard key={t.id} t={t} onOpen={() => setEdit(t.id)} />
          ))}
        </Section>
      )}
      <OocPanel />
      {picking && picked.size > 0 && (
        <div class="mem-bulk" role="region" aria-label="고른 항목">
          <span>{picked.size}개 고름</span>
          <button class="btn small danger" onClick={() => void bulkRemove()}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn small primary" onClick={() => void bulkClose()}>
            고른 것 닫기
          </button>
        </div>
      )}
      {thread && <ThreadSheet key={thread.id} t={thread} onClose={() => setEdit(null)} />}
    </>
  );
}

export function PromisesTab({ focus }: { focus: string | null }) {
  const { info, threads, clock } = useMem();
  const [edit, setEdit] = useState<string | null>(null);
  useEffect(() => {
    if (focus) setEdit(focus);
  }, [focus]);
  if (!threads || !info) return <div class="loading">펼치는 중…</div>;
  const promises = threads.filter((t) => t.kind === "promise" && !t.mergedInto);
  const state = new Map((info.deadlines ?? []).map((d) => [d.id, d]));
  const dueOf = (t: MmThread) => t.due?.date || t.period?.to || "";
  const open = promises.filter((t) => t.status === "open");
  const overdue = open.filter((t) => state.get(t.id)?.state === "overdue").sort((a, b) => dueOf(a).localeCompare(dueOf(b)));
  const ahead = open
    .filter((t) => !overdue.includes(t))
    .sort((a, b) => (dueOf(a) ? 0 : 1) - (dueOf(b) ? 0 : 1) || dueOf(a).localeCompare(dueOf(b)) || (b.latest?.number ?? b.openedAt?.number ?? 0) - (a.latest?.number ?? a.openedAt?.number ?? 0));
  const ended = promises.filter((t) => t.status !== "open").sort((a, b) => (b.closed?.at?.number ?? 0) - (a.closed?.at?.number ?? 0));
  const badge = (t: MmThread) => {
    const d = state.get(t.id);
    if (!d) return null;
    if (d.state === "shelved") return "기한 지나고 한동안 말 없음";
    return d.state === "unknown" ? null : deadlineLabel(d);
  };
  const thread = edit ? threads.find((t) => t.id === edit) : null;
  return (
    <>
      <p class="field-hint mem-lead">{sw("이 방의 약속만 모아 봐요. 지킬 약속은 기한이 가까운 것부터, 끝난 약속은 어떻게 끝났는지와 함께 남아요. '중요'로 두면 기억 칸이 모자라도 늘 먼저 들어가요.")}</p>
      {!open.length && !ended.length && <EmptyNote title="아직 약속이 없어요.">정리가 끝나면 이야기 속 약속이 여기에 모여요.</EmptyNote>}
      {overdue.length > 0 && (
        <Section title="기한 지난 약속" count={overdue.length} hint={`${clock === "real" ? "오늘 날짜로" : "작중 날짜로"} 기한이 지났는데 아직 지켰다는 말이 없는 약속이에요. 지켰거나 깨졌으면 닫아 주세요.`}>
          {overdue.map((t) => (
            <ThreadCard key={t.id} t={t} badge={badge(t)} onOpen={() => setEdit(t.id)} />
          ))}
        </Section>
      )}
      {ahead.length > 0 && (
        <Section title="지켜야 할 약속" count={ahead.length}>
          {ahead.map((t) => (
            <ThreadCard key={t.id} t={t} badge={badge(t)} onOpen={() => setEdit(t.id)} />
          ))}
        </Section>
      )}
      {ended.length > 0 && (
        <Section title="끝난 약속" count={ended.length} open={false} hint="지킨 것 · 깨진 것 · 취소된 것">
          {ended.map((t) => (
            <ThreadCard key={t.id} t={t} onOpen={() => setEdit(t.id)} />
          ))}
        </Section>
      )}
      {thread && <ThreadSheet key={thread.id} t={thread} onClose={() => setEdit(null)} />}
    </>
  );
}

function ThreadSheet({ t, onClose }: { t: MmThread; onClose: () => void }) {
  const { act, chatId, info, store } = useMem();
  const shown = useShown();
  const group = isGroup(info, store);
  const closed = t.status !== "open";
  const [f, setF] = useState({
    title: t.title,
    who: String(t.who ?? "").split("·").join(", "),
    toward: String(t.toward ?? "").split("·").join(", "),
    detail: t.detail ?? "",
    latest: t.latest?.text ?? "",
    mystery: t.mystery ?? "",
    need: t.need ?? "",
    dueDate: t.due?.date ?? "",
    dueTime: t.due?.time ?? "",
    unaware: listText(t.unaware),
    guess: listText(t.guess),
  });
  const set = (patch: Partial<typeof f>) => setF((prev) => ({ ...prev, ...patch }));
  const start = sceneOf(store, t.openedAt?.number);
  const latest = sceneOf(store, t.latest?.number);
  const end = sceneOf(store, t.closed?.evidence?.[0]?.number);
  const save = async () => {
    const body: Record<string, string> = { title: f.title, detail: f.detail };
    if (!t.plan) Object.assign(body, { who: f.who, toward: f.toward, latest: f.latest });
    if (t.plan) body.mystery = f.mystery;
    if (t.kind === "emotion") body.need = f.need;
    if (t.kind === "promise" || t.kind === "pending") Object.assign(body, { dueDate: f.dueDate, dueTime: f.dueTime });
    if (group) Object.assign(body, { unaware: f.unaware, guess: f.guess });
    if (await act(() => mm.post(room(chatId, `/threads/${enc(t.id)}/edit`), body), `${t.id} 항목을 저장했어요.`, ["threads", "info"])) onClose();
  };
  const closeIt = async () => {
    if (!(await confirm(`${t.id} 을(를) 끝난 일로 닫을까요?`, { body: "닫은 일은 기억 칸에 '끝난 일'로만 남아요. 다시 열 수 있어요.", ok: "닫기" }))) return;
    if (await act(() => mm.post(room(chatId, `/threads/${enc(t.id)}/close`), { how: "직접 닫음" }), `${t.id} 항목을 닫았어요.`, ["threads", "info"])) onClose();
  };
  const reopen = async () => {
    if (await act(() => mm.post(room(chatId, `/threads/${enc(t.id)}/reopen`)), `${t.id} 항목을 다시 열었어요.`, ["threads", "info"])) onClose();
  };
  const remove = async () => {
    if (!(await confirm(`${t.id} 항목을 지울까요?`, { body: "기억에서 아예 지워요. 다시 정리해도 되살아나지 않고, 되돌릴 수 없어요.", ok: "지우기", danger: true }))) return;
    if (await act(() => mm.del(lite(chatId, `/threads/${enc(t.id)}`)), `${t.id} 항목을 지웠어요.`, ["threads", "info"])) onClose();
  };
  return (
    <Sheet
      title={
        <>
          {t.id}
          <span class="mem-sub">
            {t.plan ? "작가 계획" : KIND[t.kind]}
            {closed ? ", 닫힘" : ""}
          </span>
        </>
      }
      onClose={onClose}
      full
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void remove()}>
            <Icon name="trash" />
            지우기
          </button>
          {closed ? (
            <button class="btn small" onClick={() => void reopen()}>
              다시 열기
            </button>
          ) : (
            <button class="btn small" onClick={() => void closeIt()}>
              끝난 일로 닫기
            </button>
          )}
          <button class="btn primary" onClick={() => void save()}>
            저장
          </button>
        </div>
      }
    >
      <div class="mem-sheet-tools">{!closed && <MarkButtons id={t.id} />}</div>
      {t.latest && (
        <p class="mem-note">
          <span>
            지금{t.latest.at ? ` (${t.latest.at})` : ""}: <b>{shown(t.latest.text)}</b>
          </span>
        </p>
      )}
      {closed && t.closed?.how && <p class="field-hint">어떻게 끝났나: {shown(t.closed.how)}</p>}
      <TextField label="제목" value={f.title} onValue={(title) => set({ title })} />
      <Ko text={t.title} />
      {!t.plan && (
        <div class="mem-grid">
          <TextField label="누구의 일" value={f.who} onValue={(who) => set({ who })} placeholder="여럿이면 쉼표" />
          <TextField label="누구에게" value={f.toward} onValue={(toward) => set({ toward })} placeholder="없으면 비워요" />
        </div>
      )}
      <TextField label="설명" value={f.detail} onValue={(detail) => set({ detail })} long rows={3} />
      <Ko text={t.detail} />
      {!t.plan && <TextField label="지금 상태 (비우면 그대로)" value={f.latest} onValue={(latest) => set({ latest })} />}
      {t.plan && <TextField label={sw("감추는 것 (답 없이, 답장에 기본으로 들어가는 줄)")} value={f.mystery} onValue={(mystery) => set({ mystery })} placeholder="다음 장부 정리 때 저절로 적혀요" />}
      {t.kind === "emotion" && <TextField label="풀리려면" value={f.need} onValue={(need) => set({ need })} />}
      {(t.kind === "promise" || t.kind === "pending") && (
        <div class="mem-grid">
          <TextField label="기한 날짜 (작중)" value={f.dueDate} onValue={(dueDate) => set({ dueDate })} placeholder="예: 24-10-20 (비우면 기한 없음)" />
          <TextField label="기한 시각" value={f.dueTime} onValue={(dueTime) => set({ dueTime })} placeholder="예: 17:00" />
        </div>
      )}
      {group && (
        <div class="mem-grid">
          <TextField label="아직 모르는 인물" value={f.unaware} onValue={(unaware) => set({ unaware })} placeholder="모두 알면 비워요" />
          <TextField label="짐작만 하는 인물" value={f.guess} onValue={(guess) => set({ guess })} placeholder="없으면 비워요" />
        </div>
      )}
      {(start || latest || end) && (
        <div class="mem-links">
          {start && <SceneLink scene={start} label="에서 시작" />}
          {latest && latest !== start && <SceneLink scene={latest} label="에서 바뀜" />}
          {end && <SceneLink scene={end} label="에서 끝남" />}
        </div>
      )}
      {t.cause && <p class="field-hint">원인: {shown(t.cause)}</p>}
      {t.evidence?.[0] && (
        <div class="mem-quote">
          <small>처음 원문 #{t.evidence[0].number}</small>
          <blockquote>{quoteLine(t.evidence[0]).text}</blockquote>
        </div>
      )}
    </Sheet>
  );
}

function OocPanel() {
  const { act, chatId, trim } = useMem();
  const [list, setList] = useState<{ items: Array<{ id: string; number: number; role: string; ooc: boolean; set?: boolean | null; preview: string }> } | null>(null);
  const [number, setNumber] = useState("");
  const ROLE: Record<string, string> = { user: "내 말", assistant: "AI", narrator: "해설" };
  const send = (body: unknown) =>
    void act(async () => {
      setList(await mm.post(room(chatId, "/ooc"), body));
    }, "저장했어요. 새로 정리하는 기억부터 맞춰요.", []);
  return (
    <Section
      title={sw("OOC 로 본 메시지")}
      count={list ? list.items.filter((m) => m.ooc).length : undefined}
      open={false}
      hint={
        trim
          ? sw("'OOC', '(OOC', '((' 로 시작하는 내 메시지와 거기에 이야기 밖으로 답한 AI 메시지는 장면 · 사실에 넣지 않아요. 잘못 본 메시지는 여기서 바로잡아요.")
          : sw("'OOC', '(OOC', '((' 로 시작하는 내 메시지와 거기에 이야기 밖으로 답한 AI 메시지는 장면 · 사실 · 수첩에 넣지 않아요. 거기서 정한 앞으로의 전개만 작가 계획으로 남겨요. 잘못 본 메시지는 여기서 바로잡아요.")
      }
    >
      {!list ? (
        <button class="btn small" onClick={() => void act(async () => setList(await mm.get(room(chatId, "/ooc"))), undefined, [])}>
          불러오기
        </button>
      ) : list.items.length ? (
        list.items.map((m) => (
          <div key={m.id} class="mem-sub-card">
            <span class="mem-meta">
              <span>#{m.number}</span>
              <span>{ROLE[m.role] ?? m.role}</span>
              <span>{m.ooc ? "OOC 로 봄" : "이야기로 봄"}</span>
              {m.set != null && <span>직접 정함</span>}
            </span>
            <span class="field-hint">{m.preview}</span>
            <div class="btn-row">
              {m.ooc ? (
                <button class="btn small ghost" onClick={() => send({ id: m.id, ooc: false })}>
                  이야기로 보기
                </button>
              ) : (
                <button class="btn small ghost" onClick={() => send({ id: m.id, ooc: true })}>
                  OOC 로 보기
                </button>
              )}
              {m.set != null && (
                <button class="btn small ghost" onClick={() => send({ id: m.id, ooc: null })}>
                  저절로 정하게 되돌리기
                </button>
              )}
            </div>
          </div>
        ))
      ) : (
        <p class="field-hint">{sw("OOC 로 본 메시지가 없어요.")}</p>
      )}
      <div class="inline-add">
        <input class="input" type="number" min={1} inputMode="numeric" placeholder={sw("메시지 번호")} aria-label={sw("OOC 로 볼 메시지 번호")} value={number} onInput={(e) => setNumber((e.target as HTMLInputElement).value)} />
        <button class="btn small" disabled={!Number(number)} onClick={() => send({ number: Number(number), ooc: true })}>
          이 번호를 OOC 로
        </button>
      </div>
    </Section>
  );
}
