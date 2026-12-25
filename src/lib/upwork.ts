import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export const fits = ["Cao", "Khá", "Có điều kiện"] as const;
export const statuses = ["Chưa nộp", "Đã nộp", "Bỏ qua"] as const;
/** Đánh giá của Claude: có nên tốn Connects cho job này không. */
export const verdicts = ["Nên nộp", "Cân nhắc", "Không nên"] as const;
export type Status = (typeof statuses)[number];

export type Job = {
  fit: (typeof fits)[number];
  title: string;
  url: string;
  connects: number | null;
  budget: string;
  proposals: string;
  group: string;
  client: string;
  why: string;
  note: string;
  applied: boolean;
  isNew?: boolean;
  advice?: { verdict: (typeof verdicts)[number]; reason: string };
};

/** Một phần của hồ sơ Upwork (kinh nghiệm, học vấn, portfolio...), chữ giữ nguyên như trên Upwork. */
export type ProfileSection = { title: string; items: { name: string; sub?: string; text?: string }[] };

export type UpworkData = {
  updatedAt: string;
  connects: number;
  profile: { name: string; title: string; url: string; rate: string; location: string; languages: string; reviews: string; skills: string[]; overview?: string; sections?: ProfileSection[] };
  jobs: Job[];
};

/** Mã job (~02...) trong link Upwork: giữ nguyên giữa các lần cập nhật nên dùng làm khoá trạng thái. */
export const jobId = (url: string) => /^https:\/\/www\.upwork\.com\/jobs\/(~\d+)(\?|$)/.exec(url)?.[1];

const texts = (o: Record<string, unknown>, keys: string[]) => keys.every((k) => typeof o?.[k] === "string");

/** Đọc và kiểm tra tệp tải lên; sai định dạng thì báo lỗi để không ghi đè dữ liệu đang tốt. */
export function parseUpwork(json: string): UpworkData {
  const d = JSON.parse(json);
  if (!d || Number.isNaN(Date.parse(d.updatedAt)) || typeof d.connects !== "number") throw new Error("Thiếu updatedAt hoặc connects");
  const p = d.profile;
  if (!texts(p, ["name", "title", "url", "rate", "location", "languages", "reviews"]) || !p.url.startsWith("https://www.upwork.com/"))
    throw new Error("Phần profile không hợp lệ");
  if (!Array.isArray(p.skills) || !p.skills.every((s: unknown) => typeof s === "string")) throw new Error("Phần skills không hợp lệ");
  const optional = (v: unknown) => v === undefined || typeof v === "string";
  if (
    !optional(p.overview) ||
    !(p.sections ?? []).every((x: ProfileSection) => texts(x, ["title"]) && x.items.every((i) => texts(i, ["name"]) && optional(i.sub) && optional(i.text)))
  )
    throw new Error("Phần hồ sơ chi tiết không hợp lệ");
  if (!Array.isArray(d.jobs)) throw new Error("Thiếu danh sách jobs");
  d.jobs.forEach((j: Job, i: number) => {
    if (
      !texts(j, ["title", "url", "budget", "proposals", "group", "client", "why", "note"]) ||
      !jobId(j.url) ||
      !fits.includes(j.fit) ||
      !(j.connects === null || typeof j.connects === "number") ||
      !(j.advice === undefined || (texts(j.advice, ["reason"]) && verdicts.includes(j.advice.verdict)))
    )
      throw new Error(`Job thứ ${i + 1} không hợp lệ`);
  });
  return d;
}

// Trên Hostinger đặt ADMIN_DATA_DIR ra ngoài thư mục web, vì mỗi lần deploy thư mục web bị thay mới.
const file = (name: string) => path.join(/*turbopackIgnore: true*/ process.env.ADMIN_DATA_DIR || path.join(process.cwd(), "data"), name);

async function read(name: string) {
  try {
    return await readFile(file(name), "utf8");
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw e;
  }
}

/** Ghi ra tệp tạm rồi đổi tên, để đang ghi mà lỗi thì tệp cũ vẫn nguyên. */
async function write(name: string, data: unknown) {
  await mkdir(path.dirname(file(name)), { recursive: true });
  await writeFile(file(`${name}.tmp`), JSON.stringify(data, null, 2), { mode: 0o600 });
  await rename(file(`${name}.tmp`), file(name));
}

export async function getUpwork() {
  const s = await read("upwork.json");
  return s === null ? null : parseUpwork(s);
}
export const saveUpwork = (d: UpworkData) => write("upwork.json", d);

export async function getStatuses(): Promise<Record<string, Status>> {
  return JSON.parse((await read("upwork-status.json")) ?? "{}");
}
// shortcut: đọc rồi ghi không khoá tệp, chỉ đúng khi một người dùng; nhiều người thì chuyển sang cơ sở dữ liệu.
export async function saveStatus(id: string, status: Status) {
  await write("upwork-status.json", { ...(await getStatuses()), [id]: status });
}

export type Refresh = { startedAt: string; url: string };
/** Lượt tìm job gần nhất do nút "Tìm job mới" gọi; url là phiên Claude đang chạy. */
export async function getRefresh(): Promise<Refresh | null> {
  return JSON.parse((await read("upwork-refresh.json")) ?? "null");
}
export const saveRefresh = (r: Refresh) => write("upwork-refresh.json", r);

/** running: chưa có dữ liệu mới hơn lúc bấm. Quá 30 phút coi như lượt đó hỏng, để bấm lại được. */
export function refreshState(r: Refresh | null, updatedAt: string | undefined, now = Date.now()) {
  if (!r || (updatedAt && Date.parse(updatedAt) >= Date.parse(r.startedAt))) return "idle";
  return now - Date.parse(r.startedAt) < 30 * 60_000 ? "running" : "failed";
}
