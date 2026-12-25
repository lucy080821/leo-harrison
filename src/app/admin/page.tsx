import { redirect } from "next/navigation";

// Mới có một mục nên vào thẳng mục đó.
export default function AdminPage() {
  redirect("/admin/remote-jobs/upwork");
}
