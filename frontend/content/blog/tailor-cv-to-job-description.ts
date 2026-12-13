import type { Post } from "@/lib/posts";

const post: Post = {
  slug: "tailor-cv-to-job-description",
  title: "How to tailor your CV to a job description (a worked example)",
  description:
    "A 20-minute method to adapt your CV to each job ad: read the ad for its priorities, then change the title, summary, skills order and bullets, shown on a complete worked example.",
  date: "2026-12-13",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Keep one complete master CV. For each application, read the job ad and list its three to five priorities, then change five things: the job title under your name, the summary, the order of your skills, the order and wording of the bullets in your recent roles, and what you cut. Use the ad's own words where they truthfully describe what you did, and back each priority with a result. It takes about 20 minutes once your master CV is in good shape.",
        "Below is the method step by step, then a complete worked example: a sample job ad, a CV extract before tailoring, and the same extract after.",
      ],
    },
    {
      heading: "Why tailoring works",
      blocks: [
        "A recruiter reading your CV is checking it against the ad in front of them. If the ad's top priority appears on page two, or under a different name, they may not connect it to the job. Many employers also let recruiters search applications by keyword in an applicant tracking system; our guide to [what an ATS is](/blog/ats-friendly-cv) explains how that search works.",
        "Tailoring is not rewriting your history. It is choosing which true facts to show first and naming them the way this employer names them.",
      ],
    },
    {
      heading: "Before you start: a master CV",
      blocks: [
        "Write one long version of your CV that holds everything: every role, all your strongest bullets (more than you would ever send), every skill, course and project, with figures. You never send this one. Each tailored CV is a copy of it, cut down and reordered for one job.",
        "A good master CV makes tailoring fast, because you only choose and reorder; you rarely have to write from scratch.",
      ],
    },
    {
      heading: "The 20-minute method",
      blocks: [],
      subsections: [
        {
          heading: "1. Read the ad for priorities (5 minutes)",
          blocks: [
            "Read the whole ad twice. Then list:",
            {
              list: [
                "The exact job title.",
                "The three to five things they mention first, most often, or under \"essential\": these are the priorities.",
                "Hard skills and tools named explicitly (software, methods, certifications, languages).",
                "Clues about the context: company size, sector, team, what has gone wrong before (\"bring structure\", \"scale\", \"fix\").",
              ],
            },
            "To speed up the keyword part, paste the ad and your CV into our free [CV keyword checker](/tools/cv-keyword-checker), which shows which of the ad's key words your CV already uses and which are missing. Then decide which missing words are true for you.",
          ],
        },
        {
          heading: "2. Change the title and summary (5 minutes)",
          blocks: [
            "Put the ad's job title, or the closest honest equivalent, under your name. Then rewrite the summary so the first line names that role and the second line proves the ad's top priority. Our guide to [writing a CV summary](/blog/how-to-write-a-cv-summary) has the formula.",
          ],
        },
        {
          heading: "3. Reorder skills and bullets (5 minutes)",
          blocks: [
            "Move the skills the ad names to the front of your skills section. In your two most recent roles, put the bullet that answers priority one first, priority two second, and so on. Swap in bullets from your master CV if a priority is not covered.",
          ],
        },
        {
          heading: "4. Use their words and cut the rest (5 minutes)",
          blocks: [
            "Where the ad and your CV describe the same thing differently, use the ad's term: \"stakeholder management\" instead of \"working with other teams\", \"Salesforce\" instead of \"CRM\". Then cut bullets that support none of the priorities, until the CV is back to one or two pages.",
          ],
        },
      ],
    },
    {
      heading: "A worked example",
      blocks: [
        "Everything below is illustrative: the job ad, the candidate and the figures are invented to show the method.",
      ],
      subsections: [
        {
          heading: "The job ad (extract)",
          blocks: [
            "\"Operations Manager, e-commerce (50 staff). You will own our order-to-delivery process across two warehouses, bring structure to a fast-growing team, and improve on-time delivery. Essential: experience managing warehouse or fulfilment teams, process improvement (Lean or similar), strong Excel; WMS experience a plus.\"",
            "Priorities, in order: (1) running fulfilment operations across sites, (2) improving on-time delivery through process improvement, (3) building structure in a growing team. Tools: Excel, Lean, WMS.",
          ],
        },
        {
          heading: "Title and summary",
          blocks: [
            {
              before:
                "Jordan Smith, Logistics Supervisor. Hard-working logistics professional with 7 years of experience in retail distribution. Strong leader with excellent problem-solving skills, looking for a new challenge.",
              after:
                "Jordan Smith, Operations Manager. Fulfilment operations lead with 7 years in retail distribution, currently running a 35-person warehouse team across two shifts. Raised on-time dispatch from 91% to 98% in a year with a Lean redesign of the picking process. Looking to run multi-site order-to-delivery operations in e-commerce.",
              why: "The title matches the ad, the first line names its first priority (fulfilment operations), the proof answers the second (on-time delivery, Lean), and the last line names their context (multi-site, e-commerce).",
            },
          ],
        },
        {
          heading: "Skills",
          blocks: [
            {
              before:
                "Skills: Team leadership, Health and safety, Forklift licence, Microsoft Office, Problem solving, Stock control, Lean",
              after:
                "Skills: Fulfilment operations, Lean process improvement, Excel (pivot tables, lookups), WMS (Manhattan), Team building and shift planning, Stock control, Health and safety",
              why: "The ad's priorities and tools move to the front and use its words. The forklift licence is true but not relevant to a manager role, so it goes back to the master CV.",
            },
          ],
        },
        {
          heading: "Bullets in the most recent role",
          blocks: [
            {
              before:
                "Supervised warehouse staff. Responsible for health and safety. Organised the weekly rota. Improved picking process. Handled stock counts.",
              after:
                "Lead a 35-person team across two shifts in a regional distribution centre, about 6,000 orders a week. Redesigned the picking process using Lean principles, raising on-time dispatch from 91% to 98% in 12 months. Introduced a skills matrix and shift handover routine that cut overtime by 20%. Built the weekly capacity plan in Excel used by the site manager.",
              why: "Each bullet now answers a priority, in the ad's order: operations at scale, process improvement with a result, structure in the team, then Excel. Health and safety and stock counts are still true; they move lower or to the master CV.",
            },
          ],
        },
      ],
    },
    {
      heading: "What not to change",
      blocks: [
        {
          list: [
            "Your real job titles, employers and dates. Add a standard equivalent in brackets if your title was unusual, but never replace the official one.",
            "Facts and figures. Tailoring changes what you show and how you name it, not what happened.",
            "Skills you do not have. Every keyword is a possible interview question.",
            "The layout. Keep the same clean, readable format for every version.",
          ],
        },
      ],
    },
    {
      heading: "How much to tailor",
      blocks: [
        "For most applications, the title, summary, skills order and the first two or three bullets of your recent roles are enough. For a job you really want, go further: add a project that matches the ad, adjust older roles, and write a [cover letter](/blog/how-to-write-a-cover-letter) that picks up the same two priorities.",
        "If you are applying for very different kinds of roles, keep two or three master CVs, one per direction, rather than stretching one CV in all directions. That is especially useful during a [career change](/blog/career-change-cv).",
        "Once your tailored CV is ready, [run it through the analyzer](/) for a free score and advice on what to fix before you send it.",
      ],
    },
  ],
  faq: [
    {
      question: "Do I really need to tailor my CV for every job?",
      answer:
        "For jobs you care about, yes, at least the title, summary, skills order and top bullets. Sending the same CV everywhere is faster, but it makes the reader do the matching work, and many will not.",
    },
    {
      question: "How long should tailoring take?",
      answer:
        "About 15 to 30 minutes per application once you have a good master CV. Most of that time is reading the ad carefully and choosing which bullets to show.",
    },
    {
      question: "Is it okay to copy phrases from the job description?",
      answer:
        "Use the ad's terms for skills, tools and tasks you genuinely have, inside your own sentences with your own results. Do not paste whole sentences from the ad, and never hide text such as keywords in white font.",
    },
    {
      question: "Should I change my job titles to match the ad?",
      answer:
        "No. Keep your official titles so references and background checks match. If your title was unusual, add the standard equivalent in brackets, and put the target title under your name at the top.",
    },
    {
      question: "What if I only meet some of the requirements?",
      answer:
        "Lead with the priorities you do meet, with strong evidence. Job ads often describe an ideal candidate; meeting most essentials and showing you can learn the rest is often enough to be considered.",
    },
  ],
};

export default post;
