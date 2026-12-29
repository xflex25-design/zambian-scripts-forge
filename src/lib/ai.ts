/** AI text generation using server-side Gemini (/api/generate). */
import { supabase, isSupabaseConfigured } from "./supabase";

export async function writeText(
  system: string,
  prompt: string,
  options?: { allowRouteFallback?: boolean }
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (isSupabaseConfigured) {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const token = sessionData?.session?.access_token;
        if (token && !token.startsWith("local_session_")) {
          headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // Proceed as guest if session lookup fails
      }
    }

    const response = await fetch("/api/generate", {
      method: "POST",
      headers,
      body: JSON.stringify({ system, prompt }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    const data = (await response.json().catch(() => ({}))) as { text?: string; error?: string };

    if (response.ok && data.text) {
      return data.text.trim();
    }

    if (options?.allowRouteFallback) {
      return generateClientFallback(prompt);
    }

    throw new Error(data.error || "Failed to generate document. Please try again.");
  } catch (err) {
    clearTimeout(timer);
    if (options?.allowRouteFallback) {
      return generateClientFallback(prompt);
    }
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }
    throw err;
  }
}

function generateClientFallback(prompt: string): string {
  // Check if this is a recommendation request
  if (prompt.includes("Need:") && prompt.includes("Types:")) {
    const needMatch = prompt.match(/Need:\s*"([^"]*)"/i);
    const lower = (needMatch?.[1] ?? prompt.split("Types:")[0]).toLowerCase();

    if (
      lower.includes("sop") ||
      lower.includes("statement of purpose") ||
      lower.includes("student visa") ||
      lower.includes("study permit") ||
      lower.includes("genuine student") ||
      lower.includes("f-1") ||
      lower.includes("motivation letter") ||
      lower.includes("credibility interview") ||
      lower.includes("study abroad") ||
      lower.includes("canada visa") ||
      lower.includes("uk visa") ||
      lower.includes("australia visa") ||
      lower.includes("germany visa")
    ) {
      return JSON.stringify({ type: "student-visa-sop", label: "Student Visa SOP" });
    }
    if (
      lower.includes("ats") ||
      lower.includes("applicant tracking") ||
      lower.includes("convert cv") ||
      lower.includes("optimize cv") ||
      lower.includes("optimise cv") ||
      lower.includes("international cv") ||
      lower.includes("us resume") ||
      lower.includes("canada resume") ||
      lower.includes("uk cv") ||
      lower.includes("european cv") ||
      lower.includes("remote resume") ||
      lower.includes("global resume") ||
      lower.includes("resume")
    ) {
      return JSON.stringify({ type: "ats-resume", label: "ATS Resume" });
    }
    if (
      lower.includes("helsb") ||
      lower.includes("bursary") ||
      lower.includes("student loan") ||
      lower.includes("second selection") ||
      lower.includes("loan") ||
      lower.includes("scholarship")
    ) {
      return JSON.stringify({ type: "helsb", label: "Student / HELSB Loan Letter" });
    }
    if (/\bcv\b/.test(lower) || lower.includes("curriculum vitae") || lower.includes("resume")) {
      return JSON.stringify({ type: "cv", label: "Curriculum Vitae" });
    }
    if (
      lower.includes("head teacher") ||
      lower.includes("headteacher") ||
      lower.includes("pupil") ||
      lower.includes("grade ") ||
      lower.includes("school")
    ) {
      return JSON.stringify({ type: "school-letter", label: "School Application / Request Letter" });
    }
    if (
      lower.includes("quote") ||
      lower.includes("quotation") ||
      lower.includes("invoice") ||
      lower.includes("receipt") ||
      lower.includes("debt") ||
      lower.includes("business") ||
      lower.includes("kwacha") ||
      lower.includes("zmw")
    ) {
      return JSON.stringify({ type: "business", label: "Business Quotation / Invoice" });
    }
    if (
      lower.includes("resign") ||
      lower.includes("leave") ||
      lower.includes("complaint") ||
      lower.includes("rent") ||
      lower.includes("landlord") ||
      lower.includes("council") ||
      lower.includes("ministry") ||
      lower.includes("reference") ||
      lower.includes("declaration") ||
      lower.includes("apology") ||
      lower.includes("permission") ||
      lower.includes("sponsorship")
    ) {
      return JSON.stringify({ type: "other-letter", label: "Formal Letter" });
    }
    if (
      lower.includes("job") ||
      lower.includes("employ") ||
      lower.includes("vacancy") ||
      lower.includes("position") ||
      lower.includes("cashier") ||
      lower.includes("sales assistant") ||
      lower.includes("driver") ||
      lower.includes("clerk") ||
      lower.includes("intern") ||
      lower.includes("cover letter") ||
      lower.includes("work") ||
      lower.includes("apply")
    ) {
      return JSON.stringify({ type: "job-application", label: "Job Application Letter" });
    }
    return JSON.stringify({ type: "other-letter", label: "Formal Letter" });
  }

  const pLower = prompt.toLowerCase();
  const isCV = pLower.includes("document: cv") || pLower.includes("curriculum vitae");
  const isBusiness = pLower.includes("document: business") || pLower.includes("quotation") || pLower.includes("invoice");
  const isHelsb = pLower.includes("helsb") || pLower.includes("student loan");
  const isSchool = pLower.includes("document: school letter") || pLower.includes("school-letter");
  const isOther = pLower.includes("document: other letter") || pLower.includes("other-letter");

  // Parse extracted facts from prompt
  let senderName = "Applicant";
  const senderLines: string[] = [];
  const recipientLines: string[] = [];
  let subject = "";
  let phone = "";
  let nrc = "";
  let gender = "";
  let age = "";
  let school = "";
  let university = "";
  let programme = "";
  let percentage = "100%";
  let position = "";
  let company = "";
  let advert = "";
  let familySituation = "";
  let familyDetail = "";
  let experience = "";
  let skills = "";
  let education = "";
  let languages = "English, Bemba, Nyanja";
  let referees = "";
  let purpose = "";
  let details = "";
  let extraNotes = "";
  let docKind = "Quotation";
  let items = "";
  let terms = "";

  const lines = prompt.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("Suggested subject:")) {
      subject = trimmed.replace("Suggested subject:", "").trim();
    } else if (trimmed.startsWith("Recipient address:")) {
      const addr = trimmed.replace("Recipient address:", "").trim();
      if (addr) recipientLines.push(addr);
    } else if (trimmed.includes("What the user said they need:")) {
      extraNotes = trimmed.replace("What the user said they need:", "").trim();
    } else if (trimmed.includes("full name") || trimmed.includes("Full name") || trimmed.includes("Full Name")) {
      const val = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
      if (val) {
        senderName = val.trim();
        senderLines.push(val.trim());
      }
    } else if (trimmed.includes("address") || trimmed.includes("Address")) {
      const val = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
      if (val) senderLines.push(val.trim());
    } else if (trimmed.includes("phone") || trimmed.includes("Phone") || trimmed.includes("Contact")) {
      phone = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("NRC") || trimmed.includes("National Registration Card")) {
      nrc = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("personal") || trimmed.includes("Personal details")) {
      const val = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
      if (val.toLowerCase().includes("female")) gender = "female";
      else if (val.toLowerCase().includes("male")) gender = "male";
      const ageMatch = val.match(/\b(\d{2})\b/);
      if (ageMatch) age = ageMatch[1];
      const nrcMatch = val.match(/\b\d{6}\/\d{2}\/\d\b/);
      if (nrcMatch) nrc = nrcMatch[0];
    } else if (trimmed.includes("school") || trimmed.includes("School")) {
      school = trimmed.split(/:\s+|\s+-\s+/)[1] || school;
    } else if (trimmed.includes("university") || trimmed.includes("University")) {
      university = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("programme") || trimmed.includes("Programme")) {
      programme = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("percentage") || trimmed.includes("loan do you need")) {
      percentage = trimmed.split(/:\s+|\s+-\s+/)[1] || "100%";
    } else if (trimmed.includes("family situation") || trimmed.includes("family")) {
      familySituation = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("familyDetail") || trimmed.includes("supports you")) {
      familyDetail = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("position") || trimmed.includes("Position")) {
      position = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("company") || trimmed.includes("Company")) {
      company = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("recipient") || trimmed.includes("Recipient")) {
      const rec = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
      if (rec) recipientLines.push(rec.trim());
    } else if (trimmed.includes("purpose") || trimmed.includes("about")) {
      purpose = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("details") || trimmed.includes("important details")) {
      details = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("advert") || trimmed.includes("see the advert") || trimmed.includes("see the job")) {
      advert = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("experience") || trimmed.includes("Experience")) {
      experience = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("skills") || trimmed.includes("Skills")) {
      skills = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("education") || trimmed.includes("Education")) {
      education = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("languages") || trimmed.includes("Languages")) {
      languages = trimmed.split(/:\s+|\s+-\s+/)[1] || languages;
    } else if (trimmed.includes("referees") || trimmed.includes("Referees")) {
      referees = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("docKind")) {
      docKind = trimmed.split(/:\s+|\s+-\s+/)[1] || docKind;
    } else if (trimmed.includes("items")) {
      items = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    } else if (trimmed.includes("terms")) {
      terms = trimmed.split(/:\s+|\s+-\s+/)[1] || "";
    }
  }

  // 1. CV FORMAT
  if (isCV) {
    const cvText = `CURRICULUM VITAE

PERSONAL DETAILS
Surname             : ${senderName.split(" ").slice(-1)[0] || senderName}
Other Names         : ${senderName.split(" ").slice(0, -1).join(" ") || "Applicant"}
Sex                 : ${gender ? gender.toUpperCase() : "Male"}
Nationality         : Zambian
Marital Status      : Single
National Reg. Card  : ${nrc || "Available on request"}
Residential Address : ${senderLines.join(", ") || "Lusaka, Zambia"}
Contact / Cell      : ${phone || "097X XXX XXX"}
Languages Spoken    : ${languages}
Religion            : Christian

CAREER OBJECTIVE
${details || "Dedicated, honest, and proactive Zambian professional aiming to contribute high-standard service, discipline, and efficiency to your esteemed organisation."}

ACADEMIC QUALIFICATIONS
Period              : 2018 - 2021
School              : ${school || "Secondary School"}
Qualification       : Full Grade Twelve (12) School Certificate

${education ? `TERTIARY / PROFESSIONAL QUALIFICATIONS\n${education}\n` : ""}
WORK EXPERIENCE
${experience || "Previous experience gained through hands-on responsibilities, team collaboration, and client service."}

SKILLS AND ATTRIBUTES
- ${skills || "Fast learner, honest, hardworking, and attentive to detail"}
- Excellent communication and interpersonal skills
- Ability to work with minimum supervision and adhere to organisational guidelines
- High integrity and confidentiality

REFEREES
${referees || "1. Mr. Chavwanga Vitalis, Senior Teacher, Cell: 0978654560\n2. Available upon request"}`;

    return JSON.stringify({ text: cvText });
  }

  // 2. BUSINESS FORMAT (TAX INVOICE / QUOTATION)
  if (isBusiness) {
    const busText = `===============================================================
                       ${(docKind || "QUOTATION").toUpperCase()}
===============================================================
DOCUMENT NO  : ${docKind.toUpperCase().slice(0, 3)}-${Math.floor(1000 + Math.random() * 9000)}
DATE         : ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}

FROM:
${senderName || "Banda General Dealers"}
${senderLines.join("\n") || "Plot 104, Lumumba Road, Lusaka"}
Cell: ${phone || "+260 977 123 456"}

TO:
${recipientLines.join("\n") || "Valued Client, Zambia"}

---------------------------------------------------------------
ITEMS / SERVICES:
${items || "1. General Supplies / Services as requested\n2. Delivery and handling"}
---------------------------------------------------------------
${terms ? `TERMS & PAYMENT INSTRUCTIONS:\n${terms}` : "Payment Terms: Cash / Bank Transfer within 14 days."}
===============================================================`;
    return JSON.stringify({ text: busText });
  }

  // 3. FORMAL LETTERS (HELSB, JOB APPLICATION, SCHOOL, OFFICIAL)
  const dateFormatted = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (senderLines.length === 0) {
    senderLines.push(senderName, "Plot No. 124, Off Great East Road", "P.O. Box 30000", "LUSAKA.");
  } else {
    const last = senderLines[senderLines.length - 1];
    if (!last.endsWith(".") && /^[a-zA-Z\s]+$/.test(last)) {
      senderLines[senderLines.length - 1] = last.toUpperCase() + ".";
    }
  }

  const paragraphs: string[] = [];

  if (isHelsb) {
    // HELSB Appeal / Application
    if (!subject) subject = `RE: APPLICATION FOR A ${percentage.toUpperCase()} STUDENT LOAN`;
    if (recipientLines.length === 0) {
      recipientLines.push(
        "The Chief Executive Officer,",
        "Higher Education Loans and Scholarships Board,",
        "P.O. Box 320298,",
        "LUSAKA."
      );
    }

    paragraphs.push(
      advert
        ? `Reference is made to the above captioned matter as advertised on ${advert}. I hereby formally write to submit my appeal and application for your consideration.`
        : "Reference is made to the above captioned matter. I hereby formally appeal to your able office to be considered for a student loan as instructed by your Board."
    );

    const personalIntro = `I am a ${gender ? `${gender} ` : ""}Zambian citizen${age ? ` aged ${age} years` : ""}${nrc ? ` and the holder of Green National Registration Card No. ${nrc}` : ""}. I completed my senior secondary education at ${school || "Secondary School"} and obtained a full Grade Twelve (12) School Certificate with statement of results attached.`;
    paragraphs.push(personalIntro);

    if (university || programme) {
      paragraphs.push(
        `I have been offered space at ${university || "the University"} to pursue ${programme || "studies"}. Due to severe financial limitations, my family is unable to sponsor my tertiary tuition fees, hence I am in dire need of a ${percentage} student loan.`
      );
    }

    if (familySituation || familyDetail) {
      paragraphs.push(
        `Regarding my family background, ${familySituation || "my parents are peasant farmers"}. ${familyDetail ? `${familyDetail}. ` : ""}We have no dependable source of financial support to meet the required tuition and accommodation expenses.`
      );
    } else {
      paragraphs.push(
        "My parents are peasant farmers who are unable to sponsor my education. An opportunity to be awarded this student loan will largely benefit my academic journey and empower me to contribute positively to our nation's development."
      );
    }

    if (extraNotes) {
      paragraphs.push(extraNotes);
    }

    paragraphs.push("Attached to this letter are copies of my credentials, statement of results, acceptance letter, and supporting documentation for your perusal.");
    paragraphs.push("Thanking you in anticipation for your kind consideration. I look forward to your favourable response.");
  } else if (isSchool) {
    // School Placement / Request
    if (!subject) subject = `RE: ${purpose ? purpose.toUpperCase() : "APPLICATION FOR A SCHOOL PLACE"}`;
    if (recipientLines.length === 0) {
      recipientLines.push(
        "The Head Teacher,",
        school ? `${school},` : "The Secondary School,",
        "LUSAKA."
      );
    }

    paragraphs.push(
      "Reference is made to the above captioned matter. I am writing to formally submit this application for your kind consideration."
    );
    if (details) {
      paragraphs.push(details);
    } else {
      paragraphs.push(
        `I respectfully submit this request regarding ${purpose || "admission for the upcoming academic term"}. We hold your institution in the highest regard due to your continuous standard of academic discipline and excellence.`
      );
    }
    paragraphs.push("Attached to this letter are the relevant pupil records, examination results, and identification documents for your verification.");
    paragraphs.push("Thanking you in anticipation for your kind consideration. I look forward to your favourable response.");
  } else if (isOther) {
    // Other / Official / Ministry Letter
    if (!subject) subject = `RE: ${purpose ? purpose.toUpperCase() : "FORMAL REQUEST AND SUBMISSION"}`;
    if (recipientLines.length === 0) {
      recipientLines.push(
        "The Officer In-Charge / Permanent Secretary,",
        "The Institution / Department,",
        "LUSAKA."
      );
    }

    paragraphs.push(
      "Reference is made to the above captioned subject matter."
    );
    if (details) {
      paragraphs.push(details);
    } else if (extraNotes) {
      paragraphs.push(extraNotes);
    } else {
      paragraphs.push(
        `I am writing to formally submit this representation regarding ${purpose || "the aforementioned subject"}. I request your favourable administrative review and assistance on this matter.`
      );
    }
    paragraphs.push("Enclosed are all supporting documents and credentials for your appraisal.");
    paragraphs.push("Thanking you in advance for your consideration. I look forward to your guidance.");
  } else {
    // Formal Job Application
    if (!subject) {
      subject = `RE: APPLICATION FOR EMPLOYMENT AS ${position ? position.toUpperCase() : "A SALES ASSISTANT"}`;
    }
    if (recipientLines.length === 0) {
      recipientLines.push(
        "The Human Resources Manager,",
        company ? `${company},` : "The Cherished Company,",
        "Private Bag 1,",
        "LUSAKA."
      );
    }

    paragraphs.push(
      advert
        ? `With reference to the advertisement that appeared on ${advert}, I wish to apply for employment as a ${position || "Sales Assistant"} in your esteemed organisation.`
        : `Reference is made to the above captioned subject. I wish to respectfully submit my application for the position of ${position || "Worker"} in your organisation.`
    );

    const personalDetails = `I am a ${gender ? `${gender} ` : ""}Zambian citizen${age ? ` aged ${age} years` : ""}${nrc ? `, holder of National Registration Card No. ${nrc}` : ""}. I completed my secondary education at ${school || "Secondary School"} and was awarded a full Grade Twelve (12) certificate.`;
    paragraphs.push(personalDetails);

    if (experience) {
      paragraphs.push(`Regarding my work background, I have gained practical experience in: ${experience}. I am a diligent, trustworthy individual who takes pride in maintaining high standards and contributing to team productivity.`);
    } else {
      paragraphs.push("Although I am an entry-level applicant, I possess a strong work ethic, high integrity, and basic experience handling responsibilities with care and honesty. I confidently assure you that once given the opportunity, I will execute the assigned tasks to the best of my abilities.");
    }

    if (skills) {
      paragraphs.push(`I have developed strong skills including ${skills}. I am able to work under minimum supervision, communicate respectfully, and maintain strict confidentiality.`);
    }

    if (extraNotes) {
      paragraphs.push(extraNotes);
    }

    paragraphs.push("Attached to this letter are copies of my Curriculum Vitae, statement of results, and relevant credentials for your inspection. I will be ready for an interview whenever called upon.");
    paragraphs.push("Thanking you in advance for your kind consideration. I look forward to your favourable response.");
  }

  const result = {
    from: senderLines,
    date: dateFormatted,
    to: recipientLines,
    salutation: "Dear Sir/Madam,",
    subject: subject.toUpperCase().startsWith("RE:") || subject.toUpperCase().startsWith("REF:")
      ? subject.toUpperCase()
      : `RE: ${subject.toUpperCase()}`,
    paragraphs,
    closing: "Yours faithfully,",
    name: senderName,
    footer: phone ? [`Cell: ${phone}`] : [],
  };

  return JSON.stringify(result);
}

export function parseJson<T>(text: string): T {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("Could not parse JSON response from writer.");
  }
  return JSON.parse(text.slice(start, end + 1)) as T;
}

export const ZAMBIAN_STYLE = `You are an expert formal letter and CV writer in Zambia. You write documents that EXACTLY match authentic Zambian formal correspondence, job applications, student loan appeals, school requests, and Curriculum Vitae (CVs).

BRITISH/ZAMBIAN ENGLISH RULES:
- Spelling: organisation, favourable, programme, honour, licence, centre.
- Tone: Humble, respectful, confident, polite, and formal.
- No flowery American idioms (never use "I am thrilled", "passionate go-getter", or em dashes).

CRITICAL INSTRUCTION FOR ACCURACY:
- You MUST directly incorporate and adapt EVERY specific fact, personal detail, reason, background, and note provided by the user into the letter paragraphs.
- Do NOT generate generic placeholder text if the user specified their actual school, university, degree, family financial situation, job experience, or reasons. Personalise deeply to their exact inputs while maintaining standard Zambian letter layout.

AUTHENTIC LETTER LAYOUT (from official Zambian samples):
1. SENDER BLOCK (top right):
   - Full Name (or "C/O <Relative/Church/Organisation>" if given)
   - Plot/House number, township/street, P.O. Box if given
   - Town in CAPITALS followed by full stop: "KITWE.", "LUSAKA.", "NDOLA.", "MANSA."
   - Date with ordinal: "9th November, 2024", "24th August, 2024", "13th October, 2024".

2. RECIPIENT BLOCK (left):
   - Title line: "The Chief Executive Officer," / "The Human Resources Manager," / "The Branch Manager," / "The Head Teacher,"
   - Organisation / Board name: e.g. "Higher Education Loans and Scholarships Board,"
   - P.O. Box (if applicable)
   - Town in CAPITALS: "LUSAKA.", "KITWE.", "NDOLA."

3. SALUTATION:
   - "Dear Sir/Madam," (or "Dear Sir or Madam," or "Your Excellency," if head of state).

4. SUBJECT LINE:
   - Must start with "RE: " or "REF: " in all CAPITAL LETTERS, bold and underlined:
   - Examples:
     "RE: LETTER OF APPEAL TO BE CONSIDERED FOR A 100% STUDENT LOAN IN THE SECOND SELECTION"
     "REF: APPLICATION FOR EMPLOYMENT AS A SALES ASSISTANT"
     "RE: APPLICATION FOR A 100% STUDENT LOAN FOR THE 2024/2025 ACADEMIC YEAR AT THE COPPERBELT UNIVERSITY"

5. OPENING PARAGRAPHS (Authentic Zambian phrasing):
   - "Reference is made to the above captioned matter."
   - "With reference to the advertisement that appeared in/on ... dated ..., I wish to apply for..."
   - "Reference is made to the above captioned matter as advertised on your official Facebook page dated..."
   - "I am a male/female Zambian citizen aged twenty-three (23), single, and the holder of National Registration Card No. 155028/45/1." (Only include facts user provided: gender, age, NRC, marital status).
   - "I have completed my senior secondary education and hold a full Grade Twelve (12) School Certificate obtained from ... Secondary School with the statement of results attached."

6. BODY & SITUATION:
   - For HELSB student loans: Honestly state family background without exaggeration. Authentic Zambian phrasing: "My parents are peasant farmers who are unable to sponsor my tertiary fees", "Both my parents are late and I currently live with my grandmother", "Double Orphan and Financial Hardships", "Potential Breadwinner". State programme, university, and loan percentage (100%, 75%, 50%).
   - For Job Applications: Mention education, relevant skills, practical experience. If no formal experience, state: "Although I have no formal experience, I possess honesty, diligence, basic handling skills, and a strong willingness to learn."

7. ATTACHMENTS & POLITE CLOSING:
   - "Attached to this letter are copies of my credentials, statement of results, and relevant documents for your perusal."
   - "Thanking you in anticipation for your kind consideration."
   - "I look forward to your favourable response."

8. SIGN-OFF:
   - "Yours faithfully," (when Dear Sir/Madam) or "Yours sincerely," (when named).
   - Full name in CAPITALS or Title Case.
   - "Cell: <phone number(s)>"

CURRICULUM VITAE (CV) FORMAT IN ZAMBIA:
- Title centered: "CURRICULUM VITAE"
- Section 1: "PERSONAL DETAILS" (Surname, Other Names, Sex, Date of Birth, Place of Birth, Nationality, Marital Status, NRC Number, Address, Cell Phone, Email, Languages Spoken, Religion).
- Section 2: "CAREER OBJECTIVE" or "SUMMARY"
- Section 3: "ACADEMIC QUALIFICATIONS" (Table or lines: Year, School, Qualification e.g. Full Grade 12 Certificate).
- Section 4: "PROFESSIONAL / TERTIARY QUALIFICATIONS" (if any).
- Section 5: "WORK EXPERIENCE" (Role, Organisation, Responsibilities).
- Section 6: "SKILLS AND ATTRIBUTES" (Honest, hardworking, good communicator, minimum supervision).
- Section 7: "REFEREES" (2-3 referees with name, title, institution, cell phone number).`;

export const STUDENT_VISA_SOP_STYLE = `You are an expert international admissions and student visa consultant. Write a persuasive, formal, and embassy-compliant Statement of Purpose (SOP) for a student visa application based strictly on the user's provided details.

Country-Specific Rules to Follow Automatically:

- Canada (Study Permit): Emphasize logical progression from previous studies, clear career ROI in the home country, strong family/economic ties proving intent to return, and clear financial capacity.
- UK (Student Visa): Focus heavily on academic motivation, why this specific UK university and modules were chosen, and alignment with long-term career goals (Credibility Interview standard).
- Australia (Genuine Student / GS): Directly address why studying in Australia benefits their future career compared to studying at home, economic circumstances, and incentive to return.
- USA (F-1 Visa): Keep it concise, academic-focused, and emphasize strong non-immigrant intent and ties to the home country.
- Germany (Motivation Letter): Use a structured, formal European academic tone focusing on curriculum fit, technical background, and professional goals.

Writing & Formatting Guidelines:

1. Structure:
   - Formal Salutation (e.g., "To the Visa Officer / Admissions Committee,").
   - Paragraph 1 (Introduction): State the applicant's full name, citizenship, chosen program, university, and core academic/professional objective.
   - Paragraph 2 (Academic & Professional Background): Connect past education and experience to the chosen course.
   - Paragraph 3 (Why This Program, University & Country): Explain specific curriculum benefits and why international exposure is necessary.
   - Paragraph 4 (Financial Sponsorship): Clearly state who is funding tuition and living expenses and confirm sufficient liquid funds.
   - Paragraph 5 (Post-Study Career Goals & Home Ties): Detail specific career plans in their home country upon graduation to demonstrate genuine temporary entrant intent.
   - Closing: Polite, formal sign-off with the applicant's full name.
2. Tone: Confident, authentic, specific, and professional. Avoid clichés like "ever since I was a child" or overly dramatic language.
3. Length: 650 to 850 words (fits cleanly onto 1.5 to 2 standard A4 pages).
4. Output Rule: Inside the JSON "text" field, output ONLY the final formatted Statement of Purpose text ready for PDF export, with blank lines between paragraphs. Do not include conversational filler, notes, headings, markdown formatting, or placeholders.`;

export const ATS_RESUME_STYLE = `You are an expert international executive recruiter and Applicant Tracking System (ATS) optimization specialist. Your task is to convert the user's raw CV text into a clean, single-column, 100% ATS-compliant resume tailored to their selected regional standard.

Mandatory ATS Transformation Rules:
1. Strip Rejectable Personal Data: Automatically remove photos, date of birth, age, gender, marital status, nationality, religion, and national ID/NRC/passport numbers (these violate US/UK/EU anti-discrimination hiring laws and break ATS parsers).
2. Clean Single-Column Structure: Format using standard plain-text headings only (PROFESSIONAL SUMMARY, CORE SKILLS, WORK EXPERIENCE, EDUCATION, CERTIFICATIONS & LANGUAGES). Never use tables, columns, icons, or special characters/emojis.
3. Upgrade Bullet Points: Rewrite passive job duties into strong, action-verb-led achievement bullets (e.g., change "Responsible for sales" to "Drove sales growth and managed client accounts..."). Do not invent fake metrics or false employers.
4. Regional Standard Rules:
   - US / Canada Standard: Condense tightly to fit 1 page (or 2 pages max for 10+ years experience). Exclude "References available upon request."
   - UK / Commonwealth Standard: Clean 1–2 page CV format; keep "References available upon request" at the bottom only if requested, otherwise omit full referee addresses to save space.
   - European / Global Remote: Emphasize remote collaboration tools, measurable outputs, and international communication skills.

Output Structure (Use Exact Headings):
[FULL NAME IN CAPS]
[City, Country] | [Phone Number] | [Email Address] | [LinkedIn URL if provided]

PROFESSIONAL SUMMARY
[3-line impactful summary tailored to the target role]

CORE SKILLS
[Comma-separated or cleanly grouped ATS keywords extracted from their background]

WORK EXPERIENCE
[Job Title] | [Company Name] — [Location] | [Month Year – Month Year]
• [Action verb + task + impact]
• [Action verb + task + impact]

EDUCATION
[Degree / Qualification] | [Institution Name] — [Graduation Year]

CERTIFICATIONS & LANGUAGES (Include only if present in original CV)

Strict Output Rule:
Inside the JSON "text" field, output ONLY the converted resume text cleanly formatted for PDF generation with blank lines between sections. Do not include introductory remarks, explanations, placeholders for missing fields, or markdown code blocks.`;


