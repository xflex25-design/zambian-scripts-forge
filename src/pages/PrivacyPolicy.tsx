import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleIcon } from "@/components/GoogleIcon";
import { navigate } from "@/lib/router";

export function PrivacyPolicy() {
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
              Legal &amp; Privacy
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Effective Date: 2nd December, 2026 · Operated by ZEDBUTE TECH SERVICES, Lusaka, Zambia
            </p>
          </header>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Who operates Zalemba
            </h2>
            <p>
              Zalemba (<strong className="text-foreground">zalemba.vercel.app</strong>) is owned and
              operated by <strong className="text-foreground">ZEDBUTE TECH SERVICES</strong>, based
              in Lusaka, Zambia. This Privacy Policy explains how information is collected, used, and
              protected when you visit or use our website and document generation tools.
            </p>
            <p>
              If you have any questions about this policy, you can contact us at{" "}
              <a href="mailto:zedbute@gmail.com" className="font-medium text-primary hover:underline">
                zedbute@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Information we collect and process
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Document inputs you enter:</strong> When you
                generate a letter, CV, HELSB appeal, school letter, or business quotation, the form
                answers you enter are processed to format and generate your requested document. Do not
                submit sensitive passwords or payment PINs inside document prompts.
              </li>
              <li>
                <strong className="text-foreground">Account information (optional):</strong> If you
                choose to create an account to save documents online, your email address and saved
                document drafts are stored via our authentication and database provider (Supabase), or
                locally in your browser if offline mode is active. You can use our guides, Image to
                Text tool, and document generator without creating an account.
              </li>
              <li>
                <strong className="text-foreground">Image to Text (OCR):</strong> Images uploaded to
                the Image to Text converter are processed locally in your web browser so you can
                extract and copy text directly on your device.
              </li>
              <li>
                <strong className="text-foreground">Standard technical data:</strong> Like most
                websites, our hosting infrastructure and third-party partners may automatically
                receive basic technical information such as your IP address, browser type, device
                type, referring URL, and pages visited.
              </li>
            </ul>
          </section>

          <section className="space-y-3 rounded-[14px] border border-border bg-card p-6 shadow-soft text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Cookies, Google AdSense &amp; Third-Party Advertising
            </h2>
            <p>
              Zalemba uses cookies and browser local storage to remember your preferences, keep you
              signed in when you use an account, and support advertising through{" "}
              <strong className="text-foreground">Google AdSense</strong>.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based on your prior
                visits to Zalemba or other websites on the internet.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to
                visitors based on their visit to this site and/or other sites on the internet.
              </li>
              <li>
                Other third-party ad networks or vendors authorized through Google AdSense may also
                place or read cookies, web beacons, or similar identifiers in your browser to measure
                ad effectiveness and personalize ad content.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. How to opt out of personalized advertising &amp; manage cookies
            </h2>
            <p>You have full control over personalized ad cookies and browser storage:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Google Ads Settings:</strong> You may opt out of
                personalized advertising from Google at any time by visiting{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  Google Ads Settings (adssettings.google.com)
                </a>
                .
              </li>
              <li>
                <strong className="text-foreground">Third-party vendor opt-out:</strong> You may also
                opt out of some third-party vendors&apos; uses of cookies for personalized
                advertising by visiting{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  www.aboutads.info/choices
                </a>{" "}
                or{" "}
                <a
                  href="https://www.networkadvertising.org/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  www.networkadvertising.org/choices
                </a>
                .
              </li>
              <li>
                <strong className="text-foreground">Browser cookie settings:</strong> You can block or
                delete cookies in your browser settings (Chrome, Safari, Firefox, Edge, or Opera).
                Please note that disabling all cookies or local storage may affect optional account
                login and saved draft features.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Data retention, deletion &amp; user rights
            </h2>
            <p>
              We do not sell your personal letters, CVs, or contact details to third parties. If you
              create an account, you can edit or delete any saved document from your Saved Documents
              dashboard at any time. To request permanent deletion of your account or ask about data
              handled by Zalemba, email{" "}
              <a href="mailto:zedbute@gmail.com" className="font-medium text-primary hover:underline">
                zedbute@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <h2 className="font-display text-xl font-bold text-foreground">
              6. Changes to this Privacy Policy
            </h2>
            <p>
              ZEDBUTE TECH SERVICES may update this Privacy Policy as features or legal requirements
              evolve. Any updates will be published on this page with a revised effective date.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
