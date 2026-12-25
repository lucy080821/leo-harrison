import type { Metadata } from "next";
import Link from "next/link";
import "../globals.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import { ThemeScript } from "@/components/ThemeScript";
import { ThemeToggle } from "@/components/ThemeToggle";
import { sources } from "@/lib/remoteJobs";

export const metadata: Metadata = {
  title: { default: "Quản trị", template: "%s | Quản trị" },
  robots: { index: false, follow: false },
};

/** Thêm mục quản trị mới: thêm một nhóm ở đây và tạo trang tương ứng trong src/app/admin. */
const nav = [{ label: "Remote jobs", items: Object.entries(sources).map(([id, { name }]) => ({ label: name, href: `/admin/remote-jobs/${id}` })) }];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className="antialiased">
      <head>
        <ThemeScript />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-bg font-sans text-fg md:flex">
        <aside className="border-b border-line bg-surface p-4 md:sticky md:top-0 md:h-screen md:w-56 md:shrink-0 md:border-b-0 md:border-r">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">Quản trị</span>
            <ThemeToggle label="Đổi giao diện sáng/tối" />
          </div>
          <nav aria-label="Quản trị" className="mt-4 space-y-4">
            {nav.map((g) => (
              <div key={g.label}>
                <p className="px-3 font-semibold">{g.label}</p>
                <ul className="ml-4 mt-1 border-l border-line pl-2">
                  {g.items.map((i) => (
                    <li key={i.href}>
                      <Link href={i.href} className="block rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-surface2">
                        {i.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <Link href="/" prefetch={false} className="link-quiet mt-4 inline-block px-3 text-sm text-muted">
            Về trang chính
          </Link>
        </aside>
        <main className="min-w-0 flex-1 px-4 py-8 md:px-8">{children}</main>
      </body>
    </html>
  );
}
