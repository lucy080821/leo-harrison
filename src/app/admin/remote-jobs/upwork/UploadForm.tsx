"use client";

import { useActionState } from "react";
import { uploadData } from "./actions";

export function UploadForm() {
  const [message, action, pending] = useActionState(uploadData, "");
  return (
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer text-muted">Tải tệp lên bằng tay</summary>
      <form action={action} className="mt-3 flex flex-wrap items-center gap-3 text-sm">
      <label className="font-medium" htmlFor="upwork-file">
        Tệp job mới (upwork.json)
      </label>
      <input
        id="upwork-file"
        name="file"
        type="file"
        accept=".json,application/json"
        required
        className="min-w-0 max-w-full file:mr-3 file:rounded-lg file:border file:border-line file:bg-surface file:px-3 file:py-2 file:font-medium"
      />
      <button disabled={pending} className="rounded-lg bg-brand px-4 py-2 font-semibold text-onbrand disabled:opacity-60">
        {pending ? "Đang tải lên" : "Tải lên"}
      </button>
      <p role="status" className="basis-full empty:hidden">
        {message}
      </p>
      </form>
    </details>
  );
}
