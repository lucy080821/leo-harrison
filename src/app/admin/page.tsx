import { redirect } from "next/navigation";

// Chưa có trang tổng quan nên vào thẳng mục đầu.
export default function AdminPage() {
  redirect("/admin/remote-jobs/upwork");
}
