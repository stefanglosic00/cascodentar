import { Container } from "@/components/container";

export function Contact() {
  return (
    <section id="contact">
      <Container>
        <div className="py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md md:p-8">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                  Discută cu noi
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Lasă datele și revenim rapid.
                </p>

                <form className="mt-8 grid gap-4" action="#" method="post">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-slate-900">Nume și prenume</span>
                    <input
                      name="name"
                      className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm"
                      autoComplete="name"
                    />
                  </label>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-slate-900">Telefon</span>
                      <input
                        name="phone"
                        className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm"
                        autoComplete="tel"
                      />
                    </label>
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-slate-900">Email</span>
                      <input
                        name="email"
                        type="email"
                        className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm"
                        autoComplete="email"
                      />
                    </label>
                  </div>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-slate-900">Mesaj</span>
                    <textarea
                      name="message"
                      rows={4}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    />
                  </label>

                  <label className="flex items-start gap-3 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      name="gdpr"
                      className="mt-1 h-4 w-4 rounded border-slate-300"
                    />
                    <span>
                      Sunt de acord ca acest site să stocheze informațiile mele pentru a răspunde solicitării.
                    </span>
                  </label>

                  <div className="mt-2 flex flex-col gap-3 md:flex-row">
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700"
                    >
                      Trimite
                    </button>
                    <a
                      href="tel:+40722827444"
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                    >
                      Sună acum
                    </a>
                  </div>
                </form>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <div className="text-sm font-semibold text-slate-900">Date de contact</div>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <div>
                    <div className="font-semibold text-slate-900">Manager Stomatologie</div>
                    <div>Silviu Melu</div>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Telefon</div>
                    <a className="text-teal-700 hover:underline" href="tel:+40722827444">
                      0722 827 444
                    </a>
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

