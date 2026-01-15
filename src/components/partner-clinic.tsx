import { Container } from "@/components/container";
import Image from "next/image";

export function PartnerClinic() {
  return (
    <section>
      <Container>
        <div className="py-14 md:py-20">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-slate-900">
                Clinică parteneră
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Corina Dent (Constanța)
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                O clinică stomatologică din Constanța, orientată pe profesionalism, aparatură modernă și colaborare corectă cu pacienții.
              </p>

              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="flex gap-2">
                  <span className="text-teal-600">✓</span> Aparatură modernă
                </div>
                <div className="flex gap-2">
                  <span className="text-teal-600">✓</span> Echipă medicală cu experiență
                </div>
                <div className="flex gap-2">
                  <span className="text-teal-600">✓</span> Servicii variate (implantologie, endodonție, protetică etc.)
                </div>
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Contact rapid
              </a>
            </div>

            <div className="md:col-span-7">
              <div className="grid gap-4 md:grid-cols-3">
                {/* Big motion tile */}
                <div className="md:col-span-2">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-sm">
                    <video
                      className="absolute inset-0 h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster="/a-woman-at-an-appointment-with-a-professional-dent-2026-01-05-05-08-43-utc.jpg"
                    >
                      <source
                        src="/Woman-At-Dental-Chair-In-Dental-Clinic-Dental-Extr-4K-2025-12-17-06-16-53-Utc.mp4"
                        type="video/mp4"
                      />
                    </video>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/10" />
                    <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">
                      În cabinet
                    </div>
                  </div>
                </div>

                {/* Two supporting story tiles */}
                <div className="grid gap-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
                    <Image
                      src="/a-woman-at-an-appointment-with-a-professional-dent-2026-01-05-05-08-43-utc.jpg"
                      alt="Consultație în clinică (imagine demonstrativă)"
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                    <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">
                      Consultație
                    </div>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
                    <Image
                      src="/close-up-shot-of-glad-satisfied-woman-being-happy-2026-01-08-05-22-29-utc.jpg"
                      alt="Zâmbet (imagine demonstrativă)"
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                    <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">
                      Zâmbet sănătos
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

