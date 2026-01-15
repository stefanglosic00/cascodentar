import { Container } from "@/components/container";
import Image from "next/image";

function Card({
  eyebrow,
  title,
  desc,
  bullets,
  cta,
  variant,
  image,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  bullets: string[];
  cta: { label: string; href: string; style: "primary" | "secondary" };
  variant: "companies" | "family";
  image: { src: string; alt: string; label: string };
}) {
  const isPrimary = cta.style === "primary";

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[16/9]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/0" />
        <div className="absolute bottom-4 left-4">
          <div className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {image.label}
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
          {eyebrow}
        </div>
        <div className="mt-2 text-lg font-semibold tracking-tight text-slate-900">
          {title}
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>

        <ul className="mt-5 space-y-2 text-sm text-slate-600">
          {bullets.map((b) => (
            <li key={`${variant}-${b}`} className="flex gap-2">
              <span className="text-teal-600">✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={cta.href}
            className={
              isPrimary
                ? "inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700"
                : "inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            }
          >
            {cta.label}
          </a>
          <div className="text-xs text-slate-500">
            {variant === "companies"
              ? "Pentru angajatori: beneficiu clar, buget lunar predictibil."
              : "Pentru familie: prevenție constantă și costuri mai ușor de planificat."}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AudienceCards() {
  return (
    <section id="pentru-companii" className="bg-slate-50/60">
      <Container>
        <div className="py-14 md:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Pentru cine este
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Alege ruta potrivită. CTA-ul rămâne simplu.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card
              variant="companies"
              eyebrow="Companii"
              title="Beneficiu pentru echipă. Simplu de bugetat."
              desc="Un beneficiu clar pentru angajați. Cost lunar predictibil per abonat."
              bullets={["Buget ușor de planificat", "Beneficiu de retenție", "Acces la tratamente conform acoperirii"]}
              cta={{ label: "Aplică pentru companie", href: "#contact", style: "primary" }}
              image={{
                src: "/female-dentist-with-assistant-working-in-dental-cl-2026-01-07-07-00-33-utc.jpg",
                alt: "Echipă medicală în clinică (imagine demonstrativă)",
                label: "Echipă & încredere",
              }}
            />

            <Card
              variant="family"
              eyebrow="Persoane fizice"
              title="Cost predictibil. Prevenție constantă."
              desc="Îți planifici costurile și ai prevenție constantă. Tratamente incluse, cu limite transparente."
              bullets={["Costuri predictibile", "Prevenție (consultație + igienizare)", "Acoperire extinsă pentru tratamente"]}
              cta={{ label: "Aplică acum", href: "#contact", style: "secondary" }}
              image={{
                src: "/close-up-shot-of-glad-satisfied-woman-being-happy-2026-01-08-05-22-29-utc.jpg",
                alt: "Zâmbet sănătos (imagine demonstrativă)",
                label: "Zâmbet sănătos",
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

