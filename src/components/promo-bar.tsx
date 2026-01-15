export function PromoBar() {
  return (
    <div
      className="fixed left-0 right-0 top-0 z-[100] border-b border-[#1F2933]/10 bg-[#F2B94B] pt-[env(safe-area-inset-top)]"
      style={{ height: "calc(40px + env(safe-area-inset-top))" }}
    >
      <div className="flex h-10 items-center justify-between gap-3 px-4 text-sm text-[#1F2933] md:justify-center md:gap-6">
        {/* Mobile: 3 segments */}
        <div className="truncate md:hidden">Concept demo</div>
        <div className="whitespace-nowrap md:hidden">Dezvoltat de sky.ro</div>
        <a
          href="tel:+40720088880"
          className="whitespace-nowrap hover:underline md:hidden"
        >
          +4 0720 088 880
        </a>

        {/* Desktop/tablet: full line */}
        <div className="hidden items-center gap-2 md:flex">
          <span>Concept demo</span>
          <span>•</span>
          <span>Conținut orientativ</span>
          <span>•</span>
          <span>Dezvoltat de sky.ro</span>
          <span>•</span>
          <a href="mailto:dan.trifan@sky.ro" className="hover:underline">
            dan.trifan@sky.ro
          </a>
          <span>•</span>
          <a href="tel:+40720088880" className="hover:underline">
            +4 0720 088 880
          </a>
        </div>
      </div>
    </div>
  );
}
