import type { Post } from "@/lib/posts";

const EEOC = "https://www.eeoc.gov/foia/eeoc-informal-discussion-letter-128";
const EQUALITY_ACT = "https://www.legislation.gov.uk/ukpga/2010/15/section/4";
const EUROPASS = "https://europass.europa.eu/en/create-europass-cv";

const post: Post = {
  slug: "cv-vs-resume",
  title: "CV vs resume: what's the difference, country by country",
  description:
    "What \"CV\" and \"resume\" mean in the US, the UK, France, Germany, Switzerland and the rest of Europe, what to include in each (photo, date of birth, length), and how to convert one into the other.",
  date: "2026-12-09",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "In the US and Canada, a resume is the short document (one or two pages) you send for most jobs, and a CV is a long, complete record used mainly in academia, research and medicine. In the UK, Ireland and most of Europe, \"CV\" simply means what Americans call a resume: a short, tailored summary of your experience. So a job ad in London asking for a CV and one in New York asking for a resume want roughly the same thing.",
        "What really changes between countries is not the name but the details: length, whether to include a photo or a date of birth, spelling, date formats and how formal the layout is. When in doubt, follow the job ad, then local convention.",
      ],
    },
    {
      heading: "What the two words mean",
      blocks: [],
      subsections: [
        {
          heading: "Resume (US and Canada)",
          blocks: [
            "From the French \"résumé\", a summary. One page for early-career candidates, two for experienced ones. It is tailored to each job, focused on results, and leaves out personal details beyond contact information.",
          ],
        },
        {
          heading: "Curriculum vitae (everywhere, two meanings)",
          blocks: [
            "Latin for \"course of life\". Outside North America it is the everyday word for a job application document, usually one or two pages, as in our guide to [how long a CV should be](/blog/how-long-should-a-cv-be).",
            "In academia, research and medicine, in every country, it also names the long version: every publication, grant, conference talk, teaching role and award, with no page limit. A US professor's CV can run to dozens of pages. If you are applying for a lecturer, postdoc or research job, this is the document they want.",
          ],
        },
      ],
    },
    {
      heading: "Country by country",
      blocks: [
        "These are common conventions, not laws. Employers within a country vary, and international companies often accept an English, US-style document. Check the ad and a few recent examples from your sector before you send.",
      ],
      subsections: [
        {
          heading: "United States and Canada",
          blocks: [
            {
              list: [
                "Name: resume (CV only for academic, research and medical roles).",
                "Length: one page early in your career, two pages at most for most roles.",
                "Personal details: name, city and state or province, phone, email, LinkedIn. No photo, date of birth, marital status or nationality.",
                "Spelling and dates: US English (\"organized\", \"analyze\"), dates as \"Mar 2024\" or \"03/2024\" (month first).",
              ],
            },
            `Leaving out the photo and the date of birth is about bias: employers want to avoid information they should not base a decision on. Age questions are a known risk area; the US Equal Employment Opportunity Commission has noted that asking for an applicant's age or date of birth [may deter older workers from applying](${EEOC}).`,
          ],
        },
        {
          heading: "United Kingdom and Ireland",
          blocks: [
            {
              list: [
                "Name: CV.",
                "Length: two pages is the usual maximum; one is fine early in your career.",
                "Personal details: name, town or city, phone, email, LinkedIn. No photo, date of birth or marital status.",
                "Usually opens with a short personal statement or profile: see [how to write a CV summary](/blog/how-to-write-a-cv-summary).",
                "Spelling: UK English (\"organised\", \"analyse\"). Dates as \"Mar 2024\".",
              ],
            },
            `Age, marriage and civil partnership, race, and religion or belief are among the protected characteristics in the UK's [Equality Act 2010](${EQUALITY_ACT}), which is one reason British recruiters do not expect them on a CV.`,
          ],
        },
        {
          heading: "France",
          blocks: [
            {
              list: [
                "Name: CV.",
                "Length: often a single page, especially for candidates with under ten years of experience.",
                "Photo: still common, but optional. A professional, neutral photo is acceptable; leaving it out is not a problem.",
                "Usually includes a short title line at the top naming the target role, and a section on languages with levels.",
                "Write it in French for French-language roles, unless the ad is in English.",
              ],
            },
          ],
        },
        {
          heading: "Germany, Austria and German-speaking Switzerland",
          blocks: [
            {
              list: [
                "Name: Lebenslauf (CV), sent as part of a full application with a cover letter and often reference letters (Arbeitszeugnisse) and diplomas.",
                "Length: one to three pages, in reverse chronological order, with month and year for every entry.",
                "Photo and date of birth: traditionally included and still common, but increasingly optional, especially at international companies.",
                "Traditionally ends with the place, date and your signature.",
                "Gaps are noticed: account for every period. See [how to explain a career gap](/blog/explain-career-gap-on-cv).",
              ],
            },
          ],
        },
        {
          heading: "French- and Italian-speaking Switzerland",
          blocks: [
            "Close to the French and German conventions respectively: a photo, date of birth, nationality or work permit status are common, and a complete application file is often expected. Stating your work permit (or that you need one) saves the employer a question.",
          ],
        },
        {
          heading: "Elsewhere in the European Union",
          blocks: [
            `Conventions differ by country, but the European Commission offers a free, standard format: the [Europass CV](${EUROPASS}), which you can create online in many EU languages. Some public-sector and EU-funded roles ask for it. For private employers, a clear one or two page CV tailored to the role is usually a better choice than the full Europass template, which tends to run long.`,
          ],
        },
      ],
    },
    {
      heading: "Converting a UK or European CV into a US resume",
      blocks: [
        "If you are applying to a US employer, most of the work is removing things and changing the spelling. Here is a typical header:",
        {
          before:
            "Curriculum Vitae. Marie Dupont, born 14/03/1992, French, married. 12 rue des Lilas, 69003 Lyon. [photo]",
          after: "Marie Dupont, Lyon, France (open to relocation to Boston) · marie.dupont@email.com · +33 6 00 00 00 00 · linkedin.com/in/mariedupont",
          why: "No \"Curriculum Vitae\" title, photo, date of birth, nationality or marital status. City only, plus your relocation plans, which a US recruiter needs to know. Add your work authorization status if you have one.",
        },
        "Then go through the rest:",
        {
          list: [
            "Rename the personal statement \"Summary\" and keep it to two or three lines.",
            "Switch to US spelling and month-first numeric dates if you use numbers.",
            "Translate qualifications: \"Master's degree (Master 2) in Finance\" instead of only the local name. Explain grades only if they are strong and easy to read.",
            "Cut to one page, two at most. Drop \"References available on request\".",
            "Turn duties into results with figures: see [how to show results with numbers](/blog/quantify-achievements-on-cv).",
          ],
        },
      ],
    },
    {
      heading: "Converting a US resume for a German-speaking employer",
      blocks: [
        "Going the other way, the changes are mostly additions:",
        {
          list: [
            "Check whether the ad wants a photo and date of birth. If there is no instruction and the employer is traditional, adding them is usual; at an international company it is optional.",
            "Put a month and year on every entry and explain any gap.",
            "Add a languages section with levels (for example, using the European A1 to C2 scale).",
            "Prepare the rest of the file: cover letter, diplomas, and reference letters from previous employers if you have them.",
            "Write in German unless the ad is in English.",
          ],
        },
      ],
    },
    {
      heading: "What stays the same everywhere",
      blocks: [
        {
          list: [
            "Follow the application instructions first: they override any convention.",
            "Tailor the document to the role, with the job title and key skills from the ad.",
            "Lead with results, not duties.",
            "Use a clean, single-column layout that software can read: see [what an ATS is](/blog/ats-friendly-cv).",
            "No typos, consistent dates, a professional email address.",
          ],
        },
        "Whatever the country, the content is what gets you an interview. [Run your CV or resume through the analyzer](/) for a free score and advice on what to fix first.",
      ],
    },
  ],
  faq: [
    {
      question: "Is a CV the same as a resume?",
      answer:
        "In the UK, Ireland and most of Europe, yes: \"CV\" is the normal name for a one or two page job application document. In the US and Canada, a resume is that short document, and a CV is a long academic or medical record.",
    },
    {
      question: "Should I put a photo on my CV?",
      answer:
        "Not in the US, Canada, the UK or Ireland. In France, Germany, Austria and Switzerland a photo is common but increasingly optional. If you add one, use a recent, neutral, professional photo, and follow the ad if it says anything.",
    },
    {
      question: "Should I include my date of birth?",
      answer:
        "Not in the US, Canada, the UK or Ireland. In German-speaking countries and Switzerland it has traditionally been included and is still common, but it is not required.",
    },
    {
      question: "What should I send if the ad says \"CV\" in the US?",
      answer:
        "For academic, research or medical roles, send a full academic CV. For other jobs, the employer usually means a resume; a one or two page resume is the safe choice.",
    },
    {
      question: "Should I use the Europass CV format?",
      answer:
        "Use it when the employer or programme asks for it, which is common for some public-sector and EU-funded roles. Otherwise a tailored one or two page CV usually reads better.",
    },
  ],
};

export default post;
