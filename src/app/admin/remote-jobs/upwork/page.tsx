import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";

export const metadata: Metadata = { title: "Upwork" };

const fits = ["Cao", "Khá", "Có điều kiện"] as const;

type Job = {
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
};

type UpworkData = {
  updatedAt: string;
  connects: number;
  profile: { name: string; title: string; url: string; rate: string; location: string; languages: string; reviews: string; skills: string[] };
  jobs: Job[];
};

/** Ảnh chụp dữ liệu Upwork, nằm ngoài git vì repo công khai. Trả về null khi chưa có tệp. */
async function getData(): Promise<UpworkData | null> {
  try {
    return JSON.parse(await readFile(path.join(process.cwd(), "data/upwork.json"), "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw e;
  }
}

function connectsText(cost: number | null, have: number) {
  if (cost === null) return "Chưa rõ số Connects";
  if (cost === 0) return "Miễn phí (lời mời)";
  return `${cost} Connects, ${cost <= have ? "đủ" : `thiếu ${cost - have}`}`;
}

export default async function UpworkPage() {
  // Kiểm tra lại ngay tại chỗ đọc dữ liệu, không chỉ dựa vào proxy.
  if (!isAdmin((await headers()).get("authorization"))) notFound();
  const data = await getData();

  if (!data)
    return (
      <>
        <h1 className="h-display text-3xl">Upwork</h1>
        <p className="mt-3 text-muted">
          Chưa có dữ liệu. Đặt tệp <code>data/upwork.json</code> vào thư mục gốc của dự án rồi tải lại trang.
        </p>
      </>
    );

  const { profile: p, connects, jobs } = data;
  return (
    <div className="max-w-5xl">
      <h1 className="h-display text-3xl">Upwork</h1>
      <p className="mt-2 text-sm text-muted">
        Cập nhật lúc {new Date(data.updatedAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" })}. Số
        proposal và trạng thái trên Upwork thay đổi từng giờ.
      </p>

      <section aria-labelledby="profile" className="mt-6 rounded-xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="profile" className="text-xl font-bold">
              <a href={p.url} target="_blank" rel="noreferrer" className="link-quiet">
                {p.name}
              </a>
            </h2>
            <p className="mt-1">{p.title}</p>
            <p className="mt-1 text-sm text-muted">
              {p.rate}, {p.location}, {p.languages}, {p.reviews}
            </p>
          </div>
          <p className="rounded-lg bg-brandsoft px-4 py-2">
            <span className="text-2xl font-bold">{connects}</span> Connects
          </p>
        </div>
        <ul aria-label="Kỹ năng" className="mt-4 flex flex-wrap gap-2 text-sm">
          {p.skills.map((s) => (
            <li key={s} className="rounded-md bg-surface2 px-2.5 py-1">
              {s}
            </li>
          ))}
        </ul>
      </section>

      {fits.map((fit) => {
        const list = jobs.filter((j) => j.fit === fit);
        if (!list.length) return null;
        return (
          <section key={fit} className="mt-8">
            <h2 className="text-xl font-bold">
              Độ hợp: {fit.toLowerCase()} <span className="font-normal text-muted">({list.length})</span>
            </h2>
            <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface">
              {list.map((j) => (
                <li key={j.url} className="grid gap-x-6 gap-y-3 p-5 lg:grid-cols-[1fr_15rem]">
                  <div className="min-w-0">
                    <h3 className="font-semibold">
                      <a href={j.url} target="_blank" rel="noreferrer" className="link-quiet">
                        {j.title}
                      </a>
                      {j.isNew && <span className="ml-2 whitespace-nowrap rounded bg-brandsoft px-2 py-0.5 text-xs font-semibold">Ngoài sheet</span>}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{j.client}</p>
                    <p className="mt-3 text-sm">
                      <strong>Vì sao hợp:</strong> {j.why}
                    </p>
                    <p className="mt-1 text-sm">
                      <strong>Lưu ý:</strong> {j.note}
                    </p>
                  </div>
                  <dl className="space-y-1 text-sm">
                    {[
                      ["Ngân sách", j.budget],
                      ["Phí nộp", connectsText(j.connects, connects)],
                      ["Proposal", j.proposals],
                      ["Nhóm", j.group],
                      ["Trạng thái", j.applied ? "Đã nộp" : "Chưa nộp"],
                    ].map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-2">
                        <dt className="text-muted">{k}</dt>
                        <dd className="font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
