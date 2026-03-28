import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/freelancer", label: "Freelancer" },
  { href: "/studio", label: "Studio" },
  { href: "/rent", label: "Rent" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-sky-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-bold tracking-wide text-sky-700">
          Freelens
        </Link>
        <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-sky-100 hover:text-sky-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
