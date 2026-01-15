"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/container";

type Category = {
  key: string;
  title: string;
  summary: string;
  bullets: string[];
};

const categories: Category[] = [
  {
    key: "preventie",
    title: "Prevenție",
    summary:
      "Îngrijire preventivă și monitorizare, pentru menținerea sănătății dentare.",
    bullets: [
      "Consultații și evaluare",
      "Recomandări de igienă și prevenție",
      "Planificare a pașilor de tratament",
    ],
  },
  {
    key: "tratamente",
    title: "Tratamente",
    summary: "Intervenții curente, în funcție de recomandarea medicului.",
    bullets: [
      "Tratamente conservatoare",
      "Tratamente endodontice",
      "Proceduri de restaurare",
    ],
  },
  {
    key: "protetica",
    title: "Protetică",
    summary: "Soluții de refacere funcțională și estetică.",
    bullets: ["Coroane", "Lucrări provizorii", "Protezare"],
  },
  {
    key: "implantologie",
    title: "Implantologie",
    summary: "Opțiuni de înlocuire dentară în funcție de caz.",
    bullets: ["Implanturi", "Etape de integrare", "Protetică pe implant"],
  },
  {
    key: "interventii",
    title: "Intervenții",
    summary: "Proceduri chirurgicale orale, atunci când sunt necesare.",
    bullets: ["Extracții", "Intervenții chirurgicale", "Îngrijire post-procedură"],
  },
];

export function CoverageTabs() {
  const [active, setActive] = useState(categories[0]!.key);
  const current = useMemo(
    () => categories.find((c) => c.key === active) ?? categories[0]!,
    [active]
  );

  return (
    <section id="ce-include" className="bg-slate-50/60">
      <Container>
        <div className="py-14 md:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Ce include
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Casco dentar oferă protecție extinsă pentru servicii și tratamente
                dentare. Detaliile complete sunt comunicate la aplicare.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Aplică acum
            </a>
          </div>

          <div className="mt-6 flex gap-2 overflow-auto pb-1 [scrollbar-width:none]">
            {categories.map((c) => {
              const isActive = c.key === active;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setActive(c.key)}
                  className={
                    "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors " +
                    (isActive
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50")
                  }
                >
                  {c.title}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="text-sm font-semibold text-slate-900">{current.title}</div>
            <div className="mt-2 text-sm text-slate-600">{current.summary}</div>

            <ul className="mt-5 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
              {current.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-teal-600">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
              Această secțiune descrie domeniile generale. Condițiile și conținutul
              exact sunt comunicate în procesul de aplicare.
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

