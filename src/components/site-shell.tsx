import Image from "next/image";
import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#120b08] text-[#f8efdf]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(229,201,123,0.18),transparent_28%),radial-gradient(circle_at_78%_16%,rgba(111,78,55,0.22),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(213,206,163,0.12),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(229,201,123,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(229,201,123,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_84%)] opacity-70" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 sm:px-10 lg:px-12">
        <header className="sticky top-4 z-20 mt-6 flex items-center justify-between rounded-full border border-[#d5cea3]/15 bg-[#2a1b15]/70 px-5 py-3 backdrop-blur-md">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/codewrightlogo.png"
              alt="CodeWright logo"
              width={140}
              height={52}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-4">
            <nav className="hidden gap-6 text-sm text-[#f8efdf]/70 md:flex">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-[#e5c97b]">
                  {item.label}
                </Link>
              ))}
            </nav>
            <a
              href="https://datalens.codewright.space"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#e5c97b]/25 bg-[#3a281d]/70 px-4 py-2 text-sm font-medium text-[#f1dfae] transition hover:bg-[#4a3325] hover:text-[#fff7ea]"
            >
              DataLens ↗
            </a>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="mt-16 border-t border-[#d5cea3]/10 py-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <div className="text-sm font-semibold tracking-[0.35em] text-[#e5c97b] uppercase">
                The Realm of Developers
              </div>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#f8efdf]/60">
                Engineered for Performance.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm text-[#f8efdf]/66 sm:grid-cols-5">
              <Link href="/services" className="hover:text-[#e5c97b]">Services</Link>
              <Link href="/products" className="hover:text-[#e5c97b]">Products</Link>
              <Link href="/projects" className="hover:text-[#e5c97b]">Projects</Link>
              <Link href="/contact" className="hover:text-[#e5c97b]">Contact</Link>
              <a href="https://datalens.codewright.space" target="_blank" rel="noopener noreferrer" className="hover:text-[#e5c97b]">DataLens</a>
            </div>
          </div>
          <div className="mt-8 text-xs text-[#f8efdf]/42">© 2026 CodeWright</div>
        </footer>
      </div>
    </div>
  );
}
