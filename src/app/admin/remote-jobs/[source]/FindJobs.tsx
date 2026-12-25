"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import type { Source } from "@/lib/remoteJobs";
import { findJobs } from "./actions";

export function FindJobs({ source, state, url }: { source: Source; state: "idle" | "running" | "failed"; url?: string }) {
  const router = useRouter();
  const [message, action, pending] = useActionState(findJobs.bind(null, source), "");
  const running = state === "running";

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => router.refresh(), 20_000);
    return () => clearInterval(t);
  }, [running, router]);

  return (
    <form action={action} className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      <button disabled={pending || running} className="rounded-lg bg-brand px-4 py-2 font-semibold text-onbrand disabled:opacity-60">
        {pending || running ? "Đang tìm job" : "Tìm job mới"}
      </button>
      <p role="status" className="min-w-0 empty:hidden">
        {running && "Mất vài phút, trang tự hiện danh sách mới khi xong. "}
        {state === "failed" && !message && "Lượt tìm trước chưa trả kết quả, bấm để thử lại. "}
        {message}
      </p>
      {state !== "idle" && url && (
        <a href={url} target="_blank" rel="noreferrer" className="link-quiet">
          Xem tiến trình
        </a>
      )}
    </form>
  );
}
