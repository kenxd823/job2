import Link from "next/link";

export type NavPath = "/" | "/portfolio" | "/contact" | "/button-component";

const NAV_ITEMS: { href: NavPath; label: string }[] = [
  { href: "/", label: "หน้าแรก" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
  { href: "/button-component", label: "Button Component" },
];

interface NavbarProps {
  activePath: NavPath;
}

export function Navbar({ activePath }: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-400/25 bg-white/88 backdrop-blur-[10px]">
      <div className="mx-auto flex max-w-[900px] flex-col items-start justify-between gap-4 px-5 py-3.5 sm:flex-row sm:items-center">
        <Link
          href="/"
          className="text-[20px] font-bold tracking-[0.2px] text-blue-700 no-underline"
        >
          Phuwaret
        </Link>
        <nav
          className="flex flex-wrap items-center justify-start gap-2 sm:justify-end"
          aria-label="เมนูหลัก"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-[14px] font-semibold no-underline transition-colors duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white"
                    : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
