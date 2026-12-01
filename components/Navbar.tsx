
import Link from "next/link";

const navigation = [
  { label: "Discover", href: "/" },
  { label: "Movies", href: "/movies" },
  { label: "TV Shows", href: "/shows" },
];

export default function Navbar() {
  return (
    <header className="w-full border-b border-[var(--border)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-2xl font-bold tracking-[0.18em] text-[var(--foreground)]"
        >
          REEL<span className="text-[var(--accent)]">RATE</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-[var(--foreground)]/70 transition-colors hover:text-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
          >
            Log In
          </Link>

          <Link
            href="/signup"
            className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-85"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}
