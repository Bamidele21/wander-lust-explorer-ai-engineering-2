"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Explore" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--wl-border)] bg-[color:var(--wl-surface)]/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link href="/" className="text-sm font-extrabold tracking-tight text-[color:var(--wl-text)] sm:text-base">
          Wonderlust Explorer
        </Link>

        <ul className="grid w-full grid-cols-4 gap-1 sm:flex sm:w-auto sm:items-center">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[color:var(--wl-accent)] text-[color:var(--wl-accent-ink)]"
                      : "text-[color:var(--wl-text-muted)] hover:bg-[color:var(--wl-muted)] hover:text-[color:var(--wl-text)]"
                  } text-center`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}