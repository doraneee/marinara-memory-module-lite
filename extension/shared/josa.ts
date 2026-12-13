// Korean particles after a name: the one that fits the last syllable (with or without a final consonant).
const PAIRS = {
  "을/를": ["을", "를"],
  "이/가": ["이", "가"],
  "은/는": ["은", "는"],
  "과/와": ["과", "와"],
  "아/야": ["아", "야"],
} as const;

export type JosaPair = keyof typeof PAIRS;

export function josa(word: string, pair: JosaPair): string {
  const [withFinal, withoutFinal] = PAIRS[pair];
  const last = word.trim().at(-1);
  if (!last) return word;
  const code = last.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return `${word}${withFinal}(${withoutFinal})`;
  return `${word}${(code - 0xac00) % 28 ? withFinal : withoutFinal}`;
}

export function ro(word: string): string {
  const last = word.trim().at(-1);
  if (!last) return "로";
  const code = last.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return /[0-9]/.test(last) ? (/[036]/.test(last) ? "으로" : "로") : "(으)로";
  const fin = (code - 0xac00) % 28;
  return fin === 0 || fin === 8 ? "로" : "으로";
}

export function quoted(word: string, pair: JosaPair): string {
  return `'${word}'${josa(word, pair).slice(word.length)}`;
}

export function quotedRo(word: string): string {
  return `'${word}'${ro(word)}`;
}
