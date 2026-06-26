import { useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";

const links = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Stories", href: "#testimonials" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:px-8 lg:px-10">
        <a
          href="#"
          className="flex items-center gap-3 rounded-full border border-white/10 bg-[#111111]/80 px-3 py-2 backdrop-blur-xl"
        >
          <div className="flex h-8 w-8 rotate-45 items-center justify-center rounded-sm bg-[var(--accent)] text-sm font-black text-black">
            A
          </div>
          <span className="text-lg font-semibold tracking-[0.2em] text-white">
            ARMORY
          </span>
        </a>

        <div className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-full border border-white/10 bg-[#111111]/80 p-2.5 text-2xl text-white backdrop-blur-xl transition hover:text-[var(--accent)] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <HiXMark /> : <HiBars3 />}
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 flex h-screen flex-col items-center justify-center gap-8 bg-[#050505]/95 text-3xl text-white backdrop-blur-xl md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="transition hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
