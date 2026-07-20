const links = [
  { href: "#journey", label: "1:1 저니" },
  { href: "#lessons", label: "수업" },
  { href: "#trainers", label: "강사" },
  { href: "#membership", label: "멤버십" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-serif text-lg tracking-tight text-cream">
          코어무브 <span className="text-brass">필라테스</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-fog md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-cream">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#reserve"
          className="rounded-full border border-brass/50 px-4 py-2 text-sm text-brass transition-colors hover:bg-brass hover:text-void"
        >
          상담 예약
        </a>
      </nav>
    </header>
  );
}
