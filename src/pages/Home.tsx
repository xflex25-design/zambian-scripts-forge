import { useEffect, useRef, useState } from "react";
import { ArrowRight, Loader2, Mic, ScanText, Wand2, HelpCircle, X } from "lucide-react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { BrandLogo } from "@/components/BrandLogo";
import { DocIcon } from "@/components/DocIcon";
import { Button } from "@/components/Button";
import { TemplateBrowser } from "@/components/TemplateBrowser";
import { DOC_TYPES } from "@/lib/documents";
import { recommendDocument } from "@/lib/docs";
import { useSpeech } from "@/hooks/use-speech";
import { navigate } from "@/lib/router";
import { useAuth } from "@/lib/auth";

const INSPIRATION_TOPICS = [
  {
    category: "HELSB & Student Loans",
    prompt: "Write a 100% HELSB appeal letter for second selection at the Copperbelt University.",
  },
  {
    category: "Employment",
    prompt: "Apply for a Sales Assistant job at Shoprite with my Grade 12 certificate.",
  },
  {
    category: "Curriculum Vitae",
    prompt: "Build a formal Zambian CV with my personal details, education, and referees.",
  },
  {
    category: "Business & ZRA",
    prompt: "Create a Zambian Kwacha business quotation for construction supplies.",
  },
];

const TYPEWRITER_PROMPTS = [
  "Write a 100% HELSB student loan appeal for second selection at UNZA...",
  "Apply for a Sales Assistant job at Shoprite with my Grade 12 results...",
  "Create a formal Zambian CV with my personal details and referees...",
  "Draft a Zambian Kwacha (ZMW) business quotation for my shop...",
];

export function Home() {
  const [need, setNeed] = useState("");
  const [focused, setFocused] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [busy, setBusy] = useState(false);
  const [finder, setFinder] = useState(false);
  const [recommendedType, setRecommendedType] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { user } = useAuth();
  const speech = useSpeech((t) => setNeed((v) => (v ? v + " " : "") + t));

  useEffect(() => {
    if (need.length > 0 || focused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCharCount(TYPEWRITER_PROMPTS[promptIndex].length);
      return;
    }

    const current = TYPEWRITER_PROMPTS[promptIndex];
    const delay = deleting ? 22 : charCount === current.length ? 1800 : 38;

    const timer = setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPromptIndex((i) => (i + 1) % TYPEWRITER_PROMPTS.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [need, focused, promptIndex, charCount, deleting]);

  const animatedPrompt = TYPEWRITER_PROMPTS[promptIndex].slice(0, charCount);

  useEffect(() => {
    if (!finder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFinder(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finder]);

  const startCreate = (targetUrl: string) => {
    if (!user) {
      toast.info("Please sign in or create an account to start creating documents.");
      navigate(`/login?redirect=${encodeURIComponent(targetUrl)}`);
      return;
    }
    navigate(targetUrl);
  };

  const openPicker = () => {
    setRecommendedType(null);
    setFinder(true);
  };

  const go = async () => {
    const trimmed = need.trim();
    if (trimmed.length < 3) {
      openPicker();
      return;
    }
    if (/\b(image to text|extract text|scan advert|scan image|ocr)\b/i.test(trimmed)) {
      setRecommendedType("image-to-text");
      setFinder(true);
      return;
    }
    setBusy(true);
    try {
      const r = await recommendDocument(trimmed);
      setRecommendedType(r.type);
      setFinder(true);
    } catch {
      setRecommendedType(null);
      setFinder(true);
    } finally {
      setBusy(false);
    }
  };

  const pickTopic = (promptText: string) => {
    setNeed(promptText);
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-hero">
      <Header />

      <main className="mx-auto max-w-5xl px-5 pb-20">
        {/* Centered Editorial Hero & AI Composer */}
        <section className="mx-auto max-w-3xl pt-8 text-center md:pt-12">
          <div className="mx-auto mb-4 inline-flex items-center justify-center rounded-[14px] border border-border/80 bg-card px-3.5 py-2 shadow-soft">
            <BrandLogo className="h-12 w-auto sm:h-14" />
          </div>
          <p className="text-xs font-semibold tracking-wide text-primary">
            Zambian Formal Correspondence · Built for Local Standards
          </p>
          <h1
            className="mx-auto mt-3 max-w-2xl font-display font-bold leading-[1.08] tracking-tight text-foreground"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.45rem)", textWrap: "balance" }}
          >
            Free Zambian Letter &amp; Document Generator
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">
            Create authentic HELSB appeals, job applications, CVs, and quotations in minutes.
          </p>

          {/* Dominant Interactive Composer Card */}
          <div className="animate-rise mt-8 rounded-[14px] border border-primary/30 bg-card p-5 text-left shadow-paper transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 sm:p-6">
            <label className="relative block">
              <span className="sr-only">Describe the document or letter you need</span>
              {need.length === 0 && !focused && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 select-none text-base leading-relaxed text-muted-foreground/75"
                >
                  {animatedPrompt}
                  <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-primary/70 animate-pulse" />
                </span>
              )}
              <textarea
                ref={inputRef}
                value={need}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onChange={(e) => setNeed(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    go();
                  }
                }}
                rows={4}
                placeholder={focused ? "Describe what you need — e.g. Write a 100% HELSB student loan appeal for UNZA..." : ""}
                className="relative z-10 w-full resize-none bg-transparent text-base leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/75"
              />
            </label>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={speech.toggle}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:border-primary/40 hover:bg-secondary/60 active:scale-[0.98]"
                >
                  <Mic className={`size-3.5 ${speech.listening ? "animate-pulse text-destructive" : "text-primary"}`} />
                  {speech.listening ? "Listening…" : "Speak"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/image-to-text")}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:border-primary/40 hover:bg-secondary/60 active:scale-[0.98]"
                >
                  <ScanText className="size-3.5 text-primary" />
                  Scan advert
                </button>
              </div>

              <Button
                className="h-10 rounded-[8px] bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 whitespace-nowrap"
                onClick={go}
                disabled={busy}
              >
                {busy ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Wand2 className="size-4" />
                )}
                Generate document
              </Button>
            </div>
          </div>
        </section>

        {/* Need Inspiration? Topic Cards */}
        <section className="mx-auto mt-10 max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-foreground sm:text-lg">
              Need inspiration? Try these topics...
            </h2>
            <button
              type="button"
              onClick={openPicker}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline whitespace-nowrap"
            >
              <HelpCircle className="size-3.5" /> Not sure which document?
            </button>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INSPIRATION_TOPICS.map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => pickTopic(item.prompt)}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-soft active:scale-[0.99]"
              >
                <div>
                  <p className="text-xs font-semibold text-primary">{item.category}</p>
                  <p className="mt-1.5 text-sm leading-snug text-foreground/90">
                    {item.prompt}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition group-hover:text-primary">
                  Use prompt <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>

          {/* Clean Standards Line & Arranged Homepage -> Login Steps */}
          <div className="mt-8 border-y border-border/70 py-5">
            {!user ? (
              <div className="grid gap-4 text-left sm:grid-cols-3 sm:divide-x sm:divide-border/70">
                <div className="sm:pr-4">
                  <p className="text-xs font-semibold text-primary">01. Choose on Homepage</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Describe what you need above or preview any Zambian template below.
                  </p>
                </div>
                <div className="sm:px-4">
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="text-left group"
                  >
                    <p className="text-xs font-semibold text-primary group-hover:underline">
                      02. Sign in to personalise →
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      Log in or create a free account so your drafts stay saved securely.
                    </p>
                  </button>
                </div>
                <div className="sm:pl-4">
                  <p className="text-xs font-semibold text-primary">03. Download or share</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Export clean A4 PDFs, copy text, or send straight to WhatsApp.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                <span>Authentic Zambian letter layout</span>
                <span aria-hidden="true">·</span>
                <span>HELSB, ZRA &amp; HR ready</span>
                <span aria-hidden="true">·</span>
                <span>Instant A4 PDF &amp; WhatsApp export</span>
              </div>
            )}
          </div>
        </section>

        {/* Popular Document Types Grid */}
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-accent">Most used</p>
              <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Popular in Zambia</h2>
            </div>
            <button
              type="button"
              onClick={openPicker}
              className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
            >
              Browse all types →
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {DOC_TYPES.filter((d) => d.popular).map((d) => (
              <button
                key={d.id}
                onClick={() => startCreate(`/create/${d.id}`)}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-4 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98] sm:p-5"
              >
                <DocIcon id={d.id} emoji={d.emoji} className="size-11" />
                <span className="mt-3 block font-semibold text-foreground">{d.title}</span>
                <span className="mt-0.5 flex items-center justify-between text-xs text-muted-foreground">
                  {d.short}
                  <ArrowRight className="size-4 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                </span>
              </button>
            ))}
            <button
              onClick={() => navigate("/image-to-text")}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-4 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98] sm:p-5"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-secondary">
                <ScanText className="size-5 text-primary" />
              </span>
              <span className="mt-3 block font-semibold text-foreground">Image to Text</span>
              <span className="mt-0.5 flex items-center justify-between text-xs text-muted-foreground">
                Extract text from images
                <ArrowRight className="size-4 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
              </span>
            </button>
          </div>
        </section>

        {/* Template Browser with Interactive Thumbnails and Samples */}
        <TemplateBrowser onSelectTemplate={(typeId) => startCreate(`/create/${typeId}`)} />

        {/* Quick Guide Links */}
        <section className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a href="#/landing/helsb" className="rounded-2xl border border-border bg-card p-4 text-sm transition hover:border-primary/45 hover:shadow-soft">
            <p className="font-semibold text-primary">HELSB Appeal Letter</p>
            <p className="mt-1 text-xs text-muted-foreground">Sample &amp; format for student loan applications</p>
          </a>
          <a href="#/landing/job-application" className="rounded-2xl border border-border bg-card p-4 text-sm transition hover:border-primary/45 hover:shadow-soft">
            <p className="font-semibold text-primary">Job Application Letter</p>
            <p className="mt-1 text-xs text-muted-foreground">Zambia job application letter sample &amp; format</p>
          </a>
          <a href="#/landing/cv" className="rounded-2xl border border-border bg-card p-4 text-sm transition hover:border-primary/45 hover:shadow-soft">
            <p className="font-semibold text-primary">CV Generator</p>
            <p className="mt-1 text-xs text-muted-foreground">Create a professional Zambian CV online</p>
          </a>
          <a href="#/landing/image-to-text" className="rounded-2xl border border-border bg-card p-4 text-sm transition hover:border-primary/45 hover:shadow-soft">
            <p className="font-semibold text-primary">Image to Text Converter</p>
            <p className="mt-1 text-xs text-muted-foreground">Extract text from photos and screenshots</p>
          </a>
        </section>

        <footer className="mt-14 border-t border-border/70 pt-6 text-center text-xs text-muted-foreground">
          Zalemba · Letters follow the format used in real Zambian applications. Always verify your details before sending.
        </footer>
      </main>

      {finder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setFinder(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="doc-picker-title"
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] border border-border bg-hero p-5 shadow-paper sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="doc-picker-title" className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  Choose what you want to generate
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {need.trim()
                    ? `For: "${need.trim()}" — pick an option below to continue.`
                    : "Select the document or tool that best matches what you need."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFinder(false)}
                aria-label="Close document chooser"
                className="grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-secondary/80 hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
              {DOC_TYPES.filter((d) => d.popular).map((d) => {
                const isBest = recommendedType === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setFinder(false);
                      const trimmed = need.trim();
                      const target = trimmed
                        ? `/create/${d.id}?note=${encodeURIComponent(trimmed)}`
                        : `/create/${d.id}`;
                      startCreate(target);
                    }}
                    className={`group relative overflow-hidden rounded-3xl border bg-card p-4 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98] sm:p-5 ${
                      isBest ? "border-primary ring-2 ring-primary/20" : "border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <DocIcon id={d.id} emoji={d.emoji} className="size-11" />
                      {isBest && (
                        <span className="text-[11px] font-semibold text-primary whitespace-nowrap">
                          Best match
                        </span>
                      )}
                    </div>
                    <span className="mt-3 block font-semibold text-foreground">{d.title}</span>
                    <span className="mt-0.5 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span>{d.short}</span>
                      <ArrowRight className="size-4 shrink-0 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setFinder(false);
                  navigate("/image-to-text");
                }}
                className={`group relative overflow-hidden rounded-3xl border bg-card p-4 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98] sm:p-5 ${
                  recommendedType === "image-to-text"
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="grid size-11 place-items-center rounded-full bg-secondary">
                    <ScanText className="size-5 text-primary" />
                  </span>
                  {recommendedType === "image-to-text" && (
                    <span className="text-[11px] font-semibold text-primary whitespace-nowrap">
                      Best match
                    </span>
                  )}
                </div>
                <span className="mt-3 block font-semibold text-foreground">Image to Text</span>
                <span className="mt-0.5 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>Extract text from images</span>
                  <ArrowRight className="size-4 shrink-0 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFinder(false)}
              className="mt-5 w-full rounded-[12px] border border-border bg-card py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary/70"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
