"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { isAdmin } from "@/lib/adminAuth";
import { parseUpwork, saveStatus, saveUpwork, statuses, type Status } from "@/lib/upwork";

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
