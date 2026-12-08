import type { Post } from "@/lib/posts";

const post: Post = {
  slug: "common-cv-mistakes",
  title: "The most common CV mistakes recruiters reject (and how to fix them)",
  description:
    "Nine CV mistakes that get applications set aside in the first seconds, from typos and vague bullets to a wrong file format, each with a concrete fix and a quick checklist.",
  date: "2026-12-06",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Most rejected CVs are not rejected for a lack of talent. They are rejected because the reader cannot find the proof quickly, or because a small error suggests carelessness. The usual culprits are typos, duties instead of results, a CV that is too long or too dense, a generic text sent to every employer, and a layout that software or a tired reader cannot follow.",
        "Below are nine mistakes, why each one costs you, and what to do instead. Each fix takes minutes.",
      ],
    },
    {
      heading: "Mistakes in the content",
      blocks: [],
      subsections: [
        {
          heading: "1. Listing duties instead of results",
          blocks: [
            "\"Responsible for the team's reporting\" says what the job was, not what you did with it. Recruiters want evidence that you made something better.",
            {
              before: "Responsible for monthly reporting.",
              after:
                "Automated the monthly report in Excel, cutting preparation time from 6 hours to 2.",
              why: "The second version shows an action, a result and a scale. See our guides to [action verbs](/blog/action-verbs-for-cv) and [showing results with numbers](/blog/quantify-achievements-on-cv). The figures are illustrative: use your own.",
            },
          ],
        },
        {
          heading: "2. Vague claims and buzzwords",
          blocks: [
            "\"Motivated team player with excellent communication skills\" could describe anyone, so it tells the reader nothing. Replace each adjective with a fact that proves it: the team size, the audience you presented to, the client you retained.",
          ],
        },
        {
          heading: "3. One CV for every job",
          blocks: [
            "A generic CV makes the reader do the matching. Read the job ad, pick the two or three requirements that matter most and make sure your top bullets and your [summary](/blog/how-to-write-a-cv-summary) speak to them. You do not need a new CV each time, only a tailored first half-page.",
          ],
        },
        {
          heading: "4. Spelling, grammar and inconsistencies",
          blocks: [
            "A typo in a CV is read as a lack of care, and it is one of the easiest reasons to put an application aside. Besides spelling, check consistency: the same date format throughout, the same tense within a role, the same style for bullets and capital letters. Read the CV aloud, or have someone else read it.",
          ],
        },
        {
          heading: "5. Unexplained gaps and unclear dates",
          blocks: [
            "Missing months or years raise questions that you will not be there to answer. Give a month and a year for each role, and add one short line for a gap (study, caring, a career break, a move). A plain, honest line is better than silence: see [how to explain a career gap](/blog/explain-career-gap-on-cv) for wording by reason.",
          ],
        },
      ],
    },
    {
      heading: "Mistakes in the format",
      blocks: [],
      subsections: [
        {
          heading: "6. A CV that is too long or too dense",
          blocks: [
            "A wall of text is not read. For most people one page is enough early in a career and two pages are the limit later. Cut old, irrelevant roles to a line and keep the space for recent, relevant achievements. More detail in [how long a CV should be](/blog/how-long-should-a-cv-be).",
          ],
        },
        {
          heading: "7. A layout that software cannot read",
          blocks: [
            "Columns, text boxes, tables, icons and skill bars can scramble the text when an employer's system reads the file, so your experience may arrive out of order or not at all. Use a simple single-column layout, standard headings (\"Experience\", \"Education\", \"Skills\") and real text rather than images. We explain this in detail in [making your CV pass an ATS](/blog/ats-friendly-cv).",
          ],
        },
        {
          heading: "8. The wrong file or file name",
          blocks: [
            "Send the format the employer asks for, which is usually a PDF, unless the ad says otherwise. Name the file clearly (\"Firstname-Lastname-CV.pdf\", not \"CV-final-v7.pdf\") and check that it opens and that the text can be selected, which proves it is not a scan.",
          ],
        },
        {
          heading: "9. Contact details that are missing or unprofessional",
          blocks: [
            "Put a working email address and a phone number at the top, with your city or region and a link to a profile or portfolio if it helps. An address such as \"partyanimal99@...\" does not help your case: create a plain one. Leave out details the employer does not need, such as your full home address.",
          ],
        },
      ],
    },
    {
      heading: "Check your CV in ten minutes",
      blocks: [
        {
          list: [
            "Does each bullet show what you did and what changed, not just a duty?",
            "Could any sentence be about anyone? Replace it with a fact.",
            "Is the top half-page tailored to this job ad?",
            "Have you read it aloud and had someone else check spelling and consistency?",
            "Does every role have a month and a year, with a short line for any gap?",
            "Is it one or two pages, in a single column, with standard headings?",
            "Is it a PDF with a clear file name and text you can select?",
            "Are your email and phone number at the top and correct?",
          ],
        },
        "Fix the content first, then the format. When you are done, [run your CV through the analyzer](/) for a free score and a list of the weakest points, so you can see what a reader would notice first.",
      ],
    },
  ],
  faq: [
    {
      question: "What is the most common mistake on a CV?",
      answer:
        "Describing duties instead of results. A list of responsibilities does not show what you achieved, while a specific result with a number or a scale does.",
    },
    {
      question: "How long do recruiters spend on a CV?",
      answer:
        "Recruiters often skim a CV quickly on the first pass. That is why the top of the first page, with a clear summary and your most relevant recent role, matters most.",
    },
    {
      question: "Should I include a photo on my CV?",
      answer:
        "It depends on the country. In the UK and US it is generally not expected, while in some European countries it is common. Follow the local convention and the employer's instructions.",
    },
    {
      question: "Is a creative or designed CV a mistake?",
      answer:
        "It can be, because complex layouts often break when read by software. Unless you apply for a design role where the layout is the point, choose a clean, single-column format.",
    },
    {
      question: "Should I lie to hide a gap in my CV?",
      answer:
        "No. Dates are easy to check, and a false claim costs far more than a gap. State the gap in one honest line and show what you did or learned in that time.",
    },
  ],
};

export default post;
