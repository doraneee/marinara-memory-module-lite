// 사실 › 인물 › 인물 찾아 채우기: finds the scenes one person shows up in, in the memory already written (free; the chat
// messages are not read), has the memory model write that person's lasting facts from them (paid), and saves only the
// drafts picked. Scenes that do not fit in one call go in '이어서 쓰기' (earlier drafts are sent so they are not written
// again). Server: memory-module/lib/person-fill.cjs and the /lite/chats/:id/person-fill/* routes.
import { useMemo, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { SelectBox } from "../../components/Library.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { quoted } from "../../lib/josa.ts";
import { toast } from "../../lib/store.ts";
import { FACT_TOPICS, lite, mm, NONE_LABEL, running } from "./mm.ts";
import { TextField, useMem, useShown } from "./parts.tsx";
import { sw } from "./words.ts";

interface FoundScene {
  id: string;
  title: string;
  time: string | null;
  place: string | null;
  start: number;
  score: number;
  chars: number;
}
interface Found {
  about: string;
  forms: string[];
  aliases: string[];
  scenes: FoundScene[];
  known: number;
  others: number;
  budget: number;
  calls: number;
  busy: boolean;
}
interface Draft {
  text: string;
  topic: string | null;
  sceneId: string | null;
  sceneTitle?: string;
}
interface Drafted {
  about: string;
  facts: Draft[];
  dropped: number;
  sent: string[];
  left: string[];
  cut: string | null;
}

const TOPIC_LABEL: Record<string, string> = Object.fromEntries(FACT_TOPICS.map((t) => [t.key, t.label]));
const n = (x: number) => x.toLocaleString("en-US");
/** Found scenes shown at first (the rest behind '더 보기') */
const FIRST_SCENES = 6;

export function PersonFillSheet({ onClose, onDone }: { onClose: () => void; onDone: (about: string) => void }) {
  const { act, chatId, store, info, busy } = useMem();
  const shown = useShown();
  const [name, setName] = useState("");
  const [also, setAlso] = useState("");
  /** The names the search was made with (drafting and saving go to the same person) */
  const [asked, setAsked] = useState<{ name: string; also: string } | null>(null);
  const [found, setFound] = useState<Found | null>(null);
  const [chosen, setChosen] = useState<string[]>([]);
  const [allScenes, setAllScenes] = useState(false);
  const [drafts, setDrafts] = useState<Array<Draft & { on: boolean }>>([]);
  /** The scenes sent so far (null before the first draft; after it, the found list folds into one line) */
  const [sent, setSent] = useState<string[] | null>(null);
  const [left, setLeft] = useState<string[]>([]);
  const [dropped, setDropped] = useState(0);
  const [cut, setCut] = useState<string | null>(null);
  const [working, setWorking] = useState<"find" | "draft" | "save" | null>(null);
  const tidying = running(info);

  // Names to pick: the room's characters and personas, the people of facts, who was in or around a scene (most seen first)
  const people = useMemo(() => {
    const count = new Map<string, number>();
    const add = (raw: string | null | undefined, by = 1) => {
      const who = (raw ?? "").trim();
      if (who && who.length <= 40) count.set(who, (count.get(who) ?? 0) + by);
    };
    for (const who of [...(info?.cast ?? store?.cast ?? []), ...(info?.personas ?? store?.personas ?? [])]) add(who, 1000);
    for (const f of store?.facts ?? []) add(f.about);
    for (const s of store?.scenes ?? []) for (const who of [...(s.present ?? []), ...(s.extras ?? [])]) add(who);
    return [...count].sort((a, b) => b[1] - a[1]).map(([who]) => who).slice(0, 60);
  }, [store, info]);

  const byId = new Map((found?.scenes ?? []).map((s) => [s.id, s]));
  const pickedScenes = chosen.filter((id) => byId.has(id));
  const pickedChars = pickedScenes.reduce((sum, id) => sum + (byId.get(id)?.chars ?? 0), 0);
  const calls = found && pickedChars ? Math.max(1, Math.ceil(pickedChars / found.budget)) : 0;
  const onDrafts = drafts.filter((d) => d.on);

  const find = async () => {
    const who = name.trim();
    if (!who) return;
    if (drafts.length && !(await confirm("새로 찾을까요?", { body: "AI가 쓴 사실이 아직 넣지 않은 채로 있어요. 새로 찾으면 사라져요.", ok: "새로 찾기" }))) return;
    setWorking("find");
    const got: { data: Found | null } = { data: null };
    const ok = await act(async () => {
      got.data = await mm.post<Found>(lite(chatId, "/person-fill/find"), { name: who, also });
    }, undefined, []);
    setWorking(null);
    if (!ok || !got.data) return;
    setAsked({ name: who, also });
    setFound(got.data);
    setChosen(got.data.scenes.map((s) => s.id));
    setAllScenes(false);
    setDrafts([]);
    setSent(null);
    setLeft([]);
    setDropped(0);
    setCut(null);
  };

  /** Drafting: ids = the scenes to send (the picked ones first, the ones left when going on) */
  const draft = async (ids: string[], more: boolean) => {
    if (!asked || !found || !ids.length) return;
    const size = ids.reduce((sum, id) => sum + (byId.get(id)?.chars ?? 0), 0);
    const title = more ? "남은 장면으로 이어서 쓸까요?" : "AI로 사실을 쓸까요?";
    const body = sw(`이 방의 기억 모델을 한 번 불러요 (장면 ${n(ids.length)}개 가운데 한 번에 약 ${n(Math.min(size, found.budget))}자까지). 쓰기만 하고, 넣는 것은 고른 뒤에 해요.`);
    if (!(await confirm(title, { body, ok: "쓰기" }))) return;
    setWorking("draft");
    const got: { data: Drafted | null } = { data: null };
    const ok = await act(async () => {
      got.data = await mm.post<Drafted>(lite(chatId, "/person-fill/draft"), { name: asked.name, also: asked.also, sceneIds: ids, skip: more ? drafts.map((d) => d.text) : [] });
    }, undefined, []);
    setWorking(null);
    const data = got.data;
    if (!ok || !data) return;
    setDrafts([...(more ? drafts : []), ...data.facts.map((f) => ({ ...f, on: true }))]);
    setSent([...(more ? (sent ?? []) : []), ...data.sent]);
    setLeft(data.left);
    setDropped((more ? dropped : 0) + data.dropped);
    setCut(data.cut);
  };

  const save = async () => {
    if (!asked || !onDrafts.length) return;
    setWorking("save");
    const got: { data: { about: string; added: string[]; skipped: number } | null } = { data: null };
    const ok = await act(
      async () => {
        got.data = await mm.post(lite(chatId, "/person-fill/save"), { name: asked.name, also: asked.also, facts: onDrafts.map(({ text, topic, sceneId }) => ({ text, topic, sceneId })) });
      },
      undefined,
      ["store", "info"],
    );
    setWorking(null);
    const data = got.data;
    if (!ok || !data) return;
    const skipped = data.skipped ? ` 이미 있는 사실과 같은 ${n(data.skipped)}개는 넣지 않았어요.` : "";
    toast(data.added.length ? `${data.about}의 사실 ${n(data.added.length)}개를 넣었어요.${skipped}` : `넣을 새 사실이 없었어요.${skipped}`);
    onDone(data.about);
  };

  const toggleScene = (id: string) => setChosen(chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id]);
  const toggleDraft = (i: number) => setDrafts(drafts.map((d, k) => (k === i ? { ...d, on: !d.on } : d)));
  const sceneRows = found ? (allScenes ? found.scenes : found.scenes.slice(0, FIRST_SCENES)) : [];

  return (
    <Sheet
      title="인물 찾아 채우기"
      onClose={onClose}
      full
      dirty={drafts.length > 0}
      footer={
        drafts.length > 0 ? (
          <div class="mem-foot">
            <span class="mem-foot-text">{tidying ? "정리가 끝난 뒤에 넣을 수 있어요." : `${n(onDrafts.length)}개 고름`}</span>
            <button class="btn primary" disabled={!onDrafts.length || working !== null || busy || tidying} onClick={() => void save()}>
              {working === "save" ? "넣는 중…" : `고른 ${n(onDrafts.length)}개 넣기`}
            </button>
          </div>
        ) : undefined
      }
    >
      <p class="field-hint">{sw("서재에 정리된 장면과 알게 된 사실에서 그 사람이 나온 곳을 찾아요. 메시지 원문은 읽지 않아요.")}</p>
      <label class="field">
        <span class="field-label">이름</span>
        <input class="input" list="mem-pf-people" value={name} maxLength={40} placeholder="찾을 사람" onInput={(e) => setName((e.target as HTMLInputElement).value)} />
        <datalist id="mem-pf-people">
          {people.map((who) => (
            <option key={who} value={who} />
          ))}
        </datalist>
      </label>
      <TextField label="다른 이름" value={also} onValue={setAlso} placeholder="있으면 쉼표로 나눠요" hint="이름 정리에 적힌 다른 이름은 저절로 같이 찾아요." />
      <button class="btn small mem-pf-find" disabled={!name.trim() || working !== null} onClick={() => void find()}>
        <Icon name="search" />
        {working === "find" ? "찾는 중…" : "서재에서 찾기"}
      </button>

      {found && (
        <section class="mem-pf-block mem-pf-found" aria-label="찾은 장면">
          {!found.scenes.length ? (
            <p class="mem-note">{`서재에서 ${quoted(asked?.name ?? "", "이/가")} 나온 장면을 찾지 못했어요. 다른 이름이 있으면 적어 보세요.`}</p>
          ) : (
            <>
              <div class="mem-pf-head">
                <b>
                  {found.about} · 장면 {n(found.scenes.length)}개
                </b>
              </div>
              {found.aliases.length > 0 && <span class="field-hint">이름 정리의 다른 이름으로도 찾았어요: {found.aliases.join(", ")}</span>}
              {found.known > 0 && <span class="field-hint">이 사람의 사실이 이미 {n(found.known)}개 있어요. 같은 내용은 빼고 써요.</span>}
              {found.others > 0 && <span class="field-hint">다른 사람의 사실에도 {n(found.others)}번 나와요. 같이 보내요.</span>}
              {sent ? (
                <span class="field-hint mem-pf-sent">보낸 장면 {n(sent.length)}개: {sent.join(", ")}</span>
              ) : (
                <>
                  <div class="mem-pf-go">
                    <button class="btn small" disabled={!pickedScenes.length || working !== null} onClick={() => void draft(pickedScenes, false)}>
                      <Icon name="sparkle" />
                      {working === "draft" ? "쓰는 중…" : "AI로 사실 쓰기 (유료)"}
                    </button>
                    <span class="field-hint">
                      {pickedScenes.length
                        ? `고른 장면 ${n(pickedScenes.length)}개 · 약 ${n(pickedChars)}자${calls > 1 ? ` · 한 번에 약 ${n(found.budget)}자씩, 약 ${n(calls)}번에 나눠 써요` : ""}`
                        : "보낼 장면을 골라 주세요."}
                    </span>
                  </div>
                  <div class="mem-pf-head">
                    <span class="field-label">보낼 장면</span>
                    <button class="btn small ghost" onClick={() => setChosen(pickedScenes.length === found.scenes.length ? [] : found.scenes.map((s) => s.id))}>
                      {pickedScenes.length === found.scenes.length ? "모두 풀기" : "모두 고르기"}
                    </button>
                  </div>
                  <div class="mem-pf-list">
                    {sceneRows.map((s) => {
                      const on = chosen.includes(s.id);
                      return (
                        <button key={s.id} class="mem-pf-row" role="checkbox" aria-checked={on} aria-label={`${s.id} 보내기`} data-scene={s.id} onClick={() => toggleScene(s.id)}>
                          <SelectBox on={on} />
                          <span class="mem-pf-text">
                            <span>
                              <b class="mem-pf-id">{s.id}</b> {shown(s.title)}
                            </span>
                            {(s.time || s.place) && <small>{[s.time, s.place ? shown(s.place) : null].filter(Boolean).join(" · ")}</small>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {found.scenes.length > FIRST_SCENES && (
                    <button class="btn small ghost" onClick={() => setAllScenes(!allScenes)}>
                      {allScenes ? "접기" : `장면 ${n(found.scenes.length - FIRST_SCENES)}개 더 보기`}
                    </button>
                  )}
                </>
              )}
            </>
          )}
        </section>
      )}

      {sent && (
        <section class="mem-pf-block mem-pf-drafts" aria-label="AI가 쓴 사실">
          <div class="mem-pf-head">
            <b>AI가 쓴 사실 {n(drafts.length)}개</b>
            {drafts.length > 0 && (
              <button class="btn small ghost" onClick={() => setDrafts(drafts.map((d) => ({ ...d, on: onDrafts.length !== drafts.length })))}>
                {onDrafts.length === drafts.length ? "모두 풀기" : "모두 고르기"}
              </button>
            )}
          </div>
          {!drafts.length && <p class="mem-note">새로 쓸 사실이 없었어요.</p>}
          {dropped > 0 && <span class="field-hint">이미 있는 사실과 같은 {n(dropped)}개는 뺐어요.</span>}
          {cut && <span class="field-hint">답이 길어서 중간에 잘렸어요 ({cut}). 받은 데까지만 보여요.</span>}
          <div class="mem-pf-list">
            {drafts.map((d, i) => (
              <button key={`${i}:${d.text}`} class="mem-pf-row" role="checkbox" aria-checked={d.on} aria-label={`${i + 1}번째 사실 넣기`} data-draft={i} onClick={() => toggleDraft(i)}>
                <SelectBox on={d.on} />
                <span class="mem-pf-text">
                  <span>{d.text}</span>
                  <small>
                    {(d.topic && TOPIC_LABEL[d.topic]) || NONE_LABEL}
                    {d.sceneId ? ` · ${d.sceneId}${d.sceneTitle ? ` ${shown(d.sceneTitle)}` : ""}` : ""}
                  </small>
                </span>
              </button>
            ))}
          </div>
          {left.length > 0 && (
            <div class="mem-pf-go">
              <button class="btn small" disabled={working !== null} onClick={() => void draft(left, true)}>
                <Icon name="sparkle" />
                {working === "draft" ? "쓰는 중…" : "이어서 쓰기 (유료)"}
              </button>
              <span class="field-hint">남은 장면 {n(left.length)}개는 아직 보내지 않았어요. 앞에서 쓴 것은 다시 쓰지 않게 같이 보내요.</span>
            </div>
          )}
          <span class="field-hint">넣은 사실은 손으로 더한 사실처럼 다시 정리해도 그대로예요. 넣은 뒤에 사실을 눌러 고치거나 주제를 옮길 수 있어요.</span>
        </section>
      )}
    </Sheet>
  );
}
