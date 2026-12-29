import { DOC_TYPES, getDocType, zambianDate, type ZDoc, type Answers } from "./documents";
import { writeText, parseJson, ZAMBIAN_STYLE, STUDENT_VISA_SOP_STYLE, ATS_RESUME_STYLE } from "./ai";

const JSON_SHAPE = `Return ONLY JSON with this exact shape:
{"from":[sender address lines],"date":"string","to":[recipient lines],"salutation":"string","subject":"string","paragraphs":["..."],"closing":"string","name":"string","footer":["Cell: ..."]}`;
const FREE_SHAPE = `Return ONLY JSON: {"text":"the full document as plain text with line breaks"}`;
const SOP_SHAPE = `Return ONLY JSON: {"text":"the final formatted Statement of Purpose text ready for PDF export, with blank lines (\\n\\n) between paragraphs, 650 to 850 words, and zero filler, notes, or placeholders"}`;
const ATS_SHAPE = `Return ONLY JSON: {"text":"the converted ATS-compliant resume text ready for PDF export, using exact plain-text headings and blank lines (\\n\\n) between sections, with zero introductory remarks, explanations, markdown syntax, code blocks, or placeholders"}`;

function normalise(raw: Partial<ZDoc>): ZDoc {
  return {
    from: raw.from ?? [],
    date: raw.date ?? "",
    to: raw.to ?? [],
    salutation: raw.salutation ?? "",
    subject: raw.subject ?? "",
    paragraphs: raw.paragraphs ?? [],
    closing: raw.closing ?? "",
    name: raw.name ?? "",
    footer: raw.footer ?? [],
    ...(raw.text ? { text: raw.text } : {}),
  };
}

export async function generateDocument(type: string, answers: Answers, note?: string): Promise<ZDoc> {
  const t = getDocType(type);
  if (!t) throw new Error("Unknown document type");
  const isSop = type === "student-visa-sop";
  const isAts = type === "ats-resume";
  const facts = t.questions
    .filter((q) => answers[q.id]?.trim() && answers[q.id]?.trim().toLowerCase() !== "skip")
    .map((q) => `- ${q.question} ${answers[q.id]}`)
    .join("\n");
  const prompt = isSop
    ? `Document: ${t.title}
${answers.country ? `Target Country: ${answers.country}` : ""}
${note ? `Additional user request: ${note}` : ""}
Applicant details (use strictly these facts — do not invent details or insert placeholders):
${facts}

${t.instructions}
${SOP_SHAPE}`
    : isAts
    ? `Document: ${t.title}
Selected Regional Standard: ${answers.region || "US / Canada"}
${answers.targetRole?.trim() && answers.targetRole.trim().toLowerCase() !== "skip" ? `Target Role / Industry: ${answers.targetRole.trim()}` : ""}
${answers.region === "UK / Commonwealth" ? `References line requested: ${answers.includeRefs?.startsWith("Yes") ? "YES — include 'References available upon request' at the bottom." : "NO — omit references."}` : "References rule: EXCLUDE 'References available upon request' and referee contact details."}
${note ? `Additional user request: ${note}` : ""}
Raw CV text to convert:
${answers.rawCv || ""}

${t.instructions}
${ATS_SHAPE}`
    : `Document: ${t.title}
Today's date: ${zambianDate()}
Suggested subject: ${t.subject(answers)}
${t.defaultTo ? `Recipient address: ${t.defaultTo.join(" ")}` : ""}
${note ? `What the user said they need: ${note}` : ""}
Facts from the user:
${facts}

${t.instructions}
${t.kind === "letter" ? JSON_SHAPE : FREE_SHAPE}`;
  const systemPrompt = isSop ? STUDENT_VISA_SOP_STYLE : isAts ? ATS_RESUME_STYLE : ZAMBIAN_STYLE;
  const text = await writeText(systemPrompt, prompt);
  return normalise(parseJson<Partial<ZDoc>>(text));
}

export async function improveDocument(doc: ZDoc, instruction: string, type?: string): Promise<ZDoc> {
  const isSop = type === "student-visa-sop";
  const isAts = type === "ats-resume";
  const isFree = !!doc.text;
  const prompt = isSop
    ? `Revise this Statement of Purpose: ${instruction}.
Keep every applicant fact strictly unchanged (names, citizenship, university, programme, grades, dates, employers, sponsor details, amounts, home ties). Preserve the required embassy-compliant structure, country-specific rules, formal tone, and 650 to 850 word length. Avoid clichés.
Document JSON:
${JSON.stringify(doc)}
${SOP_SHAPE}`
    : isAts
    ? `Revise this ATS-compliant resume: ${instruction}.
Keep every personal fact, employer, date, degree, and credential strictly accurate—do not invent fake metrics or false employers. Keep rejectable personal data stripped (no photo, DOB, age, gender, marital status, nationality, religion, NRC/passport numbers). Preserve the single-column plain-text headings and strict ATS formatting.
Document JSON:
${JSON.stringify(doc)}
${ATS_SHAPE}`
    : `Rewrite this document: ${instruction}.
Keep every personal fact exactly the same (names, addresses, dates, numbers, NRC, employers, qualifications, amounts). Keep the Zambian layout.
Document JSON:
${JSON.stringify(doc)}
${isFree ? FREE_SHAPE : JSON_SHAPE}`;
  const systemPrompt = isSop ? STUDENT_VISA_SOP_STYLE : isAts ? ATS_RESUME_STYLE : ZAMBIAN_STYLE;
  const text = await writeText(systemPrompt, prompt);
  return normalise(parseJson<Partial<ZDoc>>(text));
}

export async function recommendDocument(need: string): Promise<{ type: string; label: string }> {
  const list = DOC_TYPES.map((d) => `${d.id}: ${d.title} (${d.short})`).join("\n");
  const text = await writeText(
    "You match a person's need to the best document type. Reply with JSON only.",
    `Need: "${need}"\nTypes:\n${list}\nReturn {"type":"<id>","label":"short friendly name of the exact document e.g. Request Letter"}`,
    { allowRouteFallback: true },
  );
  const r = parseJson<{ type: string; label: string }>(text);
  return { type: getDocType(r.type) ? r.type : "other-letter", label: r.label || "Letter" };
}
