// Requests to Marinara's server from inside the extension: same origin, Marinara's sign-in cookie, and the header
// Marinara asks of every request a page script makes.
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const HEADERS = { "x-marinara-csrf": "1" } as const;

/** Routes only this edition's server module has (the original module answers them with "not found"). */
const LITE_ONLY = /\/lite\/|\/lite-|\/settings\/lite-/;
/** Said when such a route is missing: the server runs another edition of the memory module, or an older lite one. */
export const NEEDS_LITE_SERVER = "이 기능은 서버에 이 화면과 같은 판의 라이트판 기억 모듈이 있어야 써요. 한눈에 탭의 안내대로 서버 모듈을 맞춰 주세요.";

function explain(status: number, data: unknown, text: string, path: string): string {
  const said = (data as { error?: unknown } | null)?.error;
  // A route the server does not have: Fastify answers 404 with error "Not Found" and a "Route … not found" message
  const missing = status === 404 && (!said || said === "Not Found" || /route .* not found/i.test(String((data as { message?: unknown } | null)?.message ?? "")));
  if (missing && LITE_ONLY.test(path)) return NEEDS_LITE_SERVER;
  if (typeof said === "string" && said && !missing) return said;
  if (status === 404) return "서버에 기억 모듈이 없거나 꺼져 있습니다. 서버에 기억 모듈을 설치했는지 확인해 주세요.";
  if (status === 401) return "마리나라 로그인이 끝났습니다. 페이지를 새로 고쳐 다시 로그인한 뒤 기억 서재를 열어 주세요.";
  if (status === 413) return "보낸 파일이 너무 큽니다.";
  return text.slice(0, 200) || `서버 오류 (${status})`;
}

async function request<T>(method: string, path: string, body?: unknown, raw?: { body: Blob; type: string }): Promise<T> {
  const init: RequestInit = { method, credentials: "same-origin", cache: "no-store", headers: { ...HEADERS } };
  if (raw) {
    (init.headers as Record<string, string>)["content-type"] = raw.type;
    init.body = raw.body;
  } else if (method !== "GET" && method !== "HEAD") {
    (init.headers as Record<string, string>)["content-type"] = "application/json";
    init.body = JSON.stringify(body ?? {});
  }
  let response: Response;
  try {
    response = await fetch(`/api${path}`, init);
  } catch {
    throw new ApiError("서버에 연결하지 못했습니다. 마리나라가 다시 켜지는 중이라면 잠시 뒤에 다시 시도해 주세요.", 0);
  }
  const text = await response.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!response.ok) throw new ApiError(explain(response.status, data, text, path), response.status);
  // A page instead of an answer: the server sent its web page for a route it does not have
  if (data === null && /^\s*</.test(text)) throw new ApiError(explain(404, null, "", path), 404);
  return data as T;
}

export const api = {
  get: <T>(path: string) => request<T>("GET", path),
  post: <T>(path: string, body: unknown = {}) => request<T>("POST", path, body),
  patch: <T>(path: string, body: unknown) => request<T>("PATCH", path, body),
  put: <T>(path: string, body: unknown) => request<T>("PUT", path, body),
  del: <T>(path: string) => request<T>("DELETE", path),
  /** A file sent as the body as it is (the meaning-search index). */
  sendFile: <T>(path: string, file: Blob, type = "application/x-memory-vectors") => request<T>("POST", path, undefined, { body: file, type }),
};

/** The file name a server put in Content-Disposition (filename* first). */
function nameFrom(header: string | null, fallback: string): string {
  if (!header) return fallback;
  const star = /filename\*=UTF-8''([^;]+)/i.exec(header);
  if (star) {
    try {
      return decodeURIComponent(star[1]!.trim());
    } catch {
      // the plain name below
    }
  }
  const plain = /filename="?([^";]+)"?/i.exec(header);
  return plain ? plain[1]!.trim() : fallback;
}

/** Saves a text or JSON value as a file on this device. */
export function saveBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.rel = "noopener";
  (document.body || document.documentElement).append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Downloads what a GET route sends (with Marinara's header) and saves it under the name the server gave. */
export async function downloadFrom(path: string, fallback = "download.json"): Promise<void> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, { credentials: "same-origin", cache: "no-store", headers: { ...HEADERS } });
  } catch {
    throw new ApiError("서버에 연결하지 못했습니다.", 0);
  }
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
    throw new ApiError(explain(response.status, data, text, path), response.status);
  }
  saveBlob(await response.blob(), nameFrom(response.headers.get("content-disposition"), fallback));
}
