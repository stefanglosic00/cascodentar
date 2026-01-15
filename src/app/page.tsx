export default function Home() {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <a
        href="#contact"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:bg-white focus:px-4 focus:py-2"
      >
        Sari la contact
      </a>

      <main>
        {/* NOTE: header + some sections are client components for interactive UI (drawer/accordion/tabs). */}
        {/* Keeping the rest as server components for simplicity/perf. */}
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <PromoBar />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <Header />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <Hero />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <BenefitsBento />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <HowItWorks />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <CoverageTabs />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <Pricing />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <AudienceCards />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <PartnerClinic />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <Faq />
        {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
        <Contact />
      </main>

      {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
      <Footer />
      {/* eslint-disable-next-line @typescript-eslint/no-use-before-define */}
      <MobileCtaBar />
    </div>
  );
}

import { PromoBar } from "@/components/promo-bar";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { BenefitsBento } from "@/components/benefits-bento";
import { HowItWorks } from "@/components/how-it-works";
import { CoverageTabs } from "@/components/coverage-tabs";
import { Pricing } from "@/components/pricing";
import { AudienceCards } from "@/components/audience-cards";
import { PartnerClinic } from "@/components/partner-clinic";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
