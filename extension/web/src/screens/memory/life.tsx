// 할 일 › 최근 생활: last meal, wash, grooming, sleep and medicine per person.
import { useEffect, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { mm, room, ROUTINE_LABEL, type MmRoutine } from "./mm.ts";
import { EmptyNote, MoreButton, Section, Select, Tag, TextField, useMem } from "./parts.tsx";
import { sw } from "./words.ts";

const WHAT = Object.entries(ROUTINE_LABEL) as Array<[string, string]>;
const minutes = (a: string, b: string) => (Date.parse(`${a}:00Z`) - Date.parse(`${b}:00Z`)) / 60000;

export function LifeTab() {
  const { info, act, chatId, jump } = useMem();
  const [edit, setEdit] = useState<MmRoutine | null>(null);
  const [adding, setAdding] = useState(false);
  const [names, setNames] = useState<{ duplicates?: unknown[]; suggestions?: unknown[] } | null>(null);
  useEffect(() => {
    void mm
      .get<{ duplicates?: unknown[]; suggestions?: unknown[] }>(room(chatId, "/names"))
      .then(setNames)
      .catch(() => setNames(null));
  }, [chatId]);
  if (!info) return <div class="loading">펼치는 중…</div>;
  const items = info.routineItems ?? [];
  const people = [...new Set([...(info.personas ?? []), ...(info.cast ?? [])].filter((n) => n && n !== "User"))];
  const everyone = [...new Set([...items.map((r) => r.who), ...people])].filter(Boolean);
  const r = info.routineSetting;
  const gaps = info.routineGaps ?? [];
  const dupes = (names?.duplicates?.length ?? 0) + (names?.suggestions?.length ?? 0);

  return (
    <>
      <p class="field-hint mem-lead">사람마다 마지막 식사 · 씻기 · 꾸밈 · 잠 · 약이에요. 몇 끼째인지, 몇 시간 잤는지는 지문의 작중 시각으로 계산해요.</p>
      {r && !r.enabled && (
        <div class="mem-note" role="status">
          <span>
            {sw("이 방에서는 최근 생활 기록이 꺼져 있어요(")}{r.room === "off" ? sw("이 방 설정에서 꺼 둠") : sw("모든 방 기본값이 꺼짐이고 이 방은 기본값을 따름")}{sw("). 새 메시지에서 생활을 읽지 않고 기억 칸에도 넣지 않아요. 있는 기록은 그대로예요.")}
          </span>
          <button class="btn small primary" onClick={() => void act(() => mm.post(room(chatId, "/routine-mode"), { mode: r.global === false ? "on" : "default" }), sw("이 방에서 최근 생활 기록을 켰어요. 새 메시지부터 이어서 적어요."), ["info"])}>
            {sw("이 방에서 켜기")}
          </button>
        </div>
      )}
      {r?.enabled !== false && gaps.length > 0 && (
        <p class="field-hint">
          {sw("메시지 ")}{gaps.map((g) => (g.from === g.to ? `${g.from}번` : `${g.from}~${g.to}번`)).join(", ")}은(는) 생활 기록이 꺼져 있던 동안 정리해서 기록이 없어요. 그 구간도 채우려면 한눈에의 장면 정리 줄을 펼쳐 '기억 초기화'를 눌러요(기억을 모두 지우고 전체를 다시 읽어 값이 들어요).
        </p>
      )}
      {dupes > 0 && (
        <div class="mem-note" role="status">
          <span>같은 사람이 다른 이름으로 따로 저장되었을 수 있어요 ({dupes}건). 손보기 › 이름 정리에서 한 사람으로 모을 수 있어요.</span>
          <button class="btn small" onClick={() => jump({ tab: "names" })}>
            이름 정리 열기
          </button>
        </div>
      )}
      {people.length >= 2 && <PeoplePicker people={people} />}
      <Section title="지금 들어가는 생활 기록">{info.routine ? <pre class="mem-pre">{info.routine}</pre> : <EmptyNote title="아직 기록이 없어요." />}</Section>
      <div class="btn-row">
        <button class="btn small" onClick={() => setAdding(true)}>
          <Icon name="plus" />
          빠진 기록 더하기
        </button>
        <button class="btn small ghost" onClick={() => jump({ tab: "settings" })}>
          설정에서 보기
        </button>
      </div>
      <p class="field-hint">
        틀린 기록은 ⋮ 에서 고치거나 지워요. 직접 고친 기록은 다시 써도 남아요. 시각은 작중 시각이에요{info.storyNow ? ` (작중 지금 ${info.storyNow.replace("T", " ")})` : ""}.
      </p>
      {everyone.map((who) => {
        const list = items.filter((x) => x.who === who).slice().reverse();
        if (!list.length) return null;
        const sitting = (x: MmRoutine, i: number) => {
          const older = list.slice(i + 1).find((y) => y.what === "meal" && !y.substitute);
          return x.what === "meal" && !x.substitute && Boolean(older?.at && x.at) && minutes(x.at!, older!.at!) >= 0 && minutes(x.at!, older!.at!) < 120;
        };
        const meals = list.filter((x) => x.what === "meal" && !x.substitute).length;
        const sittings = meals - list.filter((x, i) => sitting(x, i)).length;
        return (
          <Section key={who} title={who} count={list.length} open={false} hint={meals > sittings ? `식사 ${meals}개는 ${sittings}끼로 세요 (두 시간 안에 이어 먹은 것은 한 끼).` : undefined}>
            {list.map((x, i) => (
              <div key={x.key} class="mem-thread">
                <div class="mem-card-main">
                  <span class="mem-tags">
                    <Tag tone="ink">{ROUTINE_LABEL[x.displayWhat ?? x.what] ?? x.what}</Tag>
                    {x.substitute && <Tag>때움</Tag>}
                    {x.claimed && <Tag>본인 주장</Tag>}
                    {sitting(x, i) && <Tag>아래 식사와 한 끼</Tag>}
                    {info.storyNow && x.at && x.at > info.storyNow && <Tag tone="warn">작중 지금보다 뒤</Tag>}
                  </span>
                  <span>{x.text || "내용 없음"}</span>
                  <span class="mem-meta">{x.at ? <span>{x.at.replace("T", " ")}</span> : <span>시각 모름</span>}</span>
                </div>
                <MoreButton label={`${who}의 ${ROUTINE_LABEL[x.what] ?? x.what} 기록 고치기`} onClick={() => setEdit(x)} />
              </div>
            ))}
          </Section>
        );
      })}
      {edit && <RoutineSheet item={edit} people={everyone} onClose={() => setEdit(null)} />}
      {adding && <RoutineSheet item={null} people={everyone} onClose={() => setAdding(false)} />}
    </>
  );
}

function PeoplePicker({ people }: { people: string[] }) {
  const { info, act, chatId } = useMem();
  const [chosen, setChosen] = useState<Set<string>>(new Set(info?.routinePeople ?? []));
  return (
    <Section
      title="기록할 사람"
      count={info?.routinePeople?.length ? info.routinePeople.join(", ") : "모두"}
      open={false}
      hint={sw("고른 사람만 이 화면과 답장 기억에 나와요. 고른 사람이 아직 먹거나 씻거나 잔 적이 없으면 '기록 없음'으로 보여요. 아무도 고르지 않으면 기록이 있는 모든 사람이 나와요.")}
    >
      <div class="mem-chips">
        {people.map((n) => (
          <button
            key={n}
            class="chip"
            aria-pressed={chosen.has(n)}
            onClick={() => {
              const next = new Set(chosen);
              if (next.has(n)) next.delete(n);
              else next.add(n);
              setChosen(next);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <button class="btn small" onClick={() => void act(() => mm.post(room(chatId, "/routine-people"), { people: [...chosen] }), chosen.size ? `기록할 사람을 ${chosen.size}명으로 정했어요.` : "기록이 있는 모든 사람을 보여 줘요.", ["info"])}>
        저장
      </button>
    </Section>
  );
}

function RoutineSheet({ item, people, onClose }: { item: MmRoutine | null; people: string[]; onClose: () => void }) {
  const { act, chatId, info } = useMem();
  const lastAt = info?.storyNow || (info?.routineItems ?? []).map((x) => x.at).filter(Boolean).sort().at(-1) || "";
  const [who, setWho] = useState(item?.who ?? "");
  const [what, setWhat] = useState(item?.displayWhat ?? item?.what ?? "wash");
  const [at, setAt] = useState((item ? item.at : lastAt) ?? "");
  const [text, setText] = useState(item?.text ?? "");
  const [substitute, setSubstitute] = useState(Boolean(item?.substitute));
  const [claimed, setClaimed] = useState(Boolean(item?.claimed));
  const body = { what, at, text, substitute, claimed };
  const save = async () => {
    const ok = item
      ? await act(() => mm.post(room(chatId, "/routine"), { action: "edit", key: item.key, item: { ...body, who: item.who } }), "생활 기록을 고쳤어요.", ["info"])
      : await act(() => mm.post(room(chatId, "/routine"), { action: "add", item: { ...body, who } }), "생활 기록을 더했어요.", ["info"]);
    if (ok) onClose();
  };
  const remove = async () => {
    if (!item || !(await confirm("이 생활 기록을 지울까요?", { ok: "지우기", danger: true }))) return;
    if (await act(() => mm.post(room(chatId, "/routine"), { action: "delete", key: item.key }), "생활 기록을 지웠어요.", ["info"])) onClose();
  };
  return (
    <Sheet
      title={item ? `${item.who}의 생활 기록` : "생활 기록 더하기"}
      onClose={onClose}
      footer={
        <div class="mem-foot">
          {item && (
            <button class="btn small danger" onClick={() => void remove()}>
              <Icon name="trash" />
              지우기
            </button>
          )}
          <button class="btn primary" disabled={!item && !who.trim()} onClick={() => void save()}>
            {item ? "저장" : "더하기"}
          </button>
        </div>
      }
    >
      {!item && (
        <label class="field">
          <span class="field-label">누가</span>
          <input class="input" list="mem-routine-people" value={who} onInput={(e) => setWho((e.target as HTMLInputElement).value)} />
          <datalist id="mem-routine-people">
            {people.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
        </label>
      )}
      <Select label="무엇" value={what} options={WHAT} onChange={setWhat} />
      <label class="field">
        <span class="field-label">작중 시각</span>
        <input class="input" type="datetime-local" value={at} onInput={(e) => setAt((e.target as HTMLInputElement).value)} />
      </label>
      <TextField label="내용" value={text} onValue={setText} placeholder="예: 외출 준비" />
      <div class="mem-chips">
        <button class="chip" aria-pressed={substitute} onClick={() => setSubstitute(!substitute)}>
          때움
        </button>
        <button class="chip" aria-pressed={claimed} onClick={() => setClaimed(!claimed)}>
          본인 주장
        </button>
      </div>
    </Sheet>
  );
}
