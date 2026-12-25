"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { isAdmin } from "@/lib/adminAuth";
import { getRefresh, getUpwork, parseUpwork, refreshState, saveRefresh, saveStatus, saveUpwork, statuses, type Status } from "@/lib/upwork";

// Server Action gọi được từ mọi đường dẫn, nên phải tự kiểm tra quyền chứ không dựa vào proxy.
async function requireAdmin() {
  if (!isAdmin((await headers()).get("authorization"))) throw new Error("Không có quyền");
}

export async function uploadData(_prev: string, form: FormData) {
  await requireAdmin();
  const f = form.get("file");
  if (!(f instanceof File) || !f.size) return "Bạn chưa chọn tệp.";
  let data;
  try {
    data = parseUpwork(await f.text());
  } catch (e) {
    return `Tệp không dùng được, dữ liệu cũ vẫn giữ nguyên. ${e instanceof SyntaxError ? "Tệp không phải JSON." : (e as Error).message}`;
  }
  await saveUpwork(data);
  revalidatePath("/admin/remote-jobs/upwork");
  return `Đã cập nhật ${data.jobs.length} job.`;
}

export async function setStatus(id: string, form: FormData) {
  await requireAdmin();
  const status = form.get("status") as Status;
  if (!/^~\d+$/.test(id) || !statuses.includes(status)) throw new Error("Trạng thái không hợp lệ");
  await saveStatus(id, status);
  revalidatePath("/admin/remote-jobs/upwork");
}

/** Gọi lịch tìm job trên Claude. Lịch đó tự ghi upwork.json mới vào ADMIN_DATA_DIR khi xong. */
export async function findJobs(): Promise<string> {
  await requireAdmin();
  const { UPWORK_FIRE_URL, UPWORK_FIRE_TOKEN } = process.env;
  if (!UPWORK_FIRE_URL || !UPWORK_FIRE_TOKEN) return "Nút chưa được nối: thiếu UPWORK_FIRE_URL hoặc UPWORK_FIRE_TOKEN trên máy chủ.";
  const data = await getUpwork().catch(() => null);
  // Mỗi lượt tốn hạn mức Claude, nên đang chạy thì không gọi thêm.
  if (refreshState(await getRefresh(), data?.updatedAt) === "running") return "Đang tìm rồi, chờ lượt này xong đã.";
  const startedAt = new Date().toISOString();
  try {
    const res = await fetch(UPWORK_FIRE_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${UPWORK_FIRE_TOKEN}`, "anthropic-version": "2023-06-01" },
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) {
      console.error("Gọi lịch tìm job lỗi", res.status, await res.text());
      if (res.status === 401) return "Claude từ chối mã UPWORK_FIRE_TOKEN. Tạo mã mới rồi cập nhật trên máy chủ.";
      if (res.status === 429) return "Đã bấm quá nhiều trong một giờ, thử lại sau.";
      return `Chưa gọi được Claude (lỗi ${res.status}), thử lại sau.`;
    }
    const { claude_code_session_url: url } = await res.json();
    await saveRefresh({ startedAt, url: String(url).startsWith("https://claude.ai/") ? url : "https://claude.ai/code/routines" });
  } catch (e) {
    console.error("Gọi lịch tìm job lỗi", e);
    return "Chưa gọi được Claude, thử lại sau.";
  }
  revalidatePath("/admin/remote-jobs/upwork");
  return "";
}
