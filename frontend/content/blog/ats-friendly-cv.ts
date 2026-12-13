import type { Post } from "@/lib/posts";

const JOBSCAN =
  "https://www.jobscan.co/blog/fortune-500-use-applicant-tracking-systems/";
const FORTUNE =
  "https://fortune.com/2014/08/22/how-to-keep-your-resume-from-getting-lost-in-cyberspace/";
const HBS =
  "https://hbswk.hbs.edu/item/how-to-tap-the-talent-automated-hr-platforms-miss";

const post: Post = {
  slug: "ats-friendly-cv",
  title: "What is an ATS, and how do you make your CV pass it?",
  description:
    "What applicant tracking systems really do with your CV, why the \"75% rejected\" figure is a myth, and the formatting and keyword fixes that actually matter, with before and after examples.",
  date: "2026-12-05",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "An ATS (applicant tracking system) is the software employers use to collect applications, read the text out of CVs, and let recruiters search, filter and sort candidates. It rarely \"rejects\" a CV by itself. What hurts you is a CV the software cannot read cleanly, a CV that never uses the words a recruiter searches for, or a no on a screening question.",
        "So an ATS-friendly CV is mostly a plain, well-structured CV: one column, standard section headings, real text (not images), and the job ad's key terms where you genuinely have those skills. The rest of this guide shows how to check each point on your own CV.",
      ],
    },
    {
      heading: "What an ATS actually does with your CV",
      blocks: [
        `Large employers almost all use one. Jobscan checks the career sites of the Fortune 500 every year; its latest count [found an ATS at 487 of the 500 companies (97.4%)](${JOBSCAN}). Common names you will see in application URLs include Workday, Greenhouse, Lever, iCIMS, SuccessFactors and Taleo. Smaller companies often use one too, sometimes built into their job board.`,
        "When you apply, the system typically does four things:",
        {
          list: [
            "Stores your application and its status (applied, screened, interviewed, rejected) so a hiring team can work through hundreds of candidates.",
            "Parses your CV: it extracts the text and tries to split it into fields such as name, contact details, job titles, employers, dates, education and skills.",
            "Asks screening questions, sometimes called knockout questions: \"Do you have the right to work in the UK?\", \"Do you hold a driving licence?\", \"How many years of Python experience do you have?\". A wrong answer can remove you automatically, because the employer configured it that way.",
            "Lets recruiters search and rank: a recruiter types keywords, filters by location or answers, and reads the candidates at the top. Some systems also score how well a CV matches the job description.",
          ],
        },
      ],
    },
    {
      heading: "The \"75% of CVs are rejected by robots\" myth",
      blocks: [
        `You will find the claim that 75% of CVs are rejected by an ATS before a human sees them in many articles. It is usually attributed to Preptel, a company that sold CV optimisation, [as in this 2014 Fortune piece](${FORTUNE}). We could not find any published study or methodology behind the number, and Preptel no longer exists. Treat it as marketing, not data.`,
        `The real filtering problem is different and better documented. A 2021 Harvard Business School and Accenture report on \"hidden workers\" found that employers often configure their systems with [negative filters, such as excluding every candidate without a college degree](${HBS}), which removes people who could do the job. In other words: the software does what the employer told it to do, and what it most often does is let recruiters ignore everyone who does not match their search.`,
        "That changes what you should optimise for. You do not need tricks to \"beat\" the machine. You need a CV the machine can read correctly, and that a recruiter will find when they search for the job they are hiring for.",
      ],
    },
    {
      heading: "Make your CV easy to parse",
      blocks: [
        "Parsing is where formatting matters. If the parser mixes up your columns or misses your job titles, the recruiter searching later may never see you, and the auto-filled form you are asked to check will be full of errors.",
      ],
      subsections: [
        {
          heading: "Layout: one column, top to bottom",
          blocks: [
            "Use a single-column layout. Two-column designs, text boxes and tables are the most common source of scrambled text: parsers often read across the page line by line, so your skills sidebar ends up spliced into your job descriptions. If you love a sidebar, test it with the copy-paste check below before you send it.",
          ],
        },
        {
          heading: "Standard section headings",
          blocks: [
            "Parsers and recruiters both look for familiar labels. Use \"Experience\" or \"Work experience\", \"Education\", \"Skills\", \"Certifications\". Creative headings such as \"Where I've made an impact\" or \"My toolbox\" make it harder for the software to know what follows.",
          ],
        },
        {
          heading: "Consistent job entries and dates",
          blocks: [
            "Give each role the same structure: job title, employer, location, dates, then bullet points. Write dates the same way everywhere, for example \"Mar 2022 – Present\" or \"03/2022 – Present\". Mixing \"2022\", \"Spring 2021\" and \"since last year\" makes it hard to calculate your years of experience, which some filters rely on.",
          ],
        },
        {
          heading: "Real text, not pictures of text",
          blocks: [
            {
              list: [
                "Keep your name and contact details in the body of the page, not in the header or footer, where some parsers do not look.",
                "Avoid skill bars, star ratings and icons in place of words. \"Python ★★★★☆\" parses as \"Python\" at best; write \"Python (4 years, daily)\" instead.",
                "Do not export your CV as an image or a scanned PDF. If you cannot select the text in the file, neither can the software.",
                "Use common fonts and plain bullet points. Unusual symbols can turn into garbled characters.",
              ],
            },
          ],
        },
        {
          heading: "Test it yourself: the copy-paste check",
          blocks: [
            "Open your CV file, select all the text, copy it and paste it into a plain text editor (Notepad, TextEdit in plain text mode, or an email). Then read it from top to bottom. If job titles are separated from their employers, dates float in the wrong place, or whole sections are missing, a parser will likely struggle in the same way. Fix the layout until the pasted text reads in a sensible order.",
          ],
        },
      ],
    },
    {
      heading: "Use the right keywords, honestly",
      blocks: [
        "Once your CV parses, the question is whether a recruiter's search finds it. Recruiters search with the words in their job ad: the job title, the tools, the certifications, the core skills.",
      ],
      subsections: [
        {
          heading: "Find the keywords in the job ad",
          blocks: [
            "Paste the job ad into a document and highlight three things: the exact job title, the hard skills and tools (\"Salesforce\", \"SQL\", \"IFRS\", \"CSCS card\"), and the skills it repeats more than once. Those repeated terms are usually what the recruiter will search for. Then check each one against your CV: if you have the skill, does the word appear, in the same form? Our guide to [tailoring your CV to a job description](/blog/tailor-cv-to-job-description) walks through a full example.",
          ],
        },
        {
          heading: "Before and after: a skills line",
          blocks: [
            {
              before:
                "Skills: CRM tools, data analysis, reporting, stakeholder management, MS Office",
              after:
                "Skills: Salesforce (admin certified), HubSpot, SQL, Excel (pivot tables, Power Query), Power BI dashboards, stakeholder reporting",
              why: "\"CRM tools\" will not match a search for \"Salesforce\". Name the actual tools from the ad that you use, and add a short qualifier when it shows depth.",
            },
          ],
        },
        {
          heading: "Before and after: an experience bullet",
          blocks: [
            {
              before:
                "Responsible for handling customer issues and improving processes.",
              after:
                "Resolved 40–50 customer support tickets a day in Zendesk and rewrote 30 help-centre articles, cutting repeat tickets on billing questions by a third.",
              why: "The rewrite contains the searchable terms (customer support, Zendesk, help centre) inside a result, which also convinces the human who reads it next. Use your own real figures.",
            },
          ],
        },
        {
          heading: "Before and after: the job title",
          blocks: [
            {
              before: "Customer Happiness Hero, Acme Ltd",
              after: "Customer Support Specialist (title: Customer Happiness Hero), Acme Ltd",
              why: "If your employer used an unusual title, add the standard equivalent so searches for the common title find you. Keep the official title visible so a reference check matches.",
            },
          ],
        },
        {
          heading: "What not to do",
          blocks: [
            "Do not paste the job description in white text, or list keywords you cannot back up. The recruiter reads the parsed text, where hidden words become visible, and every keyword is a topic you may be asked about in the interview. Write the terms where they belong: in your summary, your skills section and your experience bullets. Our guide to [writing a CV summary](/blog/how-to-write-a-cv-summary) shows how to put the target job title and key skills in the first lines of the CV.",
          ],
        },
      ],
    },
    {
      heading: "A quick checklist before you apply",
      blocks: [
        {
          list: [
            "Single column, no text boxes, no key information in headers or footers.",
            "Standard headings: Experience, Education, Skills.",
            "Every role has a title, employer and dates in a consistent format.",
            "The copy-paste test produces readable text in the right order.",
            "The job ad's title and its repeated hard skills appear in your CV, where true.",
            "The file type matches what the application asks for (when in doubt, a text-based PDF or .docx).",
            "Your screening question answers match what your CV says.",
          ],
        },
        "Passing the software only gets you to a human reader, so the content still has to do the work. Once the format is clean, [run your CV through the analyzer](/) for a free score and advice on the content itself, and check the length with [how long a CV should be](/blog/how-long-should-a-cv-be).",
      ],
    },
  ],
  faq: [
    {
      question: "Should I send my CV as a PDF or a Word file?",
      answer:
        "Follow the application's instructions first. When it accepts both, a text-based PDF (exported from Word or Google Docs, not scanned) or a .docx both work with modern systems. What matters is that the text can be selected and copied in a sensible order.",
    },
    {
      question: "Can an ATS read tables and columns?",
      answer:
        "Sometimes, but not reliably, and you cannot know which parser the employer uses. A single-column layout is the safe choice. If you keep columns, run the copy-paste test and make sure the text comes out in the right order.",
    },
    {
      question: "Are Canva or designer CV templates bad for ATS?",
      answer:
        "Not by definition, but many use columns, icons, skill bars and text boxes, which are the elements most likely to parse badly. Some designer exports also turn text into images. Test the exported file with the copy-paste check before using it.",
    },
    {
      question: "Do I need a different CV for every application?",
      answer:
        "You need the same CV, adjusted. Keep the structure, and for each application update the summary, the order of skills and a few bullet points so the job ad's title and key terms appear where you genuinely have them.",
    },
    {
      question: "Does an ATS reject CVs automatically?",
      answer:
        "Usually only through rules the employer sets, such as knockout questions about the right to work or a required licence. Most of the time the system ranks and filters for recruiters, who then decide. A CV that parses badly or misses the key terms is less likely to be found, which has the same effect as a rejection.",
    },
  ],
};

export default post;
