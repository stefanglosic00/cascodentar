import { Container } from "@/components/container";
import Image from "next/image";

const benefits = [
  {
    title: "Acoperire extinsă",
    desc: "Pentru o gamă largă de servicii și tratamente.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M12 2l7 4v6c0 5-3.5 9.3-7 10-3.5-.7-7-5-7-10V6l7-4z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 12l2 2 4-5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Costuri predictibile",
    desc: "Plată lunară, buget clar.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4 19V5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M4 19h16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M7 15l4-4 3 3 5-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Prevenție constantă",
    desc: "Control și igienizare, la intervale definite.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M12 3c4 0 7 3 7 7 0 6-3 11-7 11S5 16 5 10c0-4 3-7 7-7z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9.5 9.5h5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Acces la specialiști",
    desc: "Tratamente realizate într-o clinică parteneră.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M4 21a8 8 0 0 1 16 0"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const filmstrip = [
  {
    src: "/close-up-shot-of-glad-satisfied-woman-being-happy-2026-01-08-05-22-29-utc.jpg",
    alt: "Zâmbet (imagine demonstrativă)",
    label: "Zâmbet",
  },
  {
    src: "/a-woman-at-an-appointment-with-a-professional-dent-2026-01-05-05-08-43-utc.jpg",
    alt: "Consultație în clinică (imagine demonstrativă)",
    label: "Consultație",
  },
  {
    src: "/female-dentist-with-assistant-working-in-dental-cl-2026-01-07-07-00-33-utc.jpg",
    alt: "Echipă medicală (imagine demonstrativă)",
    label: "Echipă",
  },
];

export function BenefitsBento() {
  return (
    <section className="bg-slate-50/70">
      <Container>
        <div className="py-14 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              De ce Casco Dentar
            </h2>
          </div>

          <div className="mt-8 grid items-stretch gap-4 md:grid-cols-2">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  {b.icon}
                </div>
                <div className="mt-4 text-base font-semibold text-slate-900">
                  {b.title}
                </div>
                <div className="mt-1 grow text-sm text-slate-600">{b.desc}</div>
              </div>
            ))}
          </div>

          {/* Filmstrip for visual rhythm */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {filmstrip.map((img) => (
              <div
                key={img.src}
                className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">
                  {img.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

