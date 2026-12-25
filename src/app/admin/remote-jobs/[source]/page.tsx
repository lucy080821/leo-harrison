import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import { fits, getJobs, getRefresh, getStatuses, isSource, jobKey, refreshState, sources, statuses, type Application, type Job, type JobsData, type Source, type Status } from "@/lib/remoteJobs";
import { setStatus } from "./actions";
import { FindJobs } from "./FindJobs";
import { UploadForm } from "./UploadForm";

type Props = { params: Promise<{ source: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { source } = await params;
  return { title: isSource(source) ? sources[source].name : undefined };
}

function connectsText(cost: number | null, have: number) {
  if (cost === null) return "Chưa rõ số Connects";
  if (cost === 0) return "Miễn phí (lời mời)";
  return `${cost} Connects, ${cost <= have ? "đủ" : `thiếu ${cost - have}`}`;
}

const verdictColor = { "Nên nộp": "text-ok", "Cân nhắc": "text-brand", "Không nên": "text-bad" };

const day = (iso: string) => new Date(iso).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" });

function ApplicationList({ list }: { list: Application[] }) {
  return (
    <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface">
      {list.map((a) => (
        <li key={a.url} className="grid gap-x-6 gap-y-1 px-5 py-3 lg:grid-cols-[1fr_16rem]">
          <a href={a.url} target="_blank" rel="noreferrer" className="link-quiet min-w-0 break-words font-semibold">
            {a.title}
          </a>
          <p className="text-sm">
            {day(a.sentAt)}, {a.bid}
            <span className="block text-muted">{a.status}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

function JobRow({ source, job: j, connects, status, application }: { source: Source; job: Job; connects?: number; status: Status; application?: Application }) {
  const { name, newLabel } = sources[source];
  const facts =
    source === "upwork"
      ? [["Ngân sách", j.budget], ["Phí nộp", connectsText(j.connects ?? null, connects ?? 0)], ["Proposal", j.proposals]]
      : [["Lương", j.budget], ["Ngày đăng", j.posted]];
  return (
    <li className="grid gap-x-6 gap-y-3 p-5 lg:grid-cols-[1fr_16rem]">
      <div className="min-w-0">
        <h3 className="font-semibold">
          <a href={j.url} target="_blank" rel="noreferrer" className="link-quiet">
            {j.title}
          </a>
          {j.isNew && <span className="ml-2 whitespace-nowrap rounded bg-brandsoft px-2 py-0.5 text-xs font-semibold">{newLabel}</span>}
        </h3>
        <p className="mt-1 text-sm text-muted">{j.client}</p>
        <p className="mt-3 text-sm">
          <strong>Vì sao hợp:</strong> {j.why}
        </p>
        <p className="mt-1 text-sm">
          <strong>Lưu ý:</strong> {j.note}
        </p>
        {j.advice && (
          <p className="mt-3 rounded-lg bg-surface2 px-3 py-2 text-sm">
            <strong>
              Claude đánh giá: <span className={verdictColor[j.advice.verdict]}>{j.advice.verdict}.</span>
            </strong>{" "}
            {j.advice.reason}
          </p>
        )}
        <a href={j.url} target="_blank" rel="noreferrer" className="mt-3 inline-block font-semibold text-brand underline underline-offset-4">
          Đọc job trên {name}
        </a>
      </div>
      <div>
        <dl className="space-y-1 text-sm">
          {[...facts, ["Nhóm", j.group]].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-2">
              <dt className="text-muted">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        {application ? (
          <p className="mt-3 rounded-lg bg-brandsoft px-3 py-2 text-sm">
            <strong>Đã nộp {day(application.sentAt)}</strong>, {application.bid}
            <span className="block">{application.status}</span>
          </p>
        ) : (
          <form action={setStatus.bind(null, source, jobKey(source, j))} role="group" aria-label={`Trạng thái: ${j.title}`} className="mt-3 flex flex-wrap gap-1.5">
            {statuses.map((s) => (
              <button
                key={s}
                name="status"
                value={s}
                aria-pressed={s === status}
                className={`rounded-md border px-2.5 py-1.5 text-sm font-medium ${s === status ? "border-brand bg-brand text-onbrand" : "border-line hover:bg-surface2"}`}
              >
                {s}
              </button>
            ))}
          </form>
        )}
      </div>
    </li>
  );
}

function Profile({ profile: p }: { profile: JobsData["profile"] }) {
  return (
    <section
      aria-labelledby="profile"
      tabIndex={0}
      className="min-w-0 self-start rounded-xl border border-line bg-surface p-5 2xl:sticky 2xl:top-8 2xl:max-h-[calc(100vh-4rem)] 2xl:overflow-y-auto"
    >
      <h2 id="profile" className="scroll-mt-4 text-xl font-bold">
        <a href={p.url} target="_blank" rel="noreferrer" className="link-quiet">
          {p.name}
        </a>
      </h2>
      <p className="mt-1">{p.title}</p>
      <p className="mt-1 text-sm text-muted">
        {p.rate}, {p.location}, {p.languages}, {p.reviews}
      </p>
      <ul aria-label="Kỹ năng" className="mt-4 flex flex-wrap gap-2 text-sm">
        {p.skills.map((s) => (
          <li key={s} className="rounded-md bg-surface2 px-2.5 py-1">
            {s}
          </li>
        ))}
      </ul>
      {p.overview && (
        <>
          <h3 className="mt-6 font-bold">Giới thiệu</h3>
          <p className="mt-2 whitespace-pre-line break-words text-sm">{p.overview}</p>
        </>
      )}
      {p.sections?.map((x) => (
        <div key={x.title}>
          <h3 className="mt-6 font-bold">{x.title}</h3>
          <ul className="mt-2 space-y-3 text-sm">
            {x.items.map((i, n) => (
              <li key={n}>
                <p className="font-semibold">{i.name}</p>
                {i.sub && <p className="text-muted">{i.sub}</p>}
                {i.text && <p className="mt-1 whitespace-pre-line break-words">{i.text}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default async function JobsPage({ params }: Props) {
  // Kiểm tra lại ngay tại chỗ đọc dữ liệu, không chỉ dựa vào proxy.
  if (!isAdmin((await headers()).get("authorization"))) notFound();
  const { source } = await params;
  if (!isSource(source)) notFound();
  const { name } = sources[source];
  const [loaded, saved, refresh] = await Promise.all([
    // Tệp do lượt tìm job ghi từ ngoài vào: hỏng thì vẫn mở được trang để tìm hoặc tải lại.
    getJobs(source).catch((e) => {
      console.error(`${source}.json hỏng`, e);
      return "broken" as const;
    }),
    getStatuses(source),
    getRefresh(source),
  ]);
  const data = loaded === "broken" ? null : loaded;
  const controls = (
    <>
      <FindJobs source={source} state={refreshState(refresh, data?.updatedAt)} url={refresh?.url} />
      <UploadForm source={source} />
    </>
  );

  if (!data)
    return (
      <>
        <h1 className="h-display text-3xl">{name}</h1>
        <p className="mt-3 text-muted">{loaded === "broken" ? "Tệp dữ liệu bị hỏng." : "Chưa có dữ liệu."} Bấm Tìm job mới để lấy lại.</p>
        {controls}
      </>
    );

  const { profile: p, connects, jobs, applications = [] } = data;
  const sent = new Map(applications.map((a) => [jobKey(source, a), a]));
  // Đơn có thật trên nền tảng thắng trạng thái bấm tay.
  const statusOf = (j: Job): Status => (sent.has(jobKey(source, j)) ? "Đã nộp" : (saved[jobKey(source, j)] ?? (j.applied ? "Đã nộp" : "Chưa nộp")));
  const listed = new Set(jobs.map((j) => jobKey(source, j)));
  const others = applications.filter((a) => !listed.has(jobKey(source, a)));
  const open = others.filter((a) => !a.closed);
  const closed = others.filter((a) => a.closed);
  const appliedJobs = jobs.filter((j) => statusOf(j) === "Đã nộp");
  const rows = (list: Job[]) => (
    <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface">
      {list.map((j) => (
        <JobRow source={source} key={j.url} job={j} connects={connects} status={statusOf(j)} application={sent.get(jobKey(source, j))} />
      ))}
    </ul>
  );
  // Job bỏ qua dồn xuống nhóm cuối để danh sách trên chỉ còn việc cần xem.
  const groups = [
    ...fits.map((fit) => ({ name: `Độ hợp: ${fit.toLowerCase()}`, list: jobs.filter((j) => j.fit === fit && statusOf(j) === "Chưa nộp") })),
    { name: "Đã bỏ qua", list: jobs.filter((j) => statusOf(j) === "Bỏ qua") },
  ];
  return (
    <div className="max-w-5xl 2xl:max-w-none">
      <h1 className="h-display text-3xl">{name}</h1>
      <p className="mt-2 text-sm text-muted">
        Cập nhật lúc {new Date(data.updatedAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" })}.{" "}
        {source === "upwork" ? "Số proposal và trạng thái trên Upwork thay đổi từng giờ." : "Job trên Indeed có thể đóng trước khi trang này cập nhật."}
      </p>
      {controls}

      <div className="mt-6 grid gap-8 2xl:grid-cols-[minmax(0,64rem)_minmax(22rem,1fr)]">
        <div className="min-w-0">
          <div className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5 ${connects === undefined ? "2xl:hidden" : ""}`}>
            <a href="#profile" className="link-quiet font-semibold 2xl:hidden">
              Xem hồ sơ {name}
            </a>
            {connects !== undefined && (
              <>
                <p className="hidden font-semibold 2xl:block">Số dư hiện có</p>
                <p className="rounded-lg bg-brandsoft px-4 py-2">
                  <span className="text-2xl font-bold">{connects}</span> Connects
                </p>
              </>
            )}
          </div>
          <section className="mt-8">
            <h2 className="text-xl font-bold">
              Đã nộp <span className="font-normal text-muted">({appliedJobs.length + others.length})</span>
            </h2>
            {source === "indeed" && (
              <p className="mt-2 text-sm text-muted">Indeed không cho Claude đọc đơn đã nộp. Nộp xong, bấm Đã nộp ở job đó để đưa vào đây.</p>
            )}
            {appliedJobs.length > 0 && rows(appliedJobs)}
            {open.length > 0 && <ApplicationList list={open} />}
            {closed.length > 0 && (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-semibold">Job đã đóng ({closed.length})</summary>
                <ApplicationList list={closed} />
              </details>
            )}
          </section>
          {groups.map(({ name: group, list }) => {
            if (!list.length) return null;
            return (
              <section key={group} className="mt-8">
                <h2 className="text-xl font-bold">
                  {group} <span className="font-normal text-muted">({list.length})</span>
                </h2>
                {rows(list)}
              </section>
            );
          })}
        </div>
        <Profile profile={p} />
      </div>
    </div>
  );
}
