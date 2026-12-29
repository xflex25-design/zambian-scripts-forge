import { toast } from "sonner";
import { BrandLogo } from "@/components/BrandLogo";
import { GoogleIcon } from "@/components/GoogleIcon";
import { useAuth } from "@/lib/auth";
import { navigate } from "@/lib/router";

export function Footer({
  onFocusComposer,
  onOpenPicker,
}: {
  onFocusComposer?: () => void;
  onOpenPicker?: () => void;
}) {
  const { user } = useAuth();

  const startProtected = (target: string, message: string) => {
    if (!user) {
      toast.info(message);
      navigate(`/login?redirect=${encodeURIComponent(target)}`);
      return;
    }
    navigate(target);
  };

  const scrollToTopAndFocus = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => onFocusComposer?.(), 300);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const copySocialLink = async (platform: string) => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      toast.success(`Link copied — ready to share Zalemba on ${platform}!`);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  const shareUrl = typeof window !== "undefined" ? window.location.origin : "https://zalemba.vercel.app";
  const shareText = "Write Zambian HELSB appeals, job applications, CVs, and quotations free on Zalemba:";

  return (
    <footer className="border-t border-border/80 bg-muted/60">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:py-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {/* Column 1: Letter Generators */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
              Letter Generators
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {[
                { path: "/create/job-application", label: "Job Application Letter" },
                { path: "/create/helsb", label: "HELSB Student Appeal" },
                { path: "/create/cv", label: "Zambian CV Builder" },
                { path: "/create/school-letter", label: "School Letter" },
                { path: "/create/business", label: "Business & ZRA Invoices" },
                { path: "/create/student-visa-sop", label: "Student Visa SOP" },
                { path: "/create/ats-resume", label: "ATS Resume Converter" },
                { path: "/create/other-letter", label: "Official & Council Letters" },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="transition hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Tools & Workspace */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
              Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <button
                  type="button"
                  onClick={scrollToTopAndFocus}
                  className="inline-flex items-center gap-1.5 text-left transition hover:text-primary"
                >
                  <GoogleIcon name="chevron_right" className="text-[16px] text-primary/70" />
                  <span>AI Letter Writer</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate("/image-to-text")}
                  className="inline-flex items-center gap-1.5 text-left transition hover:text-primary"
                >
                  <GoogleIcon name="chevron_right" className="text-[16px] text-primary/70" />
                  <span>Image to Text OCR</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onOpenPicker ? onOpenPicker() : navigate("/"))}
                  className="inline-flex items-center gap-1.5 text-left transition hover:text-primary"
                >
                  <GoogleIcon name="chevron_right" className="text-[16px] text-primary/70" />
                  <span>Document Chooser</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    startProtected("/templates", "Please sign in or create an account to browse templates.")
                  }
                  className="inline-flex items-center gap-1.5 text-left transition hover:text-primary"
                >
                  <GoogleIcon name="chevron_right" className="text-[16px] text-primary/70" />
                  <span>Document Templates</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    startProtected("/account", "Please sign in to view your saved documents.")
                  }
                  className="inline-flex items-center gap-1.5 text-left transition hover:text-primary"
                >
                  <GoogleIcon name="chevron_right" className="text-[16px] text-primary/70" />
                  <span>Saved Documents</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Guides & Samples */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
              Guides &amp; Samples
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {[
                { path: "/landing/zambian-letter-format", label: "Zambian Letter Format" },
                { path: "/landing/job-application", label: "Job Application Sample (PDF)" },
                { path: "/landing/application-without-experience", label: "Application Without Experience" },
                { path: "/landing/general-worker-letter", label: "General Worker Sample" },
                { path: "/landing/zambeef-application-letter", label: "Zambeef Application Letter" },
                { path: "/landing/helsb", label: "HELSB Appeal Format" },
                { path: "/landing/cv", label: "Zambian CV Guide" },
                { path: "/landing/image-to-text", label: "Image to Text Guide" },
              ].map((guide) => (
                <li key={guide.path}>
                  <a
                    href={guide.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(guide.path);
                    }}
                    className="transition hover:text-primary"
                  >
                    {guide.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company & Legal */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
              Company &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {[
                { path: "/about", label: "About Us" },
                { path: "/contact", label: "Contact Us" },
                { path: "/privacy-policy", label: "Privacy Policy" },
                { path: "/terms", label: "Terms of Service" },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="transition hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {user ? (
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/account")}
                    className="text-left transition hover:text-primary"
                  >
                    My Dashboard
                  </button>
                </li>
              ) : (
                <li>
                  <a
                    href="/login"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/login");
                    }}
                    className="transition hover:text-primary"
                  >
                    Log in / Save Drafts
                  </a>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("faq")}
                  className="text-left transition hover:text-primary"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Brand, Share & Back to Top */}
        <div className="mt-10 flex flex-col gap-6 border-t border-border/70 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground"
            >
              <BrandLogo className="h-7 w-auto" />
              <span>Zalemba</span>
            </button>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground">
              Letters follow standard Zambian formal formats. Always verify your personal details, NRC number, and recipient address before sending.
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Zalemba · Operated by{" "}
              <strong className="font-semibold text-foreground">ZEDBUTE TECH SERVICES</strong>,
              Lusaka, Zambia ·{" "}
              <a href="mailto:zedbute@gmail.com" className="text-primary hover:underline">
                zedbute@gmail.com
              </a>{" "}
              ·{" "}
              <a href="tel:0974119780" className="text-primary hover:underline">
                0974119780
              </a>
            </p>
            <div className="mt-5">
              <p className="font-display text-sm font-bold text-foreground">
                Share Zalemba
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => copySocialLink("Instagram")}
                  aria-label="Share on Instagram"
                  title="Share on Instagram"
                  className="transition hover:scale-110 active:scale-95"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                    <defs>
                      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f58529" />
                        <stop offset="50%" stopColor="#dd2a7b" />
                        <stop offset="100%" stopColor="#8134af" />
                      </linearGradient>
                    </defs>
                    <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
                    <circle cx="17.2" cy="6.8" r="1.1" fill="#fff" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => copySocialLink("TikTok")}
                  aria-label="Share on TikTok"
                  title="Share on TikTok"
                  className="transition hover:scale-110 active:scale-95"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#111111"
                      d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.048.87.14V9.4a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.78 1.52V6.8a4.84 4.84 0 0 1-.87-.11Z"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => copySocialLink("YouTube")}
                  aria-label="Share on YouTube"
                  title="Share on YouTube"
                  className="transition hover:scale-110 active:scale-95"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#FF0000"
                      d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8Z"
                    />
                    <path fill="#FFFFFF" d="M9.6 15.6V8.4L15.9 12l-6.3 3.6Z" />
                  </svg>
                </button>

                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  title="Share on Facebook"
                  className="transition hover:scale-110 active:scale-95"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#1877F2" />
                    <path
                      fill="#FFFFFF"
                      d="M15.4 15.4 15.9 12h-3.2V9.8c0-.9.4-1.8 1.9-1.8H16V5.1s-1.3-.2-2.6-.2c-2.6 0-4.4 1.6-4.4 4.5V12H6.1v3.4H9v8.1a11.3 11.3 0 0 0 3.7 0v-8.1h2.7Z"
                    />
                  </svg>
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  title="Share on LinkedIn"
                  className="transition hover:scale-110 active:scale-95"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                    <rect width="22" height="22" x="1" y="1" rx="4" fill="#0A66C2" />
                    <path
                      fill="#FFFFFF"
                      d="M7.5 19H4.8v-8.6h2.7V19ZM6.1 9.2a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2ZM19.2 19h-2.7v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V19h-2.7v-8.6h2.6v1.2h.1c.4-.7 1.3-1.4 2.6-1.4 2.8 0 3.3 1.8 3.3 4.2V19Z"
                    />
                  </svg>
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  title="Share on X"
                  className="transition hover:scale-110 active:scale-95"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#111111"
                      d="M18.2 2.25h3.3l-7.2 8.23 8.5 11.27h-6.6l-5.2-6.8-5.9 6.8H1.8l7.7-8.8L1.3 2.25H8l4.7 6.2 5.5-6.2Zm-1.2 17.5h1.8L7.1 4.1H5.2l11.8 15.65Z"
                    />
                  </svg>
                </a>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  title="Share on WhatsApp"
                  className="transition hover:scale-110 active:scale-95"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#25D366" />
                    <path
                      fill="#FFFFFF"
                      d="M16.9 14.3c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1.1-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.7 1.1 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.1-1.3-.1-.1-.3-.2-.5-.3Z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="grid size-11 shrink-0 place-items-center self-end rounded-full bg-foreground/75 text-background shadow-soft transition hover:bg-primary"
          >
            <GoogleIcon name="keyboard_arrow_up" className="text-[24px]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
