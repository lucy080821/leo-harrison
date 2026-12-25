import type { Metadata } from "next";
import Link from "next/link";
import "../globals.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import { ThemeScript } from "@/components/ThemeScript";
import { ThemeToggle } from "@/components/ThemeToggle";
import { sources, type Source } from "@/lib/remoteJobs";
import { NavLink } from "./NavLink";

export const metadata: Metadata = {
  title: { default: "Quản trị", template: "%s | Quản trị" },
  robots: { index: false, follow: false },
};

/** Logo từ simpleicons.org. Màu chế độ tối sáng hơn để nhìn rõ trên nền xanh đậm. */
const logos: Record<Source, { color: string; d: string }> = {
  upwork: { color: "text-[#14a800] dark:text-[#6fda44]", d: "M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" },
  indeed: { color: "text-[#003a9b] dark:text-[#6ea8ff]", d: "M11.566 21.5633v-8.762c.2553.0231.5009.0346.758.0346 1.2225 0 2.3739-.3206 3.3506-.8928v9.6182c0 .8219-.1957 1.4287-.5757 1.8338-.378.4033-.8808.6049-1.491.6049-.6007 0-1.0766-.2016-1.468-.6183-.3781-.4032-.5739-1.01-.5739-1.8184zM11.589.5659c2.5447-.8929 5.4424-.8449 7.6186.987.405.3687.8673.8334 1.0515 1.3806.2207.6913-.7695-.073-.9057-.167-.71-.4532-1.4182-.8334-2.2127-1.0946C12.8614.3873 8.8122 2.709 6.2945 6.315c-1.0516 1.5939-1.7367 3.2721-2.299 5.1174-.0614.2017-.1094.4647-.2207.6413-.1113.2036-.048-.5453-.048-.5702.0845-.7623.2438-1.4997.4414-2.237C5.3292 5.3375 7.897 2.0655 11.5891.5658zm4.9281 7.0587c0 1.6686-1.353 3.0224-3.0205 3.0224-1.6677 0-3.0186-1.3538-3.0186-3.0224 0-1.6687 1.351-3.0224 3.0186-3.0224 1.6676 0 3.0205 1.3518 3.0205 3.0224Z" },
};

/** Thêm mục quản trị mới: thêm một nhóm ở đây và tạo trang tương ứng trong src/app/admin. */
const nav = [{ label: "Remote jobs", items: (Object.keys(sources) as Source[]).map((id) => ({ label: sources[id].name, href: `/admin/remote-jobs/${id}`, logo: logos[id] })) }];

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
                      <NavLink href={i.href}>
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`h-4 w-4 shrink-0 ${i.logo.color}`}>
                          <path d={i.logo.d} />
                        </svg>
                        {i.label}
                      </NavLink>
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
