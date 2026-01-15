import Image from "next/image";
import { Container } from "@/components/container";

const links = [
  { href: "#cum-functioneaza", label: "Cum funcționează" },
  { href: "#ce-include", label: "Ce include" },
  { href: "#pret", label: "Preț" },
  { href: "#pentru-companii", label: "Pentru companii" },
  { href: "#intrebari", label: "Întrebări" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container>
        <div className="grid gap-8 py-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo2.png"
                alt="Casco Dentar"
                width={120}
                height={28}
                className="h-7 w-auto"
              />
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Abonament stomatologic tip „casco”, cu acoperire extinsă și cost predictibil.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900">Linkuri rapide</div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="text-slate-600 hover:text-slate-900">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900">Contact</div>
            <div className="mt-3 text-sm text-slate-600">
              <div>Silviu Melu — Manager Stomatologie</div>
              <a className="mt-2 inline-block text-teal-700 hover:underline" href="tel:+40722827444">
                +40 722 827 444
              </a>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900">Legal</div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <a href="#" className="text-slate-600 hover:text-slate-900">
                Termeni & condiții
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900">
                Politica GDPR
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-200 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© Casco Dentar</div>
          <div>© 2026 Casco Dentar. All rights reserved.</div>
        </div>
      </Container>
    </footer>
  );
}

