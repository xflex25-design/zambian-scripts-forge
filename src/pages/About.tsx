import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleIcon } from "@/components/GoogleIcon";
import { Button } from "@/components/Button";
import { navigate } from "@/lib/router";

export function About() {
  return (
    <div className="min-h-screen bg-hero">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
        >
          <GoogleIcon name="arrow_back" className="text-[18px]" /> Back to home
        </button>

        <article className="mt-6 space-y-8">
          <header>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              About Zalemba
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Practical Zambian Letter, CV &amp; Document Formatting Tools
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Zalemba is a free online writing and formatting tool created by{" "}
              <strong className="font-semibold text-foreground">ZEDBUTE TECH SERVICES</strong> in
              Lusaka, Zambia, to help students, job seekers, parents, and small businesses prepare
              clear formal documents that follow everyday Zambian correspondence conventions.
            </p>
          </header>

          <section className="rounded-[14px] border border-border bg-card p-6 shadow-soft">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground">
              Why we built Zalemba
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Many people across Zambia spend hours trying to format a job application letter, a
              Higher Education Loans and Scholarships Board (HELSB) appeal, a Curriculum Vitae, or
              a Kwacha quotation at an internet café or on a phone. Generic international templates
              often leave out details expected locally—such as right-aligned sender addresses,
              ordinal dates, <code className="rounded bg-muted px-1 py-0.5 text-xs">RE:</code>{" "}
              subject lines in capitals, National Registration Card (NRC) details, and Zambian Kwacha
              (ZMW) formatting.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Zalemba guides users step by step through simple questions and outputs clean,
              ready-to-print A4 PDFs and plain text without requiring technical formatting skills.
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[12px] border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2 text-primary">
                <GoogleIcon name="edit_document" className="text-[22px]" />
                <h2 className="font-display text-lg font-bold text-foreground">
                  What you can create
                </h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Job application letters (with or without prior experience)</li>
                <li>HELSB student loan appeal letters</li>
                <li>Standard Zambian CVs with personal details &amp; referees</li>
                <li>School admission, transfer, and guardian request letters</li>
                <li>Business quotations, invoices, and payment reminders in ZMW</li>
                <li>Browser-based Image to Text (OCR) extraction</li>
              </ul>
            </div>

            <div className="rounded-[12px] border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2 text-primary">
                <GoogleIcon name="verified_user" className="text-[22px]" />
                <h2 className="font-display text-lg font-bold text-foreground">
                  Transparency &amp; independence
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Zalemba is an independent software service operated by{" "}
                <strong className="font-medium text-foreground">ZEDBUTE TECH SERVICES</strong>. We
                are not affiliated with, endorsed by, or acting on behalf of HELSB, any government
                ministry, school, or private employer referenced in our educational guides.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Users are always responsible for verifying their own names, NRC numbers, academic
                records, prices, and recipient addresses before submitting any document.
              </p>
            </div>
          </section>

          <section className="rounded-[14px] bg-secondary/75 p-6">
            <h2 className="font-display text-lg font-extrabold text-foreground">
              Operator details
            </h2>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-foreground">Business Name</dt>
                <dd className="text-muted-foreground">ZEDBUTE TECH SERVICES</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Location</dt>
                <dd className="text-muted-foreground">Lusaka, Zambia</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Support Email</dt>
                <dd>
                  <a href="mailto:zedbute@gmail.com" className="text-primary hover:underline">
                    zedbute@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Phone</dt>
                <dd>
                  <a href="tel:0974119780" className="text-primary hover:underline">
                    0974119780
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                className="rounded-[8px] bg-primary px-5 text-sm font-semibold text-primary-foreground"
                onClick={() => navigate("/")}
              >
                Try the letter writer
              </Button>
              <Button
                variant="outline"
                className="rounded-[8px] bg-card px-5 text-sm font-semibold"
                onClick={() => navigate("/contact")}
              >
                Contact us
              </Button>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
