import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

/** Mỗi nguồn một trang, một tệp dữ liệu <nguồn>.json và một tệp trạng thái riêng. */
export const sources = {
  upwork: { name: "Upwork", profileUrl: "https://www.upwork.com/", jobUrl: /^https:\/\/www\.upwork\.com\/jobs\/(~\d+)(\?|$)/, newLabel: "Ngoài sheet" },
  indeed: { name: "Indeed", profileUrl: "https://profile.indeed.com", jobUrl: /^https:\/\/to\.indeed\.com\/[a-z0-9]+$/, newLabel: "Mới" },
} as const;
export type Source = keyof typeof sources;
export const isSource = (s: string): s is Source => Object.hasOwn(sources, s);

export const fits = ["Cao", "Khá", "Có điều kiện"] as const;
export const statuses = ["Chưa nộp", "Đã nộp", "Bỏ qua"] as const;
/** Đánh giá của Claude: có nên nộp job này không. */
export const verdicts = ["Nên nộp", "Cân nhắc", "Không nên"] as const;
export type Status = (typeof statuses)[number];

export type Job = {
  fit: (typeof fits)[number];
  title: string;
  url: string;
  /** Chỉ Upwork có. */
  connects?: number | null;
  proposals?: string;
  /** Chỉ Indeed có. */
  company?: string;
  posted?: string;
  budget: string;
  group: string;
  client: string;
  why: string;
  note: string;
  applied: boolean;
  isNew?: boolean;
  advice?: { verdict: (typeof verdicts)[number]; reason: string };
};

/** Đơn đã nộp đọc từ chính nền tảng, giữ cả job đã đóng hoặc không còn trong danh sách jobs. */
export type Application = { title: string; url: string; company?: string; sentAt: string; bid: string; status: string; closed: boolean };

/** Một phần của hồ sơ (kinh nghiệm, học vấn, portfolio...), chữ giữ nguyên như trên trang gốc. */
export type ProfileSection = { title: string; items: { name: string; sub?: string; text?: string }[] };

export type JobsData = {
  updatedAt: string;
  connects?: number;
  profile: { name: string; title: string; url: string; rate: string; location: string; languages: string; reviews: string; skills: string[]; overview?: string; sections?: ProfileSection[] };
  jobs: Job[];
  applications?: Application[];
};

/** Khoá trạng thái, phải giữ nguyên giữa các lần cập nhật. Indeed đổi link sau mỗi lần tìm nên dùng công ty và tên job. */
export const jobKey = (source: Source, j: Pick<Job, "url" | "company" | "title">) => (source === "upwork" ? sources.upwork.jobUrl.exec(j.url)![1] : `${j.company} | ${j.title}`.toLowerCase());

const texts = (o: Record<string, unknown>, keys: string[]) => keys.every((k) => typeof o?.[k] === "string");

/** Đọc và kiểm tra tệp tải lên; sai định dạng thì báo lỗi để không ghi đè dữ liệu đang tốt. */
export function parseJobs(source: Source, json: string): JobsData {
  const { profileUrl, jobUrl } = sources[source];
  const upwork = source === "upwork";
  const d = JSON.parse(json);
  if (!d || Number.isNaN(Date.parse(d.updatedAt)) || (upwork && typeof d.connects !== "number")) throw new Error("Thiếu updatedAt hoặc connects");
  const p = d.profile;
  if (!texts(p, ["name", "title", "url", "rate", "location", "languages", "reviews"]) || !p.url.startsWith(profileUrl))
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
      !texts(j, ["title", "url", "budget", "group", "client", "why", "note", ...(upwork ? ["proposals"] : ["company", "posted"])]) ||
      !jobUrl.test(j.url) ||
      !fits.includes(j.fit) ||
      (upwork && j.connects !== null && typeof j.connects !== "number") ||
      !(j.advice === undefined || (texts(j.advice, ["reason"]) && verdicts.includes(j.advice.verdict)))
    )
      throw new Error(`Job thứ ${i + 1} không hợp lệ`);
  });
  if (
    !(d.applications === undefined || Array.isArray(d.applications)) ||
    !(d.applications ?? []).every(
      (a: Application) =>
        texts(a, ["title", "url", "sentAt", "bid", "status", ...(upwork ? [] : ["company"])]) && jobUrl.test(a.url) && !Number.isNaN(Date.parse(a.sentAt)) && typeof a.closed === "boolean",
    )
  )
    throw new Error("Phần job đã nộp không hợp lệ");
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

export async function getJobs(source: Source) {
  const s = await read(`${source}.json`);
  return s === null ? null : parseJobs(source, s);
}
export const saveJobs = (source: Source, d: JobsData) => write(`${source}.json`, d);

export async function getStatuses(source: Source): Promise<Record<string, Status>> {
  return JSON.parse((await read(`${source}-status.json`)) ?? "{}");
}
// shortcut: đọc rồi ghi không khoá tệp, chỉ đúng khi một người dùng; nhiều người thì chuyển sang cơ sở dữ liệu.
export async function saveStatus(source: Source, id: string, status: Status) {
  await write(`${source}-status.json`, { ...(await getStatuses(source)), [id]: status });
}

export type Refresh = { startedAt: string; url: string };
/** Lượt tìm job gần nhất do nút "Tìm job mới" gọi; url là phiên Claude đang chạy. */
export async function getRefresh(source: Source): Promise<Refresh | null> {
  return JSON.parse((await read(`${source}-refresh.json`)) ?? "null");
}
export const saveRefresh = (source: Source, r: Refresh) => write(`${source}-refresh.json`, r);

/** running: chưa có dữ liệu mới hơn lúc bấm. Quá 30 phút coi như lượt đó hỏng, để bấm lại được. */
export function refreshState(r: Refresh | null, updatedAt: string | undefined, now = Date.now()) {
  if (!r || (updatedAt && Date.parse(updatedAt) >= Date.parse(r.startedAt))) return "idle";
  return now - Date.parse(r.startedAt) < 30 * 60_000 ? "running" : "failed";
}
