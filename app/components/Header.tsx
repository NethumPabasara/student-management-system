import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/students", label: "Students" },
  { href: "/departments", label: "Departments" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-semibold text-blue-600">
          StudentHub
        </Link>

        <nav className="flex items-center gap-2 rounded-full bg-gray-100 p-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-white hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
