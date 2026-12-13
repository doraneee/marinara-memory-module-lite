// Screen words for a novel room (a room type of the shared screens; Marinara rooms use the words as written).
let story = false;

export function setStoryWords(on: boolean): void {
  story = on;
}
export const storyWords = (): boolean => story;

const JOSA: Record<string, string> = { 를: "을", 가: "이", 는: "은", 와: "과", 로: "으로", 라: "이라", 예요: "이에요", 였: "이었", 면: "이면", 야: "이야", 랑: "이랑" };
const withJosa = (word: string) => (_match: string, josa?: string) => `${word}${josa ? (JOSA[josa] ?? josa) : ""}`;

type Rule = [RegExp, string | ((match: string, ...groups: string[]) => string)];
const RULES: Rule[] = [
  [/챕터(예요|였|를|가|는|와|로|라|면|야|랑)?/g, withJosa("대목")],
  [/역할극 답장을 쓸 때/g, "챕터를 쓸 때"],
  [/답장을 쓰는 모델/g, "챕터를 쓰는 모델"],
  [/답장 모델/g, "쓰는 모델"],
  [/답장을 (쓸|만들) 때/g, "챕터를 쓸 때"],
  [/답장할 때/g, "챕터를 쓸 때"],
  [/답장마다/g, "챕터를 쓸 때마다"],
  [/다음 답장부터/g, "다음에 챕터를 쓸 때부터"],
  [/이번 답장에/g, "이번에 쓸 때"],
  [/답장은 만들지 않고/g, "챕터는 쓰지 않고"],
  [/답장 자체는/g, "챕터 쓰기 자체는"],
  [/답장의 생각/g, "챕터를 쓸 때의 생각"],
  [/답장 기억/g, "쓰기 요청의 기억"],
  [/답장에는/g, "쓰기 요청에는"],
  [/답장에/g, "쓰기 요청에"],
  [/답장 뒤/g, "챕터를 쓴 뒤"],
  [/답장 안의/g, "본문 안의"],
  [/답장/g, "챕터 쓰기"],
  [/보낼 메시지/g, "작가 메모"],
  [/채팅 메시지/g, "소설의 챕터"],
  [/내 메시지(를|가|는|와)?/g, withJosa("내 글")],
  [/메시지/g, "챕터"],
  [/ 기억을 꺼 둔 방에도 들어가요\./g, ""],
  [/ 이 방의 워치를 켜면 워치의 날짜 · 시각 · 날씨도 읽어요\./g, ""],
  [/채팅 전체를 가져온 방/g, "챕터가 모두 있는 소설"],
  [/채팅 ?방의/g, "소설의"],
  [/채팅 ?방/g, "소설"],
  [/지금은 방에 없어요/g, "지금은 소설에 없어요"],
  [/지운 방이에요/g, "지운 소설이에요"],
  [/이 방으로/g, "이 소설로"],
  [/이 방(?=은|을|이|의|에|도|만|과|마|$|[^가-힣])/g, "이 소설"],
  [/채팅 글/g, "소설의 글"],
  [/채팅으로/g, "글로"],
  [/채팅/g, "글"],
];

export function rangeWords(start: number, end: number): string {
  if (!story) return `메시지 ${start}~${end}`;
  return start === end ? `챕터 ${start}` : `챕터 ${start}~${end}`;
}

export function storyText(text: string): string {
  let out = text;
  for (const [pattern, to] of RULES) out = out.replace(pattern, to as never);
  return out;
}

export function sw(text: string): string;
export function sw(strings: TemplateStringsArray, ...values: unknown[]): string;
export function sw(first: string | TemplateStringsArray, ...values: unknown[]): string {
  if (typeof first === "string") return story ? storyText(first) : first;
  let out = "";
  for (let i = 0; i < first.length; i++) {
    out += story ? storyText(first[i]!) : first[i]!;
    if (i < values.length) out += String(values[i]);
  }
  return out;
}
