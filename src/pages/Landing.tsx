import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { DocIcon } from "@/components/DocIcon";
import { GoogleIcon } from "@/components/GoogleIcon";
import { navigate, useRoute, matchRoute } from "@/lib/router";
import { downloadDocAsTextPdf } from "@/lib/pdf";

export type LandingContent = {
  slug: string;
  docId?: string;
  icon: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  steps?: string[];
  sampleTitle?: string;
  sampleText?: string;
  sections: { heading: string; body: string }[];
  cta: string;
  ctaLink: string;
};

const LANDINGS: Record<string, LandingContent> = {
  "zambian-letter-format": {
    slug: "zambian-letter-format",
    docId: "other-letter",
    icon: "article",
    title: "Zambian Letter Format",
    h1: "Zambian Formal Letter Format & Sample PDF (2026 Guide)",
    metaTitle: "Zambian Formal Letter Format & Sample PDF (2026) | Zalemba",
    metaDescription:
      "Learn the official Zambian formal letter format with step-by-step layout rules and a free downloadable sample PDF for jobs, schools, and offices.",
    intro:
      "Whether you are writing to an employer, a head teacher, a council, or HELSB, formal letters in Zambia follow a clear block-and-header layout. Follow these seven parts below or download the sample PDF.",
    steps: [
      "Sender address and date aligned at the top right (use ordinal dates like 2nd December, 2026).",
      "Recipient title, organisation, and P.O. Box or town aligned on the left below the date.",
      "Salutation ('Dear Sir/Madam,') followed by a bold or underlined 'RE:' subject line in CAPITALS.",
      "Short, respectful body paragraphs explaining who you are, why you are writing, and enclosed documents.",
      "Formal closing ('Yours faithfully,'), signature, printed full name, and cell phone number.",
    ],
    sampleTitle: "Zambian Formal Letter Sample",
    sampleText: `Plot 14, Kabwata Site & Service,
P.O. Box 31022,
LUSAKA.
2nd December, 2026.

The Human Resources Manager,
Lusaka Retail Holdings Ltd,
P.O. Box 30450,
LUSAKA.

Dear Sir/Madam,

RE: APPLICATION FOR EMPLOYMENT AS A SALES ASSISTANT

Reference is made to your advertisement regarding the vacancy for a Sales Assistant in your Lusaka branch. I write to respectfully submit my application for the said position.

I am a Zambian citizen aged twenty-three (23) years, holding a Green National Registration Card No. 247874/77/1 and a full Grade Twelve (12) School Certificate. I have practical experience handling customer inquiries, stock taking, and daily cash reconciliation.

Attached are copies of my Curriculum Vitae, Grade 12 Statement of Results, and NRC for your inspection. I am available for an interview at your earliest convenience.

Thanking you in anticipation of your favourable response.

Yours faithfully,

MWILA BANDA
Cell: 0977 123 456`,
    sections: [
      {
        heading: "Key rules of Zambian letter writing",
        body: "Keep the tone polite, direct, and respectful. Avoid casual openers like 'I hope this finds you well' or 'I am super excited'. Use clear subject lines starting with 'RE:' or 'REF:' so busy administrators see your request immediately.",
      },
      {
        heading: "Should you include your NRC number?",
        body: "Yes, for most Zambian job applications, HELSB appeals, and official submissions, stating your age, nationality, and Green NRC number in the second paragraph is standard practice.",
      },
    ],
    cta: "Generate a Zambian letter now",
    ctaLink: "/create/other-letter",
  },
  "job-application": {
    slug: "job-application",
    docId: "job-application",
    icon: "work",
    title: "Job Application Letter",
    h1: "How to Write a Job Application Letter in Zambia (Sample & PDF)",
    metaTitle: "Job Application Letter Sample Zambia PDF & Format | Zalemba",
    metaDescription:
      "Write a simple job application letter in Zambia in the correct formal format. View a ready-to-use sample, download the PDF, or generate yours free.",
    intro:
      "A well-written job application letter is essential when applying for employment in Zambia. Employers expect your contact details, date, recipient address, a clear RE: subject line, and your phone number.",
    steps: [
      "Top-right sender address with your plot/house number, town, and the full date.",
      "Left-aligned recipient address (e.g., The Human Resources Manager and company town).",
      "Subject line in capital letters: 'RE: APPLICATION FOR EMPLOYMENT AS A [POSITION]'.",
      "Paragraph 1: State the job you are applying for and where you saw the advert.",
      "Paragraph 2–3: Share your Zambian nationality, Grade 12 / college qualification, skills, and attachments.",
      "Close with 'Yours faithfully,', your full name, and active mobile number.",
    ],
    sampleTitle: "Job Application Letter Sample (Zambia)",
    sampleText: `Plot 22, Chilenje South,
LUSAKA.
2nd December, 2026.

The Human Resources Manager,
Shoprite Zambia Ltd,
Cairo Road,
LUSAKA.

Dear Sir/Madam,

RE: APPLICATION FOR EMPLOYMENT AS A CASHIER

With reference to the job notice displayed at your Cairo Road branch, I hereby apply for employment as a Cashier in your esteemed company.

I am a twenty-four-year-old Zambian citizen and holder of National Registration Card No. 231450/10/1. I completed my secondary education at Matero Girls Secondary School and obtained a full Grade Twelve (12) School Certificate with credits in English and Mathematics.

I am honest, quick with figures, polite to customers, and able to operate point-of-sale tills accurately under pressure. Enclosed are copies of my Curriculum Vitae, statement of results, and NRC.

I will be grateful to attend an interview whenever called upon.

Yours faithfully,

CHANDA MULENGA
Cell: 0966 445 210`,
    sections: [
      {
        heading: "Common mistakes to avoid",
        body: "Don't forget to mention where you saw the advert (Facebook, newspaper, or branch notice). Always double-check your mobile number so HR can call you for an interview.",
      },
      {
        heading: "Need to apply without work experience?",
        body: "Focus on your Grade 12 results, character traits (honesty, punctuality, willingness to learn), and any informal work such as helping in a family shop or church/community volunteering.",
      },
    ],
    cta: "Create your job application letter",
    ctaLink: "/create/job-application",
  },
  "application-without-experience": {
    slug: "application-without-experience",
    docId: "job-application",
    icon: "badge",
    title: "Letter Without Experience",
    h1: "How to Write an Application Letter in Zambia Without Experience (PDF)",
    metaTitle: "Application Letter in Zambia Without Experience (PDF) | Zalemba",
    metaDescription:
      "Finished Grade 12 or college with no formal job history? See how to write an application letter in Zambia without experience and download a free sample PDF.",
    intro:
      "Many Grade 12 school leavers and fresh graduates worry about applying for jobs without prior formal work experience. In Zambia, employers still hire first-time applicants when your letter highlights education, honesty, and readiness to learn.",
    steps: [
      "Never write 'I have no experience' — instead emphasise what you can do and your eagerness to learn.",
      "Mention your Grade 12 School Certificate, college certificate, or trade qualification clearly.",
      "Include informal experience such as helping at a family stall, farm, school leadership, or volunteering.",
      "Highlight reliability traits Zambian employers look for: honesty, punctuality, and respect for customers.",
    ],
    sampleTitle: "No-Experience Job Application Sample (Zambia)",
    sampleText: `House No. 48, Ndeke Township,
KITWE.
2nd December, 2026.

The Branch Manager,
Choppies Supermarket,
KITWE.

Dear Sir/Madam,

RE: APPLICATION FOR EMPLOYMENT AS A SHOP ASSISTANT

Following your vacancy announcement for a Shop Assistant, I respectfully wish to apply for the position in your store.

I am a Zambian citizen aged twenty (20) years, holding National Registration Card No. 310294/61/1. I completed Grade Twelve (12) at Kitwe Boys Secondary School in 2025 with a full School Certificate.

Although I am seeking my first formal employment opportunity, I have gained practical experience assisting with stock arrangement, customer service, and cash counting at our family retail shop. I am a fast learner, honest, physically fit, and committed to following company procedures.

Attached are copies of my Grade 12 Statement of Results, Curriculum Vitae, and NRC for your consideration. I am ready for an interview at any time.

Yours faithfully,

KELVIN PHIRI
Cell: 0975 318 904`,
    sections: [
      {
        heading: "What makes a no-experience application stand out?",
        body: "Neat formatting, error-free English, and clear contact details immediately set you apart. Attaching certified copies of your Grade 12 results and NRC shows seriousness.",
      },
      {
        heading: "Should you attach a CV too?",
        body: "Yes. Even as a school leaver, attach a 1-page Zambian CV listing your school subjects, computer or practical skills, languages spoken, and two referees such as your former Head Teacher or pastor.",
      },
    ],
    cta: "Generate a no-experience job letter",
    ctaLink: "/create/job-application",
  },
  "general-worker-letter": {
    slug: "general-worker-letter",
    docId: "job-application",
    icon: "engineering",
    title: "General Worker Letter",
    h1: "Zambian Application Letter as a General Worker — Sample & PDF",
    metaTitle: "Zambian Application Letter as a General Worker (PDF) | Zalemba",
    metaDescription:
      "Simple Zambian application letter sample for a General Worker, cleaner, or handyman role. Copy the text, download PDF, or customise yours in minutes.",
    intro:
      "General worker, cleaner, packer, and site helper applications in Zambia should be brief, respectful, and easy to read. Focus on your physical readiness, reliability, and availability to start immediately.",
    steps: [
      "Keep the letter to one clean page with your residential address and phone number at the top.",
      "Use the exact subject line: 'RE: APPLICATION FOR EMPLOYMENT AS A GENERAL WORKER'.",
      "State your age, Zambian nationality, NRC number, and highest grade completed (Grade 9 or Grade 12).",
      "Mention practical strengths: hardworking, punctual, team player, and safety-conscious.",
    ],
    sampleTitle: "General Worker Application Letter Sample",
    sampleText: `Compound Plot 19, Kanyama,
LUSAKA.
2nd December, 2026.

The Human Resources Officer,
Lusaka Logistics & Warehousing Ltd,
P.O. Box 35100,
LUSAKA.

Dear Sir/Madam,

RE: APPLICATION FOR EMPLOYMENT AS A GENERAL WORKER

I hereby apply for employment as a General Worker in your company as advertised.

I am a Zambian male aged twenty-six (26) years and the holder of Green National Registration Card No. 198442/10/1. I completed my secondary education at Kanyama Secondary School and hold a Grade Twelve (12) Certificate.

I am physically fit, hardworking, honest, and able to carry out loading, cleaning, packing, and general maintenance duties diligently with minimal supervision. I also follow workplace safety rules strictly.

Attached are copies of my NRC and school results. I am ready to start work immediately when called upon.

Yours faithfully,

JOSEPH TEMBO
Cell: 0971 802 441`,
    sections: [
      {
        heading: "Tips for General Worker applications",
        body: "Keep paragraphs short and avoid complex words. Employers hiring general workers care most about reliability, physical fitness, honesty, and a reachable phone number.",
      },
    ],
    cta: "Create a general worker letter",
    ctaLink: "/create/job-application",
  },
  "zambeef-application-letter": {
    slug: "zambeef-application-letter",
    docId: "job-application",
    icon: "storefront",
    title: "Retail & Zambeef Sample",
    h1: "Zambeef & Retail Job Application Letter Sample (Zambia PDF)",
    metaTitle: "Zambeef & Retail Application Letter Sample Zambia PDF | Zalemba",
    metaDescription:
      "Editable Zambian retail and agribusiness job application letter sample suitable for Zambeef, supermarkets, and branch vacancies. Download PDF or customise free.",
    intro:
      "Applying to large Zambian retail and food companies such as Zambeef, Shoprite, or local supermarkets requires standard Zambian formal addressing to the Branch Manager or Human Resources Manager, plus your NRC and Grade 12 details.",
    steps: [
      "Address the letter to 'The Branch Manager' or 'The Human Resources Manager' at the specific town branch.",
      "Cite the date and platform where you saw the retail or sales advert.",
      "Highlight hygiene, customer care, stock handling, and cash accuracy.",
      "Attach certified copies of your CV, Grade 12 results, and Green NRC.",
    ],
    sampleTitle: "Retail / Zambeef Style Application Sample",
    sampleText: `Tea Estate Secondary School,
P.O. Box 730188,
KAWAMBWA.
2nd December, 2026.

The Branch Manager,
Zambeef Plc,
P.O. Box 640022,
MANSA.

Dear Sir/Madam,

RE: APPLICATION FOR EMPLOYMENT AS A SALES ASSISTANT

With reference to your recent job advertisement, I write to formally apply for employment as a Sales Assistant at your Mansa branch.

I am a twenty-five-year-old Zambian citizen and holder of National Registration Card No. 247874/77/1. I completed my secondary education and hold a full Grade Twelve (12) School Certificate.

I possess practical experience in customer care, stock keeping, food hygiene standards, and daily cash reconciliation. I am honest, punctual, and committed to serving customers courteously.

Enclosed are copies of my Curriculum Vitae, statement of results, and NRC. I will be ready for an interview whenever called upon.

Yours faithfully,

NDALIBA STEPHEN
Cell: 0978 654 560`,
    sections: [
      {
        heading: "Customising for any Zambian employer",
        body: "Always replace the sample branch name, town, P.O. Box, and your personal NRC and phone number before printing or submitting in person.",
      },
    ],
    cta: "Customise this letter for your job",
    ctaLink: "/create/job-application",
  },
  helsb: {
    slug: "helsb",
    docId: "helsb",
    icon: "school",
    title: "HELSB Appeal Letter",
    h1: "HELSB Appeal Letter — Sample & Format for Zambia (2026)",
    metaTitle: "Zambian HELSB Appeal Letter Sample & PDF Format | Zalemba",
    metaDescription:
      "Write a HELSB appeal letter for a 100% or 75% student loan in Zambia. View a full sample addressed to HELSB Lusaka, download PDF, or create yours free.",
    intro:
      "The Higher Education Loans and Scholarships Board (HELSB) provides student loans for tuition and upkeep at Zambian public universities. If you were not selected initially or need to appeal in the second selection, a clear letter addressed to the CEO helps present your case.",
    steps: [
      "Address to: The Chief Executive Officer, Higher Education Loans and Scholarships Board, P.O. Box 320298, LUSAKA.",
      "State the exact loan percentage requested in your subject line (100%, 75%, or 50%).",
      "Include your full name, age, Green NRC number, acceptance university (e.g. UNZA, CBU, Mulungushi), and programme.",
      "Explain your family financial situation honestly and list enclosed supporting documents.",
    ],
    sampleTitle: "HELSB 100% Student Loan Appeal Sample",
    sampleText: `C/O Kitwe Baptist Church,
P.O. Box 158,
KITWE.
2nd December, 2026.

The Chief Executive Officer,
Higher Education Loans and Scholarships Board,
P.O. Box 320298,
LUSAKA.

Dear Sir/Madam,

RE: APPEAL TO BE CONSIDERED FOR A 100% STUDENT LOAN IN THE SECOND SELECTION

Reference is made to the above captioned matter. I hereby formally appeal to your able office to be considered for a 100% student loan for the upcoming academic year.

I am a Zambian citizen aged twenty-two (22) years and holder of Green National Registration Card No. 155028/45/1. I have been offered admission at the Copperbelt University to study Bachelor of Science in Economics. However, during the initial selection, my application was unsuccessful.

Both of my parents are peasant farmers in Luapula Province who have no steady financial capacity to cover my tuition and accommodation fees. Being awarded this loan will enable me to complete my university education and contribute to national development.

Attached are copies of my university acceptance letter, Grade 12 Statement of Results, and NRC for your perusal.

Yours faithfully,

MAZIMBA JUSTINE
Cell: 0968 472 808`,
    sections: [
      {
        heading: "Tips for a strong HELSB appeal",
        body: "Be completely honest about your parents' or guardians' situation, as HELSB verifies submitted information. Attach copies of death certificates, disability cards, or proof of low income where applicable.",
      },
    ],
    cta: "Create your HELSB letter now",
    ctaLink: "/create/helsb",
  },
  cv: {
    slug: "cv",
    docId: "cv",
    icon: "description",
    title: "Zambian CV Guide",
    h1: "Zambia CV Format & Generator — Sample & PDF",
    metaTitle: "Zambian CV Generator & Format Sample PDF | Zalemba",
    metaDescription:
      "Create a professional Curriculum Vitae in the standard Zambian CV format. View a complete sample with Personal Details, NRC, Education, and Referees.",
    intro:
      "In Zambia, employers expect a structured CV that clearly lists Personal Details (including NRC number, nationality, and languages spoken), Education Background, Work Experience, Skills, and contactable local Referees.",
    steps: [
      "Start with 'CURRICULUM VITAE' centered at the top.",
      "List Personal Details: Full name, Sex, Date of Birth, Nationality, NRC number, Address, Cell, Email, and Languages.",
      "Add Career Objective, Academic Qualifications (newest first), Work Experience, Skills, and 2–3 Referees.",
    ],
    sampleTitle: "Standard Zambian CV Sample",
    sampleText: `CURRICULUM VITAE

PERSONAL DETAILS
Full Name           : Enock Kalunga Lishomwa
Sex                 : Male
Date of Birth       : 24th April, 1998
Nationality         : Zambian
National Reg. Card  : 163557/81/1
Contact Address     : House No. 14, Riverside, Kitwe
Cell Phone          : +260 974 420 757
Languages Spoken    : English, Bemba, Nyanja

CAREER OBJECTIVE
Trustworthy and hardworking professional seeking to contribute strong customer care and administrative accuracy to your organisation.

EDUCATION BACKGROUND
2018 - 2021 : Kaoma Secondary School — Full Grade 12 School Certificate
2022 - 2023 : Technical & Vocational College — Certificate in Business Studies

WORK EXPERIENCE
2023 - Present : Stores & Accounts Assistant, Lusaka
- Reconciling daily stock records and cash receipts
- Preparing stock summaries and assisting customers

SKILLS
- Customer service and cash handling
- Microsoft Word, Excel, and record keeping

REFEREES
1. Mr. Moses Chika, Senior Officer, Cell: +260 977 123 456
2. Available on request`,
    sections: [
      {
        heading: "No work experience yet?",
        body: "Focus on your education, computer or practical skills, languages spoken, and any volunteer or family shop experience. Write 'Available on request' if you are still confirming referee phone numbers.",
      },
    ],
    cta: "Create your CV now",
    ctaLink: "/create/cv",
  },
  "image-to-text": {
    slug: "image-to-text",
    icon: "document_scanner",
    title: "Image to Text Converter",
    h1: "Image to Text Converter — Extract Text from Photos Free",
    metaTitle: "Image to Text Converter — Free OCR Online | Zalemba",
    metaDescription:
      "Upload a photo of a job advert, notice, or letter and extract its text instantly in your browser. Edit, copy, download, or send directly into Zalemba.",
    intro:
      "Saw a job advert on Facebook, WhatsApp, or a noticeboard? Zalemba's free Image to Text converter extracts the text directly in your browser so you can copy details or generate an application letter immediately.",
    steps: [
      "Upload a clear JPEG, PNG, or WebP screenshot or photo.",
      "Click 'Extract Text' to read all text automatically in your browser.",
      "Review, copy, download, or send the text directly into a Zalemba letter.",
    ],
    sections: [
      {
        heading: "Tips for best extraction accuracy",
        body: "Use bright lighting and hold the camera straight over printed notices. Always review names, P.O. Box numbers, and email addresses after extraction.",
      },
    ],
    cta: "Open Image to Text converter",
    ctaLink: "/image-to-text",
  },
};

export function Landing() {
  const route = useRoute();
  const match = matchRoute("/landing/$slug", route.path);
  const slug = match?.slug ?? "";
  const content = LANDINGS[slug];

  const handleCta = (link: string) => {
    navigate(link);
  };

  const handleCopySample = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Sample copied to clipboard!");
    } catch {
      toast.error("Could not copy sample.");
    }
  };

  const handleDownloadSamplePdf = (text: string, title: string) => {
    try {
      downloadDocAsTextPdf(text, title);
      toast.success("Sample PDF downloaded!");
    } catch {
      toast.error("Could not generate sample PDF.");
    }
  };

  if (!content) {
    return (
      <div className="min-h-screen bg-hero">
        <Header />
        <div className="mx-auto max-w-md px-5 py-20 text-center">
          <h1 className="font-display text-3xl font-bold">Page not found</h1>
          <Button className="mt-6 rounded-[10px] bg-gradient-primary" onClick={() => navigate("/")}>
            Go home
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hero">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-6">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
        >
          <GoogleIcon name="arrow_back" className="text-[18px]" /> Back to home
        </button>

        <article className="mt-6">
          <div className="flex items-center gap-3">
            {content.docId ? (
              <DocIcon id={content.docId} className="size-12" />
            ) : (
              <span className="grid size-12 place-items-center rounded-[10px] bg-secondary text-primary">
                <GoogleIcon name={content.icon} className="text-[24px]" />
              </span>
            )}
            <span className="text-xs font-semibold tracking-wide text-primary">
              Zambian Format Guide &amp; Sample
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {content.h1}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {content.intro}
          </p>

          <div className="mt-7 rounded-[14px] border border-border bg-card p-5 shadow-soft sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-base font-bold text-foreground">{content.title}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Answer a few short questions and download your formatted A4 PDF.
                </p>
              </div>
              <Button
                className="h-11 shrink-0 rounded-[8px] bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary/90"
                onClick={() => handleCta(content.ctaLink)}
              >
                {content.cta} <GoogleIcon name="arrow_forward" className="text-[18px]" />
              </Button>
            </div>
          </div>

          {content.steps && content.steps.length > 0 && (
            <section className="mt-10 rounded-[12px] bg-secondary/70 p-6">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground">
                Step-by-step format checklist
              </h2>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/90">
                {content.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {content.sampleText && (
            <section className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  {content.sampleTitle || "Sample Letter"}
                </h2>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-[8px] gap-1.5 text-xs"
                    onClick={() => handleCopySample(content.sampleText!)}
                  >
                    <GoogleIcon name="content_copy" className="text-[15px]" /> Copy sample
                  </Button>
                  <Button
                    size="sm"
                    className="rounded-[8px] bg-primary text-primary-foreground gap-1.5 text-xs font-semibold"
                    onClick={() => handleDownloadSamplePdf(content.sampleText!, content.sampleTitle || content.title)}
                  >
                    <GoogleIcon name="download" className="text-[15px]" /> Download Sample PDF
                  </Button>
                </div>
              </div>

              <div className="mt-4 rounded-[12px] border border-border bg-paper p-6 font-doc text-sm leading-relaxed text-paper-ink shadow-soft whitespace-pre-wrap select-text sm:p-8">
                {content.sampleText}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                Note: Names, NRC numbers, phone numbers, and recipient details in this sample are fictional illustrative examples only—replace them with your own details before sending. Zalemba (operated by ZEDBUTE TECH SERVICES) is an independent tool and is not affiliated with any named employer or institution.
              </p>
            </section>
          )}

          {content.sections.map((s, i) => (
            <section key={i} className="mt-9">
              <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                {s.heading}
              </h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}

          <div className="mt-10 rounded-[12px] bg-secondary/75 p-6">
            <p className="flex items-center gap-2 font-display text-base font-bold text-foreground">
              <GoogleIcon name="check_circle" filled className="text-[20px] text-primary" />
              <span>{content.cta}</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Customise this format with your own details and export as a clean A4 PDF.
            </p>
            <Button
              className="mt-4 rounded-[8px] bg-primary px-5 text-sm font-semibold text-primary-foreground"
              onClick={() => handleCta(content.ctaLink)}
            >
              Get started <GoogleIcon name="arrow_forward" className="text-[17px]" />
            </Button>
          </div>

          <section className="mt-12 border-t border-border/70 pt-8">
            <h2 className="font-display text-base font-bold text-foreground">
              More Zambian letter &amp; CV guides
            </h2>
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              {Object.values(LANDINGS)
                .filter((l) => l.slug !== slug)
                .map((l) => (
                  <a
                    key={l.slug}
                    href={`/landing/${l.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/landing/${l.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition hover:border-primary/45 hover:text-primary"
                  >
                    <GoogleIcon name={l.icon} className="text-[16px] text-primary" />
                    <span>{l.title}</span>
                  </a>
                ))}
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export { LANDINGS };
