"use client";

import { useState } from "react";
import { Container } from "@/components/container";

const faqs = [
  {
    q: "Este asigurare sau abonament?",
    a: "Casco dentar este prezentat ca o formă inovativă de asigurare dentară, concepută pentru a oferi protecție extinsă pentru servicii și tratamente dentare.",
  },
  {
    q: "Cum aplic?",
    a: "Aplici online. După aplicare, primești detaliile și pașii de urmat.",
  },
  {
    q: "Când pot începe?",
    a: "După finalizarea pașilor de aplicare, poți începe conform acoperirii comunicate.",
  },
  {
    q: "Este potrivit pentru copii?",
    a: "Poate fi folosit și pentru familie, în funcție de condițiile comunicate la aplicare.",
  },
  {
    q: "Ce include?",
    a: "Include o gamă largă de servicii și tratamente dentare. Lista completă și condițiile sunt comunicate la aplicare.",
  },
  {
    q: "Unde se folosește?",
    a: "În clinica parteneră, Corina Dent (Constanța).",
  },
  {
    q: "Cum primesc contractul?",
    a: "Contractul este comunicat în procesul de aplicare.",
  },
  {
    q: "Există limite?",
    a: "Conținutul și condițiile sunt comunicate la aplicare.",
  },
];

function Item({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="text-sm font-semibold text-slate-900">{q}</span>
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>
          ⌄
        </span>
      </button>
      {open && <div className="px-5 pb-5 text-sm text-slate-600">{a}</div>}
    </div>
  );
}

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="intrebari" className="bg-slate-50/60">
      <Container>
        <div className="py-14 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Întrebări frecvente
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {faqs.map((f, idx) => (
              <Item
                key={f.q}
                q={f.q}
                a={f.a}
                open={openIdx === idx}
                onToggle={() => setOpenIdx((v) => (v === idx ? null : idx))}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

