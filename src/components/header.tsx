"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/container";

const nav = [
  { href: "#cum-functioneaza", label: "Cum funcționează" },
  { href: "#ce-include", label: "Ce include" },
  { href: "#pret", label: "Preț" },
  { href: "#pentru-companii", label: "Pentru companii" },
  { href: "#intrebari", label: "Întrebări" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky z-50 border-b border-white/10 bg-[#0B1220]/70 text-white backdrop-blur transition-all ${
        compact ? "py-2" : "py-3"
      }`}
      style={{ top: "calc(40px + env(safe-area-inset-top))" }}
    >
      <Container>
        <div className="flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/logo2.png"
              alt="Casco Dentar"
              width={160}
              height={36}
              priority
              className="h-8 w-auto"
            />
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden h-11 items-center justify-center rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 md:inline-flex"
            >
              Aplică acum
            </a>

            <button
              type="button"
              aria-label={open ? "Închide meniul" : "Deschide meniul"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 md:hidden"
            >
              <span className="text-lg leading-none">☰</span>
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <div className="md:hidden">
          <Container className="pb-4">
            <div className="mt-3 rounded-2xl border border-white/10 bg-[#0B1220]/85 shadow-md backdrop-blur">
              <div className="flex flex-col p-3">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-medium text-white hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
                >
                  Aplică acum
                </a>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

