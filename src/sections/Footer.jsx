import { Globe, Send, X } from "lucide-react";

const footerColumns = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms"],
  },
  {
    title: "Resources",
    links: ["Docs", "Support", "Status"],
  },
];

const socialLinks = [
  { label: "Website", href: "https://www.armory.ai", icon: Globe },
  { label: "Twitter", href: "https://twitter.com", icon: X },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Send },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101010] px-4 pb-8 pt-16 text-white sm:px-6 md:px-8 lg:px-10 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl rounded-3xl border border-yellow-500/20 bg-[#141414] p-16 text-center">
          <h3 className="mb-4 text-4xl font-bold text-white">
            Ready to build with AI?
          </h3>
          <p className="mb-8 text-gray-400">
            Start shipping intelligent workflows in days with a team that moves
            fast.
          </p>
          <a
            href="#pricing"
            className="rounded-xl bg-yellow-500 px-10 py-4 font-bold text-black transition-all hover:bg-yellow-400"
          >
            Get Started
          </a>
        </div>

        <div className="mx-auto mb-16 grid max-w-6xl grid-cols-2 gap-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 text-sm font-semibold text-black">
                <span className="text-lg">◼</span>
              </div>
              <span className="text-lg font-semibold tracking-[0.2em] text-white">
                ARMORY
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              AI tools for modern teams that want to move faster with clarity
              and control.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-yellow-500">
                {column.title}
              </h4>
              <ul className="flex flex-col gap-2 text-sm text-gray-400">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <div className="flex gap-6 text-sm text-gray-400">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Icon size={16} />
                <span>{label}</span>
              </a>
            ))}
          </div>

          <p className="text-sm text-gray-600">
            © 2026 Armory. All rights reserved.
          </p>
        </div>
      </div>

      <h1 className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none text-center text-[18vw] font-semibold leading-none text-white opacity-[0.04] sm:text-[14vw] lg:text-[10vw]">
        ARMORY
      </h1>
    </footer>
  );
}
