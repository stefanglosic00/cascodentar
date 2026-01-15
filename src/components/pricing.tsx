import { Container } from "@/components/container";

const bullets = [
  "Acoperire extinsă pentru o gamă largă de servicii și tratamente dentare",
  "Aplicare online și contact rapid",
  "Acces la specialiști într-o clinică parteneră",
];

const details = [
  "Detaliile abonamentului (preț, condiții, listă completă) sunt disponibile pentru membri.",
  "Pentru informații complete, aplică și revenim cu pașii următori.",
];

export function Pricing() {
  return (
    <section id="pret" className="bg-slate-50/60">
      <Container>
        <div className="py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md md:p-8">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                  Aplică pentru Casco Dentar
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Primești informațiile necesare și pașii de urmat.
                </p>

                <div className="mt-6">
                  <div className="text-sm font-semibold text-slate-900">Ce primești</div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-0.5 text-teal-600">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 md:flex-row">
                  <a
                    href="#contact"
                    className="inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700"
                  >
                    Aplică acum
                  </a>
                  <a
                    href="#ce-include"
                    className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    Vezi cum funcționează
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <div className="text-sm font-semibold text-slate-900">Detalii</div>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span className="mt-0.5 text-slate-500">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

