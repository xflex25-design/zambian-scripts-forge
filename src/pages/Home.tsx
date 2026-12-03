import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DocIcon } from "@/components/DocIcon";
import { GoogleIcon } from "@/components/GoogleIcon";
import { Button } from "@/components/Button";
import { DOC_TYPES } from "@/lib/documents";
import { recommendDocument } from "@/lib/docs";
import { useSpeech } from "@/hooks/use-speech";
import { navigate } from "@/lib/router";
import { useAuth } from "@/lib/auth";

const INSPIRATION_TOPICS = [
  {
    category: "HELSB & Student Loans",
    icon: "school",
    prompt: "Write a 100% HELSB appeal letter for second selection at the Copperbelt University.",
  },
  {
    category: "Employment",
    icon: "work",
    prompt: "Apply for a Sales Assistant job at Shoprite with my Grade 12 certificate.",
    accent: true,
  },
  {
    category: "Curriculum Vitae",
    icon: "description",
    prompt: "Build a formal Zambian CV with my personal details, education, and referees.",
  },
  {
    category: "Business & ZRA",
    icon: "receipt_long",
    prompt: "Create a Zambian Kwacha business quotation for construction supplies.",
  },
];

const TYPEWRITER_PROMPTS = [
  "Write a 100% HELSB student loan appeal for second selection at UNZA...",
  "Apply for a Sales Assistant job at Shoprite with my Grade 12 results...",
  "Create a formal Zambian CV with my personal details and referees...",
  "Draft a Zambian Kwacha (ZMW) business quotation for my shop...",
];

const HOW_IT_WORKS_SAMPLES = [
  {
    id: "helsb",
    prompt: "Write a 100% HELSB appeal letter for second selection at UNZA.",
    output:
      "Reference is made to the above captioned matter. I hereby formally appeal to your able office to be considered for a 100% student loan for the upcoming academic year. I have been offered space to study at the University of Zambia, and both my parents are peasant farmers who are unable to meet tuition and accommodation costs.",
  },
  {
    id: "job-application",
    prompt: "Write a job application letter for a Sales Assistant role in Lusaka.",
    output:
      "With reference to your recent job advertisement, I wish to apply for employment as a Sales Assistant in your esteemed company. I am a Zambian citizen holding a full Grade Twelve School Certificate with hands-on customer care, cash handling, and stock management experience.",
  },
  {
    id: "business",
    prompt: "Prepare a Zambian Kwacha quotation for 50 bags of cement and delivery.",
    output:
      "QUOTATION NO: QTN-2025-014 — Issued in Zambian Kwacha (ZMW). Includes itemised unit pricing for 50 bags of Portland cement, site delivery within Lusaka, 16% VAT summary, and local bank and mobile money payment terms.",
  },
];

const WORKFLOW_CARDS = [
  {
    title: "Enter your details",
    body: "Describe what you need above or answer simple step-by-step questions about your background.",
    icon: "edit_note",
  },
  {
    title: "Tweak your results",
    body: "Personalise your tone, add NRC, school, or company particulars, and refine any paragraph.",
    icon: "tune",
  },
  {
    title: "Get your letter",
    body: "Download a clean A4 PDF, copy formatted text, or share your finished letter to WhatsApp.",
    icon: "download",
  },
];

const AUDIENCE_CARDS = [
  {
    title: "Job seeker",
    desc: "Craft Zambian job application letters and CVs that match local HR expectations.",
    typeId: "job-application",
    icon: "badge",
    sampleTitle: "RE: APPLICATION FOR EMPLOYMENT",
    sampleLine: "Includes NRC, Grade 12 results, work strengths & interview readiness.",
  },
  {
    title: "Student & HELSB",
    desc: "Write sincere HELSB loan appeals and school place applications addressed properly.",
    typeId: "helsb",
    icon: "school",
    sampleTitle: "RE: 100% STUDENT LOAN APPEAL",
    sampleLine: "Addressed to CEO, HELSB Lusaka with university & family details.",
  },
  {
    title: "Business owner",
    desc: "Generate clean Zambian Kwacha quotations, tax invoices, and polite reminders.",
    typeId: "business",
    icon: "storefront",
    sampleTitle: "QUOTATION & INVOICE (ZMW)",
    sampleLine: "Calculates line totals, 16% VAT, bank & mobile money terms.",
  },
];

const WHY_USE_ITEMS = [
  {
    title: "Generate ideas",
    body: "Turn brief notes into clear HELSB appeals, job cover letters, school requests, and formal submissions.",
    icon: "lightbulb",
  },
  {
    title: "Structure your letter",
    body: "Every draft follows authentic Zambian letter conventions with sender address, date, subject line, and closing.",
    icon: "checklist",
  },
  {
    title: "Work efficiently",
    body: "Create polished, ready-to-print A4 documents in minutes instead of starting from a blank page.",
    icon: "bolt",
  },
];

const FAQ_ITEMS = [
  {
    q: "What is Zalemba's AI letter writer?",
    a: "Zalemba is a free writing tool built for Zambia that guides you through a few short questions and generates formal letters, HELSB appeals, CVs, school letters, and Kwacha business quotations ready to print or send.",
  },
  {
    q: "What types of letters and documents can I create?",
    a: "You can create Job Application Letters, Zambian Curriculum Vitae (CVs), HELSB Student Loan Appeals, School Admission or Transfer Letters, Business Quotations & Invoices in ZMW, and general formal letters to landlords, councils, or employers.",
  },
  {
    q: "Can I use Zalemba free to write a job application or HELSB appeal?",
    a: "Yes. You can write, preview, copy text, share to WhatsApp, and download clean A4 PDFs for free with no login required. Sign in optionally anytime to save drafts to your account.",
  },
  {
    q: "What information do I need to provide to get the best results?",
    a: "Just answer simple prompts such as your full name, address, phone number, NRC (optional), education details, and who you are writing to. Zalemba formats everything into proper Zambian layout automatically.",
  },
  {
    q: "Can I customise the tone or edit my letter after it is generated?",
    a: "Yes. After generating your document, you can edit any paragraph directly or choose one-click refinements to make it shorter, more formal, or add extra details before exporting.",
  },
  {
    q: "What is the correct formal letter format in Zambia?",
    a: "A standard Zambian formal letter places your address and ordinal date at the top right, the recipient's title and P.O. Box on the left, 'Dear Sir/Madam,', a bold or underlined 'RE:' subject line in capitals, brief respectful paragraphs mentioning your NRC and enclosed documents, and 'Yours faithfully,' above your printed full name and phone number.",
  },
  {
    q: "How do I write an application letter in Zambia without experience?",
    a: "Focus on your Grade 12 School Certificate (or college qualification), Green NRC citizenship, reliability, willingness to learn quickly, and soft skills like honesty, punctuality, and teamwork. Zalemba includes dedicated first-time applicant prompts for general worker, retail, and entry-level roles.",
  },
  {
    q: "Who can benefit from using Zalemba?",
    a: "Zambian job seekers, Grade 12 school leavers, university and college students applying to HELSB, parents writing to schools, and small business owners preparing ZMW quotations and invoices.",
  },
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
  const [sampleSlide, setSampleSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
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

  const activeSample = HOW_IT_WORKS_SAMPLES[sampleSlide];

  return (
    <div className="min-h-screen bg-hero">
      <Header />

      <main className="mx-auto max-w-5xl px-5 pb-20">
        {/* Centered Editorial Hero & AI Composer */}
        <section className="mx-auto max-w-3xl pt-10 text-center md:pt-14">
          <h1
            className="mx-auto max-w-2xl font-display font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", textWrap: "balance" }}
          >
            Free AI Letter Writer
          </h1>
          <p className="mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Create authentic HELSB appeals, job applications, CVs, and quotations built to Zambian formal letter format standards — ready for instant A4 PDF download.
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
                  <GoogleIcon
                    name="mic"
                    className={`text-[17px] ${speech.listening ? "animate-pulse text-destructive" : "text-primary"}`}
                  />
                  {speech.listening ? "Listening…" : "Speak"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/image-to-text")}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:border-primary/40 hover:bg-secondary/60 active:scale-[0.98]"
                >
                  <GoogleIcon name="document_scanner" className="text-[17px] text-primary" />
                  Scan advert
                </button>
              </div>

              <Button
                className="h-10 rounded-[8px] bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 whitespace-nowrap"
                onClick={go}
                disabled={busy}
              >
                {busy ? (
                  <GoogleIcon name="sync" className="animate-spin text-[18px]" />
                ) : (
                  <GoogleIcon name="auto_awesome" filled className="text-[18px]" />
                )}
                Generate document
              </Button>
            </div>
          </div>
        </section>

        {/* Need Inspiration? Topic Cards */}
        <section className="mx-auto mt-10 max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
              Need inspiration? Try these topics...
            </h2>
            <button
              type="button"
              onClick={openPicker}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline whitespace-nowrap"
            >
              <GoogleIcon name="help" className="text-[16px]" /> Not sure which document?
            </button>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {INSPIRATION_TOPICS.map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => pickTopic(item.prompt)}
                className={`group flex flex-col justify-between rounded-[12px] border p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-soft active:scale-[0.99] ${
                  item.accent
                    ? "border-primary/35 bg-secondary/45"
                    : "border-border bg-card"
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <GoogleIcon name={item.icon} filled className="text-[16px]" />
                    <span>{item.category}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/90">
                    {item.prompt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition group-hover:text-primary">
                  Use prompt <GoogleIcon name="arrow_forward" className="text-[15px] transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>

          {/* Soft Sage Trust Strip + 3 Highlight Rows */}
          <div className="mt-10 overflow-hidden rounded-[12px] bg-secondary/75">
            <div className="grid divide-y divide-primary/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="flex flex-col items-center px-6 py-7 text-center">
                <GoogleIcon name="group" filled className="text-[28px] text-primary" />
                <p className="mt-3 max-w-xs text-sm font-medium leading-relaxed text-foreground">
                  Built for Zambian students, job seekers, and small businesses across all 10 provinces.
                </p>
              </div>
              <div className="flex flex-col items-center px-6 py-7 text-center">
                <GoogleIcon name="verified_user" filled className="text-[28px] text-primary" />
                <p className="mt-3 max-w-xs text-sm font-medium leading-relaxed text-foreground">
                  {user
                    ? "Your account is active — drafts and NRC details stay saved privately."
                    : "Free to write, preview, and download A4 PDFs — no login required. Sign in optionally to save drafts."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 border-b border-border/70 pb-8 sm:grid-cols-3">
            <div className="border-l border-border pl-4">
              <div className="flex items-center gap-2">
                <GoogleIcon name="check_circle" filled className="text-[18px] text-primary" />
                <h3 className="font-display text-base font-bold tracking-tight text-foreground">
                  Follow Zambian formats
                </h3>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                HELSB, HR &amp; ZRA standards
              </p>
            </div>
            <div className="border-l border-border pl-4">
              <div className="flex items-center gap-2">
                <GoogleIcon name="bolt" filled className="text-[18px] text-primary" />
                <h3 className="font-display text-base font-bold tracking-tight text-foreground">
                  Get clear, formal results
                </h3>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Ready for A4 PDF &amp; WhatsApp
              </p>
            </div>
            <div className="border-l border-border pl-4">
              <div className="flex items-center gap-2">
                <GoogleIcon name="schedule" filled className="text-[18px] text-primary" />
                <h3 className="font-display text-base font-bold tracking-tight text-foreground">
                  Save time on letters
                </h3>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Finish in just a few questions
              </p>
            </div>
          </div>
        </section>

        {/* See How It Works — Layered Prompt & Output Card */}
        <section className="mx-auto mt-16 max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
            See how it works
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Get inspired by these sample Zambian letter prompts:
          </p>

          <div className="mt-8">
            <div className="relative z-10 mx-auto -mb-6 max-w-md rounded-[12px] border border-border bg-card px-6 py-4 text-center shadow-soft">
              <p className="text-sm font-medium leading-snug text-foreground sm:text-base">
                {activeSample.prompt}
              </p>
            </div>

            <div className="rounded-[14px] border border-border bg-card px-6 pb-8 pt-12 text-left shadow-soft sm:px-10">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[8px] bg-secondary text-primary">
                  <GoogleIcon name="auto_awesome" filled className="text-[20px]" />
                </span>
                <p className="text-sm leading-[1.7] text-foreground/90 sm:text-[15px]">
                  {activeSample.output}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Sample prompts">
              {HOW_IT_WORKS_SAMPLES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={sampleSlide === idx}
                  aria-label={`Sample ${idx + 1}`}
                  onClick={() => setSampleSlide(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    sampleSlide === idx
                      ? "w-7 bg-primary"
                      : "w-2.5 bg-border hover:bg-primary/40"
                  }`}
                />
              ))}
            </div>

            <div className="mt-6">
              <Button
                onClick={() => {
                  setNeed(activeSample.prompt);
                  inputRef.current?.focus();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="h-11 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
              >
                Try AI Letter Writer
              </Button>
            </div>
          </div>
        </section>

        {/* Popular Document Types Grid */}
        <section className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-primary">Most used</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Popular in Zambia
              </h2>
            </div>
            <button
              type="button"
              onClick={openPicker}
              className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
            >
              Browse all types →
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
            {DOC_TYPES.filter((d) => d.popular).map((d) => (
              <button
                key={d.id}
                onClick={() => startCreate(`/create/${d.id}`)}
                className="group relative overflow-hidden rounded-[12px] border border-border bg-card p-5 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98]"
              >
                <DocIcon id={d.id} className="size-11" />
                <span className="mt-3.5 block font-display text-base font-bold tracking-tight text-foreground">
                  {d.title}
                </span>
                <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>{d.short}</span>
                  <GoogleIcon
                    name="arrow_forward"
                    className="text-[16px] text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
              </button>
            ))}
            <button
              onClick={() => navigate("/image-to-text")}
              className="group relative overflow-hidden rounded-[12px] border border-border bg-card p-5 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98]"
            >
              <span className="grid size-11 place-items-center rounded-[10px] bg-secondary text-primary">
                <GoogleIcon name="document_scanner" className="text-[22px]" />
              </span>
              <span className="mt-3.5 block font-display text-base font-bold tracking-tight text-foreground">
                Image to Text
              </span>
              <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>Extract text from images</span>
                <GoogleIcon
                  name="arrow_forward"
                  className="text-[16px] text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </span>
            </button>
          </div>
        </section>

        {/* Soft Mint-Sage 3-Step Workflow Cards */}
        <section className="mt-16">
          <div className="grid gap-4 md:grid-cols-3">
            {WORKFLOW_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex min-h-[175px] flex-col justify-between rounded-[12px] bg-secondary/75 p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-foreground">
                    {card.title}
                  </h3>
                  <GoogleIcon name={card.icon} className="mt-0.5 text-[22px] text-primary" />
                </div>
                <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* The AI Letter Generator for Everyone */}
        <section className="mt-16">
          <h2
            className="mx-auto max-w-xl text-center font-display text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl"
            style={{ textWrap: "balance" }}
          >
            The AI letter generator for everyone
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {AUDIENCE_CARDS.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => startCreate(`/create/${card.typeId}`)}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-border bg-card text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper"
              >
                <div className="bg-secondary/75 p-6">
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.desc}
                  </p>
                </div>
                <div className="flex flex-1 flex-col justify-between bg-card p-6">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-secondary text-primary">
                      <GoogleIcon name={card.icon} filled className="text-[20px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-doc text-xs font-bold text-foreground">
                        {card.sampleTitle}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {card.sampleLine}
                      </p>
                    </div>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Create now <GoogleIcon name="arrow_forward" className="text-[15px] transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Why Use Zalemba's AI Letter Writer? */}
        <section id="why-zalemba" className="mx-auto mt-16 max-w-4xl">
          <h2
            className="mx-auto max-w-lg text-center font-display text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl"
            style={{ textWrap: "balance" }}
          >
            Why use Zalemba&apos;s AI letter writer?
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {WHY_USE_ITEMS.map((item) => (
              <div key={item.title} className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <GoogleIcon name={item.icon} filled className="text-[20px] text-primary" />
                  <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Frequently Asked Questions (Inspired by Reference FAQ Accordion) */}
        <section id="faq" className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center font-display text-2xl font-extrabold tracking-[-0.025em] text-foreground sm:text-3xl">
            Frequently asked questions
          </h2>

          <div className="mt-6 divide-y divide-border/80 border-y border-border/80">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition hover:text-primary"
                  >
                    <span className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                      {item.q}
                    </span>
                    <GoogleIcon
                      name="expand_more"
                      className={`text-[22px] text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer
        onFocusComposer={() => inputRef.current?.focus()}
        onOpenPicker={openPicker}
      />

      {finder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setFinder(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="doc-picker-title"
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[18px] border border-border bg-hero p-5 shadow-paper sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="doc-picker-title" className="font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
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
                <GoogleIcon name="close" className="text-[22px]" />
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
                    className={`group relative overflow-hidden rounded-[12px] border bg-card p-4 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98] sm:p-5 ${
                      isBest ? "border-primary ring-2 ring-primary/20" : "border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <DocIcon id={d.id} className="size-11" />
                      {isBest && (
                        <span className="text-[11px] font-semibold text-primary whitespace-nowrap">
                          Best match
                        </span>
                      )}
                    </div>
                    <span className="mt-3.5 block font-display text-base font-bold tracking-tight text-foreground">
                      {d.title}
                    </span>
                    <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span>{d.short}</span>
                      <GoogleIcon
                        name="arrow_forward"
                        className="text-[16px] shrink-0 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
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
                className={`group relative overflow-hidden rounded-[12px] border bg-card p-4 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-paper active:scale-[0.98] sm:p-5 ${
                  recommendedType === "image-to-text"
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="grid size-11 place-items-center rounded-[10px] bg-secondary text-primary">
                    <GoogleIcon name="document_scanner" className="text-[22px]" />
                  </span>
                  {recommendedType === "image-to-text" && (
                    <span className="text-[11px] font-semibold text-primary whitespace-nowrap">
                      Best match
                    </span>
                  )}
                </div>
                <span className="mt-3.5 block font-display text-base font-bold tracking-tight text-foreground">
                  Image to Text
                </span>
                <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>Extract text from images</span>
                  <GoogleIcon
                    name="arrow_forward"
                    className="text-[16px] shrink-0 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFinder(false)}
              className="mt-5 w-full rounded-[10px] border border-border bg-card py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary/70"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
