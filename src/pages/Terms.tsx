import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleIcon } from "@/components/GoogleIcon";
import { navigate } from "@/lib/router";

export function Terms() {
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
          <header className="border-b border-border/70 pb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Legal
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Effective Date: 2nd December, 2026 · ZEDBUTE TECH SERVICES, Lusaka, Zambia
            </p>
          </header>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using Zalemba (operated by{" "}
              <strong className="text-foreground">ZEDBUTE TECH SERVICES</strong>, Lusaka, Zambia),
              you agree to be bound by these Terms of Service and our Privacy Policy. If you do not
              agree with these terms, please discontinue using the website.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Purpose of the Service &amp; User Responsibility
            </h2>
            <p>
              Zalemba provides automated document drafting, sample Zambian letter formats, CV
              formatting, and client-side OCR tools for educational and general productivity purposes.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                You are solely responsible for reviewing, verifying, and editing all generated
                content—including your full name, NRC number, phone number, qualifications,
                recipient addresses, dates, and Kwacha amounts—before submitting or printing.
              </li>
              <li>
                Zalemba does not provide legal, financial, tax, or HR advice and does not guarantee
                job placement, HELSB loan approval, school admission, or payment collection.
              </li>
              <li>
                Sample names, NRC numbers, phone numbers, and company names shown in public guides
                are fictional illustrative examples only.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Acceptable Use
            </h2>
            <p>You agree not to use Zalemba to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Generate fraudulent, forged, defamatory, deceptive, or unlawful correspondence,
                impersonate another individual or institution, or falsify academic/NRC records.
              </li>
              <li>
                Disrupt, scrape, overload, or attempt unauthorized access to the site, its APIs, or
                user accounts.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Intellectual Property
            </h2>
            <p>
              You retain ownership of the personal text and documents you create and export using
              Zalemba. The Zalemba website interface, branding, code, and original guide content
              remain the property of ZEDBUTE TECH SERVICES.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Disclaimer &amp; Limitation of Liability
            </h2>
            <p>
              Zalemba is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
              without warranties of any kind. To the fullest extent permitted by law, ZEDBUTE TECH
              SERVICES shall not be liable for any direct or indirect damages arising from your use of
              generated documents or temporary service interruptions.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              6. Governing Law &amp; Contact
            </h2>
            <p>
              These Terms are governed by the laws of the Republic of Zambia. Questions regarding
              these Terms may be sent to{" "}
              <a href="mailto:zedbute@gmail.com" className="font-medium text-primary hover:underline">
                zedbute@gmail.com
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
