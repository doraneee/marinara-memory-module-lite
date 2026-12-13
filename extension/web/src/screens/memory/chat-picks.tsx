// '기억으로 정리': text picked in the chat, written down by the memory model as one memory.
import { useEffect, useRef, useState } from "preact/hooks";
import { Icon } from "../../components/Icon.tsx";
import { confirm, Sheet } from "../../components/ui.tsx";
import { toast, toastError } from "../../lib/store.ts";
import { lite, enc, mm, room } from "./mm.ts";
import { TextField } from "./parts.tsx";

export interface Selected {
  id: string;
  title: string;
  summary: string;
  stale?: boolean;
  parts: Array<{ text: string }>;
}

export function SelectedSheet(props: { item: Selected; note?: string; onClose: () => void; onSave: (title: string, summary: string) => void; onRemove: () => void }) {
  const [title, setTitle] = useState(props.item.title);
  const [summary, setSummary] = useState(props.item.summary);
  return (
    <Sheet
      title="직접 고른 기억"
      onClose={props.onClose}
      dirty={title !== props.item.title || summary !== props.item.summary}
      footer={
        <div class="mem-foot">
          <button class="btn small danger" onClick={props.onRemove}>
            <Icon name="trash" />
            지우기
          </button>
          <button class="btn primary" disabled={!title.trim() || !summary.trim()} onClick={() => props.onSave(title, summary)}>
            저장
          </button>
        </div>
      }
    >
      {props.note && <p class="mem-note">{props.note}</p>}
      <TextField label="제목" value={title} onValue={setTitle} maxLength={100} />
      <TextField label="내용" value={summary} onValue={setSummary} long rows={5} maxLength={4000} />
      {props.item.parts.map((p, i) => (
        <blockquote key={i} class="mem-quote-text">
          {p.text}
        </blockquote>
      ))}
    </Sheet>
  );
}

export interface PickPart {
  id: string;
  text: string;
  plain: string;
}

export function PickSheet({ chatId, parts, onClose }: { chatId: string; parts: PickPart[]; onClose: () => void }) {
  const [done, setDone] = useState<{ memory: Selected; duplicate: boolean } | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const open = useRef(true);
  useEffect(() => {
    const send = (plain: boolean) => mm.post<{ duplicate: boolean; memory: Selected }>(room(chatId, "/selected-memory"), { parts: parts.map((p) => ({ sourceId: p.id, text: plain ? p.plain : p.text })) });
    void (async () => {
      try {
        let result: { duplicate: boolean; memory: Selected };
        try {
          result = await send(false);
        } catch (error) {
          const mismatch = error instanceof Error && error.message.includes("원문과 일치하지");
          if (!mismatch || !parts.some((p) => p.plain && p.plain !== p.text)) throw error;
          result = await send(true);
        }
        if (open.current) setDone(result);
        else toast(result.duplicate ? "이미 정리한 글이에요." : "고른 글을 기억으로 정리했어요. 기억 서재 › 한눈에서 볼 수 있어요.");
      } catch (error) {
        if (open.current) setFailed(error instanceof Error ? error.message : String(error));
        else toastError(error);
      }
    })();
    return () => {
      open.current = false;
    };
  }, []);
  if (!done)
    return (
      <Sheet title="기억으로 정리" onClose={onClose}>
        {failed ? (
          <p class="mem-note warn">정리하지 못했어요. {failed}</p>
        ) : (
          <p class="mem-note">
            <span>고른 글을 기억 모델이 정리하는 중이에요… (기억 모델을 한 번 불러요)</span>
            <span>닫아도 정리는 끝까지 하고 알려 드려요.</span>
          </p>
        )}
        {parts.map((p, i) => (
          <blockquote key={i} class="mem-quote-text">
            {p.text}
          </blockquote>
        ))}
      </Sheet>
    );
  const { memory } = done;
  return (
    <SelectedSheet
      item={memory}
      note={done.duplicate ? "이미 정리한 글이라 남겨 둔 것을 보여 드려요." : "정리했어요. 고칠 데가 있으면 고쳐서 저장해요. 관련된 이야기가 나오면 원문과 함께 답장에 참고해요."}
      onClose={onClose}
      onSave={async (title, summary) => {
        try {
          await mm.post(lite(chatId, `/selected-memory/${enc(memory.id)}`), { title, summary });
          toast("직접 고른 기억을 고쳤어요.");
          onClose();
        } catch (error) {
          toastError(error);
        }
      }}
      onRemove={async () => {
        if (!(await confirm("고른 기억을 지울까요?", { ok: "지우기", danger: true }))) return;
        try {
          await mm.del(room(chatId, `/selected-memory/${enc(memory.id)}`));
          toast("고른 기억을 지웠어요.");
          onClose();
        } catch (error) {
          toastError(error);
        }
      }}
    />
  );
}
