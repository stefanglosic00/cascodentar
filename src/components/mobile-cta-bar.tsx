"use client";

import { useEffect, useState } from "react";

export function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div
        className={`safe-bottom pointer-events-auto mx-auto w-full max-w-[520px] px-5 pb-4 transition-all ${
          show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-md backdrop-blur">
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Aplică acum
          </a>
          <a
            href="tel:+40722827444"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            Sună
          </a>
        </div>
      </div>
    </div>
  );
}

