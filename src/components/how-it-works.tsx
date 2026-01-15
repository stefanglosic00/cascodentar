import { Container } from "@/components/container";
import Image from "next/image";

const steps = [
  {
    n: "Pas 1",
    title: "Aplici online",
    desc: "Completezi datele și alegi categoria potrivită.",
  },
  {
    n: "Pas 2",
    title: "Primești contractul pe email și îl semnezi",
    desc: "Contract transparent, ușor de citit.",
  },
  {
    n: "Pas 3",
    title: "Începi tratamentele conform acoperirii",
    desc: "Proceduri incluse + limite clare.",
  },
];

function StepCard({
  n,
  title,
  desc,
}: {
  n: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex min-h-[132px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
        {n}
      </div>
      <div className="mt-3 text-sm font-semibold text-slate-900">{title}</div>
      <div className="mt-2 grow text-sm text-slate-600">{desc}</div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="cum-functioneaza" className="bg-white">
      <Container>
        <div className="py-14 md:py-20">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            {/* Left: copy + CTA */}
            <div className="md:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Cum funcționează
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                3 pași simpli. Fără paragrafe lungi.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Previzualizează contractul
                </a>
                <div className="text-sm text-slate-500">
                  Perioadă contractuală: <span className="font-semibold text-slate-700">10 ani</span>.
                </div>
              </div>

            </div>

            {/* Right: visual + steps */}
            <div className="md:col-span-7">
              <div className="grid gap-4 md:grid-cols-12 md:items-stretch">
                {/* Visual tile */}
                <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm md:col-span-5">
                  <div className="relative aspect-[4/5] md:aspect-auto md:h-full">
                    <Image
                      src="/a-woman-at-an-appointment-with-a-professional-dent-2026-01-05-05-08-43-utc.jpg"
                      alt="Consultație în clinică (imagine demonstrativă)"
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 40vw, 100vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                    <div className="absolute bottom-4 left-4">
                      <div className="text-xs font-semibold text-white">Consultație</div>
                      <div className="mt-1 text-xs text-white/80">Un pas înainte, fără stres.</div>
                    </div>
                  </div>
                </div>

                {/* Steps */}
                <div className="grid gap-4 md:col-span-7 md:grid-cols-1">
                  {steps.map((s) => (
                    <StepCard key={s.n} n={s.n} title={s.title} desc={s.desc} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

