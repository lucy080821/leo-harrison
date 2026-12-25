"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const active = usePathname() === href;
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm ${active ? "bg-brandsoft font-semibold" : "font-medium hover:bg-surface2"}`}>
      {children}
    </Link>
  );
}
