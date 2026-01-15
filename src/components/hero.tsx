import { Container } from "@/components/container";

function SegmentedCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <a
      href="#contact"
      className="group snap-start rounded-2xl border border-white/20 bg-white/90 p-3 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-4"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-[#0B1220]">{title}</div>
          <div className="mt-1 text-sm text-[#425066]">{desc}</div>
        </div>
        <div className="mt-0.5 text-[#66768E] transition-transform group-hover:translate-x-0.5">
          →
        </div>
      </div>
      <div className="mt-3 inline-flex text-sm font-semibold text-[#0EA5A4]">
        Aplică acum
      </div>
    </a>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[78svh] overflow-hidden bg-slate-950 sm:min-h-[92svh] md:min-h-[100svh]">
      {/* Full viewport video background */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover object-[center_35%] sm:object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/close-up-shot-of-glad-satisfied-woman-being-happy-2026-01-08-05-22-29-utc.jpg"
        disablePictureInPicture
      >
        <source
          src="/Smile-Of-A-Charming-Girl-With-Perfect-White-Teeth-4K-2025-12-17-05-05-19-Utc.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlays for legibility */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-black/55" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(900px_500px_at_20%_20%,rgba(14,165,164,0.22),transparent_60%)]" />

      <Container>
        <div className="relative z-20 grid min-h-[78svh] items-end gap-6 pb-10 pt-20 sm:min-h-[92svh] sm:items-center sm:pb-14 sm:pt-24 md:min-h-[100svh] md:gap-10 md:pb-20 md:pt-28 md:grid-cols-12">
          <div className="md:col-span-6">
            <h1 className="text-balance text-[30px] font-semibold leading-[1.12] tracking-tight text-white sm:text-[34px] md:text-[56px]">
              Abonament stomatologic tip „CASCO". Cost predictibil.
            </h1>
            {/* Single CTA box */}
            <div className="mt-5 sm:mt-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/90 p-4 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-5"
              >
                <div className="flex-1">
                  <div className="text-base font-semibold text-[#0B1220] sm:text-lg">
                    Aplică acum
                  </div>
                  <div className="mt-1 text-sm text-[#425066]">
                    Primești informațiile necesare și pașii de urmat.
                  </div>
                </div>
                <div className="text-[#66768E] transition-transform group-hover:translate-x-0.5">
                  →
                </div>
              </a>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}

