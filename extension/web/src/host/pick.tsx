// Text picked in Marinara's chat: one sheet that sums it up as a memory (the original module's '기억으로 정리') or
// keeps it as a keepsake (사실 › 소품), switched at the top.
import { useState } from "preact/hooks";
import { Segmented, Sheet } from "../components/ui.tsx";
import { PickSheet } from "../screens/memory/chat-picks.tsx";
import { PropSheet } from "../screens/memory/props.tsx";
import type { MemTab } from "../screens/memory/parts.tsx";
import type { Picked } from "./page.ts";

type Mode = "memory" | "prop";

export function PickChoice({ picked, onClose, onShow }: { picked: Picked; onClose: () => void; onShow: (tab: MemTab) => void }) {
  const [mode, setMode] = useState<Mode>("memory");
  // The memory model is asked only after the button: switching to 소품 first costs nothing
  const [started, setStarted] = useState(false);
  const switcher = (
    <Segmented<Mode>
      label="정리할 것"
      value={mode}
      options={[
        ["memory", "기억 정리"],
        ["prop", "소품 정리"],
      ]}
      onChange={setMode}
    />
  );
  if (mode === "memory") {
    if (started) return <PickSheet chatId={picked.chatId} parts={picked.parts.map((p) => ({ id: p.sourceId, text: p.text, plain: p.text }))} onClose={onClose} />;
    return (
      <Sheet
        title={switcher}
        onClose={onClose}
        footer={
          <div class="mem-foot">
            <span class="field-hint mem-foot-text">기억 모델을 한 번 불러요</span>
            <button class="btn primary" onClick={() => setStarted(true)}>
              기억으로 정리
            </button>
          </div>
        }
      >
        <p class="mem-lead">고른 글을 기억 모델이 제목과 내용으로 정리해 남겨요. 관련된 이야기가 나오면 원문과 함께 답장에 참고해요.</p>
        {picked.parts.map((p, i) => (
          <blockquote key={i} class="mem-quote-text">
            {p.text}
          </blockquote>
        ))}
      </Sheet>
    );
  }
  if (picked.parts.length !== 1)
    return (
      <Sheet title={switcher} onClose={onClose}>
        <p class="mem-note">소품은 메시지 하나에서만 남길 수 있어요. 메시지 하나 안의 글을 다시 골라 주세요.</p>
      </Sheet>
    );
  return <PropSheet title={switcher} chatId={picked.chatId} messageId={picked.parts[0]!.sourceId} onClose={onClose} onShow={() => onShow("props")} />;
}
