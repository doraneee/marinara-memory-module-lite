// 사실 › 소품: keepsakes picked from a message (name, details, people, place, keywords) and when they go into a reply.
import type { ComponentChildren } from "preact";
import { useEffect, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { isEnter } from "../../components/keys.ts";
import { confirm, Sheet, Toggle } from "../../components/ui.tsx";
import { NEEDS_LITE_SERVER } from "../../lib/api.ts";
import { toast, toastError } from "../../lib/store.ts";
import { lite, enc, mm } from "./mm.ts";
import { EmptyNote, FoldBox, MoreButton, People, SceneLink, Section, Select, TextField, useMem } from "./parts.tsx";

export interface MmProp {
  id: string;
  name: string;
  details: string;
  people: string[];
  scenes: string[];
  place: string | null;
  keywords: string[];
  pinned: boolean;
  source: { messageId: string; number: number | null; text: string } | null;
  createdAt: string;
  updatedAt: string;
  sourceScene?: string | null;
  sceneTitles?: Record<string, string | null>;
}
export interface MmProps {
  items: MmProp[];
  count: number;
  places: string[];
  limits: { NAME_MAX: number; DETAILS_MAX: number; KEYWORD_MAX: number; MAX_KEYWORDS: number; MAX_PEOPLE: number; MAX_SCENES: number };
  inject: { items: number; chars: number };
}
interface PropSource {
  source: { messageId: string; number: number | null; text: string } | null;
  scene: { id: string; title: string; place: string | null; present: string[] } | null;
  people: string[];
  places: string[];
  rule: { people: string[]; scenes: string[]; place: string | null; keywords: string[] };
}
interface PropDraft {
  details: string;
  people: string[];
  scenes: string[];
  place: string | null;
  keywords: string[];
}

const NAME_MAX = 40;
const DETAILS_MAX = 400;
const KEYWORD_MAX = 30;
const MAX_KEYWORDS = 10;
const MAX_PEOPLE = 8;
const MAX_SCENES = 8;
const PEOPLE_SHOWN = 10;
const squash = (text: string) => text.replace(/\s+/g, "").toLowerCase();
const unique = (list: string[]) => list.filter((x, i) => x && list.findIndex((y) => squash(y) === squash(x)) === i);
const say = (error: unknown) => (error instanceof Error ? error.message : String(error));

export function PropSheet(props: { chatId: string; messageId?: string | null; item?: MmProp | null; places?: string[]; onClose: () => void; onSaved?: (view: MmProps) => void; onShow?: () => void; title?: ComponentChildren }) {
  const { chatId, item = null } = props;
  const messageId = props.messageId ?? item?.source?.messageId ?? null;
  const [name, setName] = useState(item?.name ?? "");
  const [details, setDetails] = useState(item?.details ?? "");
  const [people, setPeople] = useState<string[]>(item?.people ?? []);
  const [scenes, setScenes] = useState<string[]>(item?.scenes ?? []);
  const [place, setPlace] = useState(item?.place ?? "");
  const [keywords, setKeywords] = useState<string[]>(item?.keywords ?? []);
  const [pinned, setPinned] = useState(item?.pinned ?? false);
  const [src, setSrc] = useState<PropSource | null>(null);
  const [srcFailed, setSrcFailed] = useState<string | null>(null);
  const [drafting, setDrafting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [word, setWord] = useState("");
  const [sceneWord, setSceneWord] = useState("");
  const [morePeople, setMorePeople] = useState(false);
  useEffect(() => {
    if (!messageId) return;
    let alive = true;
    mm.get<PropSource>(`${lite(chatId, "/props/source")}?message=${enc(messageId)}`)
      .then((found) => {
        if (!alive) return;
        setSrc(found);
        const first = found.scene?.id;
        if (!item && first) setScenes((now) => (now.length ? now : [first]));
      })
      .catch((error) => alive && setSrcFailed(say(error)));
    return () => {
      alive = false;
    };
  }, [chatId, messageId]);

  const source = src?.source ?? item?.source ?? null;
  const titles: Record<string, string | null> = { ...(item?.sceneTitles ?? {}), ...(src?.scene ? { [src.scene.id]: src.scene.title } : {}) };
  const pool = unique([...people, ...(src?.rule.people ?? []), ...(src?.people ?? [])]);
  const shownPeople = morePeople ? pool : pool.slice(0, Math.max(PEOPLE_SHOWN, people.length));
  const placeList = src?.places ?? props.places ?? [];
  const scenePlace = src?.scene?.place ?? null;
  const sceneHere = scenePlace ? (placeList.find((p) => squash(p) === squash(scenePlace)) ?? (placeList.length ? null : scenePlace)) : null;

  const togglePerson = (who: string) => {
    if (people.some((p) => squash(p) === squash(who))) return setPeople(people.filter((p) => squash(p) !== squash(who)));
    if (people.length >= MAX_PEOPLE) return toast(`인물은 ${MAX_PEOPLE}명까지 이을 수 있어요.`, "error");
    setPeople([...people, who]);
  };
  const addWord = () => {
    const next = word.trim().slice(0, KEYWORD_MAX);
    if (squash(next).length < 2) return toast("키워드는 두 글자 이상이어야 해요.", "error");
    if (keywords.some((k) => squash(k) === squash(next))) return setWord("");
    if (keywords.length >= MAX_KEYWORDS) return toast(`키워드는 ${MAX_KEYWORDS}개까지예요.`, "error");
    setKeywords([...keywords, next]);
    setWord("");
  };
  const addScene = () => {
    const m = sceneWord.trim().match(/^s?\s*(\d+)$/i);
    if (!m) return toast("장면 번호를 적어 주세요. 예: S12", "error");
    const id = `S${Number(m[1])}`;
    if (!scenes.includes(id)) {
      if (scenes.length >= MAX_SCENES) return toast(`장면은 ${MAX_SCENES}개까지 이을 수 있어요.`, "error");
      setScenes([...scenes, id]);
    }
    setSceneWord("");
  };
  const fill = async () => {
    if (!messageId || !name.trim()) return;
    const written = details.trim() || people.length || place || keywords.length;
    if (written && !(await confirm("AI 초안으로 바꿀까요?", { body: "적어 둔 세부사항 · 인물 · 장소 · 키워드를 AI 초안으로 바꿔요. 이어 둔 장면은 그대로예요.", ok: "바꾸기" }))) return;
    setDrafting(true);
    try {
      const draft = await mm.post<PropDraft>(lite(chatId, "/props/draft"), { messageId, name });
      setDetails(draft.details);
      setPeople(draft.people);
      setPlace(draft.place ?? "");
      setKeywords(draft.keywords);
      if (draft.scenes.length) setScenes((now) => unique([...now, ...draft.scenes]).slice(0, MAX_SCENES));
    } catch (error) {
      toastError(error);
    } finally {
      setDrafting(false);
    }
  };
  const save = async () => {
    setSaving(true);
    try {
      const body = { name, details, people, scenes, place: place.trim() || null, keywords, pinned };
      const view = item ? await mm.post<MmProps>(lite(chatId, `/prop/${enc(item.id)}`), { item: body }) : await mm.post<MmProps>(lite(chatId, "/props"), { messageId, item: body });
      toast(item ? "소품을 고쳤어요." : "소품으로 남겼어요.", "info", !item && props.onShow ? { label: "보기", run: props.onShow } : undefined);
      props.onSaved?.(view);
      props.onClose();
    } catch (error) {
      toastError(error);
      setSaving(false);
    }
  };
  const remove = async () => {
    if (!item || !(await confirm("이 소품을 지울까요?", { body: "답장에도 더는 넣지 않아요.", ok: "지우기", danger: true }))) return;
    try {
      const view = await mm.del<MmProps>(lite(chatId, `/prop/${enc(item.id)}`));
      toast("소품을 지웠어요.");
      props.onSaved?.(view);
      props.onClose();
    } catch (error) {
      toastError(error);
    }
  };

  if (!item && srcFailed === NEEDS_LITE_SERVER)
    return (
      <Sheet title={props.title ?? "소품으로 남기기"} onClose={props.onClose}>
        <p class="mem-note">{srcFailed}</p>
      </Sheet>
    );

  return (
    <Sheet
      title={props.title ?? (item ? "소품 고치기" : "소품으로 남기기")}
      onClose={props.onClose}
      dirty="auto"
      footer={
        <div class="mem-foot">
          {item && (
            <button class="btn small danger" onClick={() => void remove()}>
              <Icon name="trash" />
              지우기
            </button>
          )}
          <span class="mem-foot-text" />
          <button class="btn primary" disabled={!name.trim() || saving || drafting} onClick={() => void save()}>
            {saving ? "저장하는 중…" : "저장"}
          </button>
        </div>
      }
    >
      <div class="field">
        <span class="field-label">원문{source?.number ? ` #${source.number}` : ""}</span>
        {source ? <blockquote class="mem-quote-text prop-source">{source.text}</blockquote> : !srcFailed && messageId ? <span class="field-hint">원문을 읽는 중…</span> : null}
        {srcFailed && <span class="field-hint">{item ? "원문 메시지를 찾지 못했어요. 남길 때 적어 둔 원문이에요. AI로 채우기는 원문이 있어야 해요." : srcFailed}</span>}
      </div>
      <TextField label="이름" value={name} onValue={setName} maxLength={NAME_MAX} placeholder="예: 파란 목도리" />
      <div class="field">
        <button class="btn small" disabled={!name.trim() || !messageId || !src || drafting || saving} onClick={() => void fill()}>
          <Icon name="sparkle" />
          {drafting ? "채우는 중…" : "AI로 채우기 (유료)"}
        </button>
        <span class="field-hint">기억 모델에게 한 번 물어 세부사항 · 인물 · 장소 · 키워드를 채워요. 고쳐서 저장하면 돼요.</span>
      </div>
      <TextField label="세부사항" value={details} onValue={setDetails} long rows={6} maxLength={DETAILS_MAX} placeholder="생김새 · 누가 누구에게 주었는지 · 얽힌 일 · 어디에 있는지" />

      <div class="field">
        <span class="field-label">인물</span>
        {pool.length ? (
          <div class="mem-chips prop-people">
            {shownPeople.map((who) => {
              const on = people.some((p) => squash(p) === squash(who));
              return (
                <button key={who} class="chip" aria-pressed={on} onClick={() => togglePerson(who)}>
                  {who}
                </button>
              );
            })}
            {pool.length > shownPeople.length && (
              <button class="chip" onClick={() => setMorePeople(true)}>
                더 보기 ({pool.length - shownPeople.length})
              </button>
            )}
          </div>
        ) : (
          <span class="field-hint">{src || srcFailed ? "고를 수 있는 사람이 아직 없어요." : "사람 목록을 읽는 중…"}</span>
        )}
        <span class="field-hint">고르면 키워드가 나와도 이 사람이 지금 장면이나 대화에 있을 때만 넣어요.</span>
      </div>

      <div class="field">
        {placeList.length ? (
          <Select<string>
            label="장소"
            value={place}
            options={[["", "이어 둔 장소 없음"], ...unique(place ? [place, ...placeList] : placeList).map((p): [string, string] => [p, p])]}
            onChange={setPlace}
          />
        ) : (
          <TextField label="장소" value={place} onValue={setPlace} maxLength={NAME_MAX} placeholder="장면의 장소 이름" />
        )}
        {sceneHere && squash(sceneHere) !== squash(place) && (
          <div class="mem-chips">
            <button class="chip" onClick={() => setPlace(sceneHere)}>
              원문 장면의 장소: {sceneHere}
            </button>
          </div>
        )}
        <span class="field-hint">지금 장면이 이 장소면 키워드 없이도 넣어요. 늘 그 자리에 있는 것에만 이어 주세요.</span>
      </div>

      <div class="field">
        <span class="field-label">장면</span>
        {scenes.length > 0 && (
          <div class="mem-chips">
            {scenes.map((id) => (
              <button key={id} class="chip" aria-label={`${id} 빼기`} onClick={() => setScenes(scenes.filter((s) => s !== id))}>
                {id}
                {titles[id] ? ` ${titles[id]}` : ""}
                <Icon name="close" />
              </button>
            ))}
          </div>
        )}
        <div class="prop-add">
          <input class="input" value={sceneWord} placeholder="장면 번호 (예: S12)" inputMode="text" onInput={(e) => setSceneWord((e.target as HTMLInputElement).value)} onKeyDown={(e) => isEnter(e) && addScene()} />
          <button class="btn small" disabled={!sceneWord.trim()} onClick={addScene}>
            잇기
          </button>
        </div>
        <span class="field-hint">기억 서재에서 이 소품이 나온 장면으로 갈 수 있게 이어 둬요.</span>
      </div>

      <div class="field">
        <span class="field-label">키워드</span>
        {keywords.length > 0 && (
          <div class="mem-chips">
            {keywords.map((k) => (
              <button key={k} class="chip" aria-label={`${k} 빼기`} onClick={() => setKeywords(keywords.filter((x) => x !== k))}>
                {k}
                <Icon name="close" />
              </button>
            ))}
          </div>
        )}
        <div class="prop-add">
          <input class="input" value={word} maxLength={KEYWORD_MAX} placeholder="대화에서 이 소품을 부르는 말" onInput={(e) => setWord((e.target as HTMLInputElement).value)} onKeyDown={(e) => isEnter(e) && addWord()} />
          <button class="btn small" disabled={!word.trim()} onClick={addWord}>
            더하기
          </button>
        </div>
        <span class="field-hint">내 새 메시지나 바로 앞 답장에 이 말이 나오면 넣어요. 비우면 이름으로 찾아요.</span>
      </div>

      <Toggle label="늘 넣기" hint="키워드가 나오지 않아도 답장마다 넣어요." checked={pinned} onChange={setPinned} />
      <p class="field-hint">답장마다 소품은 세 개 · 600자까지 들어가요 (늘 넣기 → 키워드 → 장소 차례).</p>
    </Sheet>
  );
}

export function PropsTab() {
  const { chatId } = useMem();
  const [view, setView] = useState<MmProps | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [edit, setEdit] = useState<MmProp | null>(null);
  useEffect(() => {
    let alive = true;
    setView(null);
    setFailed(null);
    mm.get<MmProps>(lite(chatId, "/props"))
      .then((next) => alive && setView(next))
      .catch((error) => alive && setFailed(say(error)));
    return () => {
      alive = false;
    };
  }, [chatId]);
  if (failed) return <p class="mem-note warn">소품을 읽지 못했어요. {failed}</p>;
  if (!view) return <div class="loading">펼치는 중…</div>;
  return (
    <>
      <Section title="소품" count={view.count} hint={`채팅에서 직접 고른 물건 · 그림 · 편지 같은 것이에요. 늘 넣기 · 키워드 · 장소가 맞으면 답장에 넣어요 (${view.inject.items}개 · ${view.inject.chars}자까지).`}>
        {!view.items.length && <EmptyNote title="아직 남긴 소품이 없어요">채팅에서 글을 드래그해 '기억으로 정리'를 누르고, 나온 창에서 '소품 정리'로 바꿔 남겨요.</EmptyNote>}
        {/* 사실 › 인물처럼 이름만 보이게 접어 둔다 (늘 넣기는 이름 앞에 핀). 누르면 세부사항 · 인물 · 장소 · 키워드 · 원문 · 장면 고리 · ⋮ */}
        {view.items.length > 0 && (
          <div class="mem-rows">
            {view.items.map((item) => (
              <FoldBox
                key={item.id}
                id={`${chatId}|prop|${item.id}`}
                class="prop-card"
                attrs={{ "data-prop": item.id }}
                title={
                  <b class="mem-title">
                    {item.pinned && <Icon name="pin" />}
                    {item.name}
                  </b>
                }
              >
                <div class="mem-wcard mem-wfold-body">
                  <div class="mem-wcard-main">
                    {item.details && <span class="mem-sum open">{item.details}</span>}
                    <People label="인물" list={item.people} />
                    <People label="장소" list={item.place ? [item.place] : []} />
                    <span class="mem-meta">
                      <span>키워드 {item.keywords.join(", ")}</span>
                      {item.source?.number ? <span>원문 #{item.source.number}</span> : null}
                      {item.pinned && <span>늘 넣기</span>}
                    </span>
                    {item.scenes.length > 0 && (
                      <span class="mem-links">
                        {item.scenes.map((id) => (
                          <SceneLink key={id} scene={{ id, title: item.sceneTitles?.[id] ?? "" }} />
                        ))}
                      </span>
                    )}
                  </div>
                  <MoreButton label={`${item.name} 고치기`} onClick={() => setEdit(item)} />
                </div>
              </FoldBox>
            ))}
          </div>
        )}
      </Section>
      {edit && <PropSheet key={edit.id} chatId={chatId} item={edit} places={view.places} onClose={() => setEdit(null)} onSaved={setView} />}
    </>
  );
}
