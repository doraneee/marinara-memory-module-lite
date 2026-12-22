// 손보기 › 이름 정리: one person saved under several names, put together (preview, then apply); how people call
// each other; suggestions learned from hand edits.
import { useEffect, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { josa, quoted } from "../../lib/josa.ts";
import { mm, room } from "./mm.ts";
import { inLibrary, MoreButton, Section, Tag, TextField, useMem } from "./parts.tsx";
import type { MmAddressEntry } from "./people.tsx";
import { sw } from "./words.ts";

interface AddressSuggestion {
  id: string;
  kind: "alias" | "address";
  source?: string;
  target?: string;
  count?: number;
  term?: string;
  from?: string;
  to?: string;
}
export interface MmNames {
  people?: Record<string, { aliases?: string[]; display?: string | null; seeded?: boolean; rewrite?: boolean }>;
  known?: string[];
  used?: Array<{ name: string; count: number }>;
  duplicates?: Array<{ target: string; variants: Array<{ name: string; count: number }> }>;
  suggestions?: Array<{ source: string; target: string; sourceCount: number; targetCount: number; label: string }>;
  history?: Array<{ at: string; kind: string; source: string; target: string; changes: number }>;
  autoMerged?: Array<{ id: string; at: string; source: string; target: string; changes: number; why?: string | null }>;
  address?: {
    addressBook?: boolean;
    learnFromEdits?: boolean;
    entries?: MmAddressEntry[];
    suggestions?: AddressSuggestion[];
    applied?: Array<{ id: string; text: string; kind: string }>;
    blocked?: Array<{ key: string; from: string; to: string; term: string }>;
  };
  busy?: boolean;
}
interface PreviewData {
  total?: number;
  token?: string | null;
  areas?: Record<string, string>;
  counts?: Record<string, number>;
  samples?: Array<{ areaName: string; label: string; before: string; after: string }>;
  source?: string;
  target?: string;
  display?: string;
  text?: boolean;
  items?: Array<{ source: string; target: string }>;
}
type Preview = { kind: "rename"; form: { source: string; target: string; display: string; text: boolean }; data: PreviewData } | { kind: "merge"; form: null; data: PreviewData } | { kind: "alias"; form: { alias: string; display: string }; data: PreviewData };

const AREA_ORDER = ["quoteBy", "quoteTo", "events", "facts", "threads", "routine", "chapters"];
const HISTORY_KIND: Record<string, string> = { merge: "중복 합치기", "alias-text": "글 속 표기 바꾸기" };
const dayOf = (at: string) => {
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? at : d.toLocaleDateString("ko-KR", { month: "long", day: "numeric" });
};
const ALL: Array<"info" | "store" | "threads" | "names"> = ["info", "store", "threads", "names"];

export function NamesTab({ names }: { names: MmNames | null }) {
  const { act, chatId } = useMem();
  const [form, setForm] = useState({ source: "", target: "", display: "", text: false });
  const [preview, setPreview] = useState<Preview | null>(null);
  const [aliasShow, setAliasShow] = useState<Record<string, string>>({});
  useEffect(() => {
    setForm({ source: "", target: "", display: "", text: false });
    setPreview(null);
    setAliasShow({});
  }, [chatId]);

  if (!names) return <div class="loading">펼치는 중…</div>;
  const used = names.used ?? [];
  const known = names.known ?? [];
  const all = [...new Set([...known, ...used.map((u) => u.name)])];
  const formsOf = (target: string) => {
    const p = names.people?.[target];
    const parts = target.split(/\s+/).filter((x) => x.length >= 2);
    return [...new Set([target, ...(parts.length > 1 ? parts : []), ...(p?.aliases ?? [])].filter(Boolean))];
  };
  const shortOf = (name: string) => name.split(/\s+/).filter(Boolean)[0] || name;
  const post = <T,>(path: string, body?: unknown) => mm.post<T>(room(chatId, path), body ?? {});
  const look = (run: () => Promise<Preview>) =>
    void act(async () => {
      setPreview(await run());
      requestAnimationFrame(() => inLibrary(".mem-preview")?.scrollIntoView({ block: "start" }));
    }, undefined, []);
  const renamePreview = (f: typeof form) => look(async () => ({ kind: "rename", form: f, data: await post<PreviewData>("/names/preview", f) }));
  const apply = async () => {
    if (!preview) return;
    const p = preview;
    const title = p.kind === "merge" ? "중복 이름을 합칠까요?" : p.kind === "alias" ? `글 속 ${quoted(p.form.alias, "을/를")} '${p.form.display}'(으)로 바꿀까요?` : `${quoted(p.form.source, "을/를")} '${p.form.target}'(으)로 바꿀까요?`;
    if (!(await confirm(title, { body: `기억 ${(p.data.total ?? 0).toLocaleString("ko-KR")}곳이 바뀌어요. 원문 대사의 글자는 바꾸지 않고, 적용한 뒤 아래 '마지막 바꾸기 되돌리기'로 되돌릴 수 있어요.`, ok: p.kind === "merge" ? "합치기" : "적용" }))) return;
    const ok = await act(
      () =>
        p.kind === "merge"
          ? post("/names/merge", { token: p.data.token, confirm: true })
          : p.kind === "alias"
            ? post("/names/alias-text-apply", { ...p.form, token: p.data.token, confirm: true })
            : post("/names/apply", { ...p.form, token: p.data.token, confirm: true }),
      p.kind === "merge" ? "중복 이름을 합쳤어요." : p.kind === "alias" ? "글 속 표기를 바꿨어요." : "이름을 바꿨어요.",
      ALL,
    );
    if (ok) setPreview(null);
  };
  const table = Object.entries(names.people ?? {}).filter(([, v]) => v.aliases?.length || v.display);
  const last = (names.history ?? []).at(-1);

  return (
    <>
      <p class="field-hint mem-lead">같은 사람이 여러 이름(한국어와 영어 표기, 애칭, 오타)으로 따로 저장된 것을 한 사람으로 모아요. 캐릭터 카드와 내 캐릭터(페르소나)의 이름은 저절로 기준 이름이 돼요.</p>
      {names.busy && (
        <p class="mem-note" role="status">
          {sw("지금 이 방의 기억을 정리하는 중이에요. 미리 보기는 되지만 적용은 정리가 끝난 뒤에 할 수 있어요.")}
        </p>
      )}
      {preview && <PreviewBox preview={preview} busy={Boolean(names.busy)} onApply={() => void apply()} onClose={() => setPreview(null)} />}
      <AddressBook names={names} known={known} />
      <Section title="이름 바꾸기와 합치기" hint="처음에 다른 이름(애칭, 오타, 영어 표기)으로 저장된 사람을 한 이름으로 바꿔요. 이름으로 적힌 곳은 이름이 정확히 같을 때만, 글 속에서는 이름 단위로만 바꾸고 조사(이/가, 은/는 …)를 새 이름에 맞춰요. 바꾼 이름은 별칭으로 남아 다음 정리부터 같은 사람으로 봐요.">
        <label class="field">
          <span class="field-label">지금 기억에 쓰인 이름</span>
          <select class="select" value={form.source} onChange={(e) => setForm({ ...form, source: (e.target as HTMLSelectElement).value })}>
            <option value="">고르기</option>
            {used.map((u) => (
              <option key={u.name} value={u.name}>
                {u.name} ({u.count}곳)
              </option>
            ))}
          </select>
        </label>
        <label class="field">
          <span class="field-label">바꿀 이름 (기준 이름)</span>
          <input class="input" list="mem-name-known" value={form.target} placeholder="예: 카드에 적힌 전체 이름" onInput={(e) => setForm({ ...form, target: (e.target as HTMLInputElement).value })} />
          <datalist id="mem-name-known">
            {all.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </label>
        <label class="field">
          <span class="field-label">글 속에 쓸 이름</span>
          <input class="input" list="mem-name-forms" value={form.display} placeholder="비워 두면 기준 이름" onInput={(e) => setForm({ ...form, display: (e.target as HTMLInputElement).value })} />
          <datalist id="mem-name-forms">
            {formsOf(form.target).map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
          <span class="field-hint">전체 이름이 문장에서 어색하면 짧은 이름(이름만, 성만)을 고르세요. 이름으로 적힌 곳에는 기준 이름이 들어가요.</span>
        </label>
        <label class="mem-checkrow">
          <input type="checkbox" checked={form.text} onChange={(e) => setForm({ ...form, text: (e.target as HTMLInputElement).checked })} />
          <span>{sw("글 속 이름도 바꾸기 (요약, 사건, 사실, 할 일, 생활 기록, 챕터)")}</span>
        </label>
        <div class="btn-row">
          <button class="btn primary small" disabled={!form.source || !form.target.trim()} onClick={() => renamePreview({ ...form, target: form.target.trim(), display: form.display.trim() })}>
            미리 보기
          </button>
        </div>
      </Section>
      <Section
        title="저절로 합친 이름"
        count={`${names.autoMerged?.length ?? 0}건`}
        open={(names.autoMerged?.length ?? 0) > 0}
        hint="번역 단어장에 짝지어 둔 이름(예: Daniel = 다니엘)이 기억에 따로 저장돼 있으면 한 사람으로 저절로 합쳐요. 남기는 이름은 기억을 정리하는 언어를 따라요. 되돌리면 그 합침으로 바뀐 곳이 원래대로 돌아가고(그 뒤에 다시 고친 곳은 그대로), 그 짝은 다시 저절로 합치지 않아요."
      >
        {(names.autoMerged ?? []).length ? (
          <div class="mem-rows">
            {names.autoMerged!.map((r) => (
              <div key={r.id} class="mem-nrow">
                <span>
                  <small class="field-hint">{dayOf(r.at)}</small> <b>{r.source}</b> → <b>{r.target}</b> ({r.changes}곳){r.why ? <small class="field-hint mem-nrow-why">단어장: {r.why}</small> : null}
                </span>
                <button
                  class="btn small"
                  onClick={async () => {
                    if (await confirm(`'${r.source}' → '${r.target}' 합침을 되돌릴까요?`, { body: "그 합침으로 바뀐 곳이 원래대로 돌아가요. 이 짝은 다시 저절로 합치지 않아요.", ok: "되돌리기" }))
                      await act(() => post("/names/auto-undo", { id: r.id }), "저절로 합친 것을 되돌렸어요.", ALL);
                  }}
                >
                  되돌리기
                </button>
              </div>
            ))}
          </div>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
      </Section>
      <Section
        title="같은 사람일 수 있음"
        count={`${names.suggestions?.length ?? 0}건`}
        open={(names.suggestions?.length ?? 0) > 0}
        hint="철자나 소리가 비슷할 뿐 확실하지 않아서 저절로 합치지 않아요. 같은 사람이면 미리 보기 뒤 합치고, 다른 사람이면 '다른 사람'을 눌러 다시 묻지 않게 하세요."
      >
        {(names.suggestions ?? []).length ? (
          <div class="mem-rows">
            {names.suggestions!.map((x) => (
              <div key={`${x.source}→${x.target}`} class="mem-nrow">
                <span>
                  <b>{x.source}</b> ({x.sourceCount}곳) → <b>{x.target}</b> ({x.targetCount}곳) <small class="field-hint">{x.label}</small>
                </span>
                <span class="btn-row">
                  <button
                    class="btn small"
                    onClick={() => {
                      const f = { source: x.source, target: x.target, display: "", text: false };
                      setForm(f);
                      renamePreview(f);
                    }}
                  >
                    같은 사람이에요 (미리 보기)
                  </button>
                  <button class="btn small" onClick={() => void act(() => post("/names/dismiss", { source: x.source, target: x.target }), "다른 사람으로 적어 뒀어요. 다시 묻지 않아요.", ["names"])}>
                    다른 사람
                  </button>
                </span>
              </div>
            ))}
          </div>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
      </Section>
      <Section
        title="이미 저장된 중복"
        count={`${names.duplicates?.length ?? 0}명`}
        open={(names.duplicates?.length ?? 0) > 0}
        hint="별칭이나 이름만 부른 형태(조사가 붙은 것까지)처럼 규칙으로 같은 사람인 이름이 따로 저장된 경우예요. 합치면 기록은 하나도 버리지 않고 이야기 차례대로 모아요(같은 기록이 두 번 저장된 것만 하나로)."
      >
        {(names.duplicates ?? []).length ? (
          <>
            <ul class="mem-list mem-nlist">
              {names.duplicates!.map((g) => (
                <li key={g.target}>
                  <b>{g.target}</b> ← {g.variants.map((v) => `${v.name} (${v.count}곳)`).join(", ")}
                </li>
              ))}
            </ul>
            <div class="btn-row">
              <button class="btn small" onClick={() => look(async () => ({ kind: "merge", form: null, data: await post<PreviewData>("/names/merge-preview") }))}>
                중복 합치기 미리 보기
              </button>
            </div>
          </>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
      </Section>
      <Section title="별칭 표" count={table.length} open={false}>
        {table.length ? (
          <div class="mem-rows">
            {table.map(([canon, v]) => (
              <div key={canon} class="mem-sub-card mem-alias">
                <b>{canon}</b>
                {v.display && <span class="field-hint">글에는 {v.display}</span>}
                {(v.aliases ?? []).map((a) => {
                  const value = aliasShow[a] ?? shortOf(canon);
                  return (
                    <div key={a} class="mem-alias-row">
                      <Tag>{a}</Tag>
                      <input class="input" value={value} aria-label={`${a} 대신 글에 쓸 표기`} onInput={(e) => setAliasShow({ ...aliasShow, [a]: (e.target as HTMLInputElement).value })} />
                      <button class="btn small" disabled={!value.trim()} onClick={() => look(async () => ({ kind: "alias", form: { alias: a, display: value.trim() }, data: await post<PreviewData>("/names/alias-text-preview", { alias: a, display: value.trim() }) }))}>
                        글 속 표기 바꾸기
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <span class="field-hint">아직 별칭이 없어요.</span>
        )}
      </Section>
      <Section title="최근 이름 바꾸기" count={(names.history ?? []).length} open={false}>
        {(names.history ?? []).length ? (
          <ul class="mem-list mem-nlist">
            {[...names.history!].reverse().map((h, i) => (
              <li key={i}>
                <small class="field-hint">{dayOf(h.at)}</small> {HISTORY_KIND[h.kind] ?? "이름 바꾸기"}: {h.source} → {h.target} ({h.changes}곳)
              </li>
            ))}
          </ul>
        ) : (
          <span class="field-hint">없어요.</span>
        )}
        {last && (
          <div class="btn-row">
            <button
              class="btn small"
              onClick={async () => {
                if (await confirm("마지막 바꾸기를 되돌릴까요?", { body: `'${last.source}' → '${last.target}'로 바꾼 ${last.changes}곳이 원래대로 돌아가요.`, ok: "되돌리기" })) await act(() => post("/names/undo"), "마지막 바꾸기를 되돌렸어요.", ALL);
              }}
            >
              <Icon name="undo" />
              마지막 바꾸기 되돌리기
            </button>
          </div>
        )}
      </Section>
    </>
  );
}

function PreviewBox({ preview, busy, onApply, onClose }: { preview: Preview; busy: boolean; onApply: () => void; onClose: () => void }) {
  const p = preview.data;
  return (
    <section class="mem-panel mem-preview">
      <div class="mem-panel-h">
        <b>미리 보기</b>
        <span class="mem-count">모두 {(p.total ?? 0).toLocaleString("ko-KR")}곳</span>
      </div>
      {preview.kind === "alias" ? (
        <>
          <p class="mem-preview-what">
            글 속 <b>{p.source ?? preview.form.alias}</b> → <b>{p.display ?? preview.form.display}</b>{sw(" (요약, 사건, 사실, 챕터, 할 일, 생활 기록의 글만)")}
          </p>
          <span class="field-hint">이름으로 적힌 곳과 원문 대사(번역까지), 직접 고친 항목은 바꾸지 않아요. 이름 표는 그대로예요.</span>
        </>
      ) : preview.kind === "merge" ? (
        <>
          <p class="mem-preview-what">
            {(p.items ?? []).map((i, n) => (
              <span key={n}>
                {n > 0 && ", "}
                <b>{i.source}</b> → <b>{i.target}</b>
              </span>
            ))}
          </p>
          <span class="field-hint">이름으로 적힌 곳(말한 사람, 들은 사람, 인물, 누구)만 합쳐요. 글 속 표현은 그대로 둬요.</span>
        </>
      ) : (
        <p class="mem-preview-what">
          <b>{p.source ?? preview.form.source}</b> → <b>{p.target ?? preview.form.target}</b>
          {p.text ? (
            <>
              . 글 속에는 <b>{p.display}</b>(으)로 써요.
            </>
          ) : (
            ". 이름으로 적힌 곳만 바꿔요."
          )}
        </p>
      )}
      <table class="mem-table">
        <tbody>
          {AREA_ORDER.map((k) => (
            <tr key={k}>
              <th>{p.areas?.[k] ?? k}</th>
              <td>{p.counts?.[k] ?? 0}곳</td>
            </tr>
          ))}
        </tbody>
      </table>
      {(p.samples ?? []).length > 0 && (
        <>
          <span class="field-label">바뀌는 예</span>
          <div class="mem-rows">
            {p.samples!.map((x, i) => (
              <div key={i} class="mem-sub-card mem-sample">
                <small class="field-hint">
                  {x.areaName} {x.label}
                </small>
                <s>{x.before}</s>
                <span>{x.after}</span>
              </div>
            ))}
          </div>
        </>
      )}
      <span class="field-hint">바뀐 기록은 직접 고친 것으로 표시되어 저절로 하는 정리와 대사 확인이 되돌리지 않아요. 원문 대사의 글자는 바꾸지 않아요.</span>
      {busy && <p class="mem-note warn">{sw("지금 이 방을 정리하는 중이라 적용할 수 없어요. 정리가 끝난 뒤 다시 미리 보기를 해 주세요.")}</p>}
      <div class="btn-row">
        {p.total ? (
          <button class="btn primary small" disabled={busy} onClick={onApply}>
            {preview.kind === "merge" ? "합치기" : "적용"}
          </button>
        ) : (
          <span class="field-hint">바뀌는 곳이 없어요.</span>
        )}
        <button class="btn small" onClick={onClose}>
          닫기
        </button>
      </div>
    </section>
  );
}

function AddressBook({ names, known }: { names: MmNames; known: string[] }) {
  const { act, chatId } = useMem();
  const a = names.address;
  const [add, setAdd] = useState({ from: "", to: "", term: "", note: "" });
  const [edit, setEdit] = useState<string | null>(null);
  const [pending, setPending] = useState<Record<string, boolean>>({});
  if (!a || (!a.addressBook && !a.learnFromEdits)) return null;
  const all = a.entries ?? [];
  const half = (e: MmAddressEntry) => all.find((x) => x.id === e.pairWith) ?? null;
  const entries = all.filter((e) => !(e.pairOf && all.some((x) => x.id === e.pairOf)));
  const post = (body: Record<string, unknown>, done: string) => act(() => mm.post(room(chatId, "/address"), body), done, ["names"]);
  const editing = edit ? (all.find((e) => e.id === edit) ?? null) : null;
  const suggestions = a.suggestions ?? [];
  return (
    <>
      {a.addressBook && (
        <Section
          title="부르는 말 사전"
          count={`${entries.length}개`}
          hint="누가 누구를 어떻게 부르는지예요. 저장된 대사에서 같은 부르는 말을 두 번 넘게 쓴 것만 저절로 올라오고(모델을 부르지 않아요), 직접 더한 것은 횟수와 상관없이 남아요. '대사 확인에 쓰기'를 켜 둔 말은 대사를 말한 사람과 들은 사람을 확인할 때 쓰여요(그 말로 불린 사람은 듣는 사람이에요). 직접 더한 말은 바로 쓰고, 저절로 올라온 말은 다섯 번 이상 나왔고 한 사람만 부르는 말일 때만 들은 사람이 빈 대사를 채우는 데 써요."
        >
          {entries.length ? (
            <div class="mem-rows">
              {entries.map((e) => {
                const t = half(e);
                const on = pending[e.id] ?? (e.useForCheck !== false || Boolean(t && t.useForCheck !== false));
                return (
                  <div key={e.id} class="mem-sub-card mem-addr" data-aid={e.id}>
                    <div class="mem-addr-main">
                      <span>
                        <b>{e.from}</b> → <b>{e.to}</b>
                      </span>
                      <span class="mem-addr-term">
                        “{t ? `${e.term}(${t.term})` : e.term}” <small class="field-hint">{Number(t ? (e.pairCount ?? e.count) : e.count) || 0}번</small>
                      </span>
                      <span class="mem-tags">
                        <Tag>{e.source === "user" ? "직접 더함" : e.source === "auto-learned" ? "저절로 적용" : "저절로"}</Tag>
                        {typeof e.note === "string" && e.note && <span class="field-hint">{e.note}</span>}
                      </span>
                      <label class="mem-checkrow">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={async (ev) => {
                            const next = (ev.target as HTMLInputElement).checked;
                            setPending((now) => ({ ...now, [e.id]: next }));
                            await post({ action: "toggle", id: e.id, on: next }, next ? "대사 확인에 써요." : "대사 확인에 쓰지 않아요.");
                            setPending((now) => Object.fromEntries(Object.entries(now).filter(([id]) => id !== e.id)));
                          }}
                        />
                        <span>대사 확인에 쓰기</span>
                      </label>
                    </div>
                    <MoreButton label={`${e.from}의 부르는 말 고치기`} onClick={() => setEdit(e.id)} />
                  </div>
                );
              })}
            </div>
          ) : (
            <span class="field-hint">아직 없어요.</span>
          )}
          {(a.blocked ?? []).length > 0 && (
            <details class="mem-fold-inner">
              <summary>지운 부르는 말 {a.blocked!.length}개 (다시 저절로 만들지 않아요)</summary>
              <span class="field-hint">지운 말은 저장된 대사에 다시 나와도 저절로 올리지 않아요. 되살리면 다음 정리 때 대사에 있으면 다시 올라와요.</span>
              <div class="mem-rows">
                {a.blocked!.map((b) => (
                  <div key={b.key} class="mem-nrow">
                    <span>
                      <b>{b.from}</b> → <b>{b.to}</b>: {b.term}
                    </span>
                    <button class="btn small" onClick={() => void post({ action: "unblock", key: b.key }, "되살렸어요. 다음 정리 때 대사에 있으면 다시 올라와요.")}>
                      되살리기
                    </button>
                  </div>
                ))}
              </div>
            </details>
          )}
          <span class="field-label">부르는 말 직접 더하기</span>
          <form
            class="mem-addr-form"
            onSubmit={async (e) => {
              e.preventDefault();
              if (await post({ action: "add", entry: { ...add } }, "부르는 말을 더했어요.")) setAdd({ from: "", to: "", term: "", note: "" });
            }}
          >
            <input class="input" list="mem-addr-people" value={add.from} placeholder="부르는 사람" aria-label="부르는 사람" onInput={(e) => setAdd({ ...add, from: (e.target as HTMLInputElement).value })} />
            <input class="input" list="mem-addr-people" value={add.to} placeholder="불리는 사람" aria-label="불리는 사람" onInput={(e) => setAdd({ ...add, to: (e.target as HTMLInputElement).value })} />
            <input class="input" value={add.term} placeholder="부르는 말 (예: 사서님)" aria-label="부르는 말" onInput={(e) => setAdd({ ...add, term: (e.target as HTMLInputElement).value })} />
            <input class="input" value={add.note} placeholder="메모 (안 적어도 돼요)" aria-label="메모" onInput={(e) => setAdd({ ...add, note: (e.target as HTMLInputElement).value })} />
            <datalist id="mem-addr-people">
              {known.map((n) => (
                <option key={n} value={n} />
              ))}
            </datalist>
            <button class="btn primary small" type="submit" disabled={!add.from.trim() || !add.to.trim() || !add.term.trim()}>
              <Icon name="plus" />
              더하기
            </button>
          </form>
        </Section>
      )}
      {a.learnFromEdits && (
        <Section
          title="직접 고친 것에서 배운 제안"
          count={`${suggestions.length}건`}
          open={suggestions.length > 0 || (a.applied ?? []).length > 0}
          hint="장면을 고칠 때 대사를 말한 사람이나 들은 사람을 직접 고치면 만들어져요. 설정의 추가 기능에서 '제안 자동 적용'을 켰으면 바로 적용하고 여기서 되돌릴 수 있고, 껐으면 누르기 전까지 아무것도 바뀌지 않아요. 넘어가거나 되돌린 제안은 다시 묻지 않아요."
        >
          {(a.applied ?? []).map((x) => (
            <div key={x.id} class="mem-nrow" data-applied={x.id}>
              <span>
                저절로 적용함: {x.text} <small class="field-hint">{x.kind === "alias" ? "다른 이름" : "부르는 말"}</small>
              </span>
              <button class="btn small" onClick={() => void act(() => mm.post(room(chatId, `/address/applied/${encodeURIComponent(x.id)}/undo`)), "저절로 적용한 것을 되돌렸어요.", ["names", "store"])}>
                되돌리기
              </button>
            </div>
          ))}
          {suggestions.length ? (
            suggestions.map((x) => (
              <div key={x.id} class="mem-nrow" data-sid={x.id}>
                <span>
                  {x.kind === "alias"
                    ? `${quoted(x.source ?? "", "은/는")} ${x.target}의 다른 이름일까요? (${x.count}곳에서 쓰임)`
                    : `${quoted(x.term ?? "", "은/는")} ${josa(x.to ?? "", "을/를")} 부르는 말일까요? (${josa(x.from ?? "", "이/가")} 한 말)`}
                </span>
                <span class="btn-row">
                  <button class="btn small primary" onClick={() => void act(() => mm.post(room(chatId, `/address/suggestion/${encodeURIComponent(x.id)}`), { action: "accept" }), "제안을 받아들였어요.", ["names", "store"])}>
                    {x.kind === "alias" ? "같은 사람으로 더하기" : "더하기"}
                  </button>
                  <button class="btn small" onClick={() => void act(() => mm.post(room(chatId, `/address/suggestion/${encodeURIComponent(x.id)}`), { action: "ignore" }), "이 제안은 넘어갔어요.", ["names"])}>
                    넘어가기
                  </button>
                </span>
              </div>
            ))
          ) : (
            <span class="field-hint">제안이 없어요.</span>
          )}
        </Section>
      )}
      {editing && <AddressSheet key={editing.id} entry={editing} paired={Boolean(half(editing))} known={known} onClose={() => setEdit(null)} />}
    </>
  );
}

function AddressSheet({ entry, paired, known, onClose }: { entry: MmAddressEntry; paired: boolean; known: string[]; onClose: () => void }) {
  const { act, chatId } = useMem();
  const [f, setF] = useState({ from: entry.from, to: entry.to, term: entry.term, note: typeof entry.note === "string" ? entry.note : "" });
  const dirty = f.from !== entry.from || f.to !== entry.to || f.term !== entry.term || f.note !== (typeof entry.note === "string" ? entry.note : "");
  const post = (body: Record<string, unknown>, done: string) => act(() => mm.post(room(chatId, "/address"), { id: entry.id, ...body }), done, ["names"]);
  const remove = async () => {
    if (!(await confirm(paired ? "원어와 번역을 둘 다 지울까요?" : "이 부르는 말을 지울까요?", { body: "지운 말은 저장된 대사에 다시 나와도 저절로 올리지 않아요(아래 '지운 부르는 말'에서 되살릴 수 있어요).", ok: "지우기", danger: true }))) return;
    if (await post({ action: "delete" }, "부르는 말을 지웠어요.")) onClose();
  };
  return (
    <Sheet
      title="부르는 말 고치기"
      onClose={onClose}
      dirty={dirty}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={() => void remove()}>
            <Icon name="trash" />
            {paired ? "둘 다 지우기" : "지우기"}
          </button>
          <button class="btn primary" disabled={!f.from.trim() || !f.to.trim() || !f.term.trim()} onClick={async () => (await post({ action: "edit", entry: { id: entry.id, ...f } }, "부르는 말을 고쳤어요.")) && onClose()}>
            저장
          </button>
        </div>
      }
    >
      <span class="field-hint">저절로 올라온 항목은 다음 정리 때 대사에 맞게 다시 세고, 고치면 직접 더한 것이 돼요.</span>
      <label class="field">
        <span class="field-label">부르는 사람</span>
        <input class="input" list="mem-addr-people-edit" value={f.from} onInput={(e) => setF({ ...f, from: (e.target as HTMLInputElement).value })} />
      </label>
      <label class="field">
        <span class="field-label">불리는 사람</span>
        <input class="input" list="mem-addr-people-edit" value={f.to} onInput={(e) => setF({ ...f, to: (e.target as HTMLInputElement).value })} />
      </label>
      <datalist id="mem-addr-people-edit">
        {known.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
      <TextField label="부르는 말" value={f.term} onValue={(term) => setF({ ...f, term })} />
      <TextField label="메모" value={f.note} onValue={(note) => setF({ ...f, note })} placeholder="안 적어도 돼요" />
      {paired && (
        <div class="btn-row">
          <button class="btn small" onClick={async () => (await post({ action: "split" }, "원어와 번역을 따로 보이게 했어요.")) && onClose()}>
            원어와 번역 따로 보기
          </button>
        </div>
      )}
    </Sheet>
  );
}
