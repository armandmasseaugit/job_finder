import type { Post } from "@/lib/posts";

const LADDERS =
  "https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf";
const PROSPECTS =
  "https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/writing-a-personal-statement-for-your-cv";

const post: Post = {
  slug: "how-to-write-a-cv-summary",
  title: "How to write a CV summary (with before and after examples)",
  description:
    "A three-line formula for a CV summary that says something, with real before and after rewrites for graduates, career changers, senior profiles and career gaps.",
  date: "2026-12-05",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "A CV summary is two to four lines at the top of your CV that say who you are professionally, the proof that you are good at it, and what you want next. Write it last, copy your strongest facts into it from the rest of the CV, and tailor the last line to each job. If you cannot fill it with specifics, leave it out: no summary beats a generic one.",
        "The rest of this guide gives you a formula, shows it applied to five real-world situations, and ends with a check you can run on your own summary in two minutes.",
      ],
    },
    {
      heading: "What a CV summary is for (and what it is not)",
      blocks: [
        `The same section goes by many names: summary, professional profile, personal profile or personal statement. In the UK, careers services such as [Prospects](${PROSPECTS}) use "personal statement" for this short paragraph under your contact details. It is not the long UCAS essay for university applications, and it is not a cover letter.`,
        `Its job is narrow. Recruiters skim. In [TheLadders' 2012 eye-tracking study](${LADDERS}) of 30 recruiters, about 80% of the review time went to six data points: name, current title and company, previous title and company, the dates of those two roles, and education. The summary was not one of them. So a summary does not win an interview on its own. What it can do is frame those titles and dates: tell the reader, in one glance, which story to read the rest of the CV through.`,
        "That is why the most common summary fails. Lines like \"hard-working, motivated team player with excellent communication skills\" frame nothing. Every candidate could write them, so the reader learns nothing and moves on.",
      ],
    },
    {
      heading: "The three-line formula",
      blocks: [
        "Build the summary from three parts, one sentence each. Write it in the implied first person (no \"I\", no \"he\" or \"she\"), as most CVs do.",
        {
          list: [
            "Identity: your target job title, your years of experience and your field. \"Backend developer with 6 years in fintech\" beats \"passionate developer\".",
            "Proof: one or two results taken straight from your experience section (see [action verbs](/blog/action-verbs-for-cv) for stronger bullets), with a number, a scale or a name the reader recognises.",
            "Direction: what you want next, written in the language of the job ad. This is the line you change for each application.",
          ],
        },
        "A useful test for each part: could a stranger with a different career write the same sentence? If yes, replace it with something only you can write.",
      ],
      subsections: [
        {
          heading: "Write it last, from your own CV",
          blocks: [
            "Do not start with a blank box. Finish your experience section first, then highlight the two results you would mention if you had ten seconds in a lift with the hiring manager. Those become your proof line. If no result stands out, that is a signal to rework your bullet points before the summary: our CV analyzer [scores your CV and points to the weakest sections](/), which is a quick way to find them.",
          ],
        },
        {
          heading: "Mirror the job ad, without copying it",
          blocks: [
            "Read the ad and note the job title and the two or three skills it repeats. Use the exact title if it is honest (\"Data Analyst\", not \"data ninja\"), and name the skills where you can back them up. Many employers filter applications with an [applicant tracking system](/blog/ats-friendly-cv), and a summary that uses the ad's own words for skills you really have helps both the software and the human reader.",
          ],
        },
      ],
    },
    {
      heading: "Before and after: five rewrites",
      blocks: [
        "Each example below starts from a typical generic summary and rewrites it with the formula. The details are illustrative: replace them with your own facts, never with invented ones.",
      ],
      subsections: [
        {
          heading: "Experienced professional",
          blocks: [
            {
              before:
                "Results-driven marketing professional with a proven track record of success. Excellent communication skills and a passion for digital marketing. Looking for a challenging new role.",
              after:
                "Digital marketing manager with 8 years in B2B software. Grew inbound leads from 300 to 1,100 a month in two years by rebuilding the SEO and content programme with a team of three. Looking to lead demand generation for a scale-up selling to mid-market companies.",
              why: "\"Proven track record\" is replaced by the track record itself. The last line names the kind of company, so it can be swapped for each application.",
            },
          ],
        },
        {
          heading: "Graduate or first job",
          blocks: [
            {
              before:
                "Motivated recent graduate eager to learn and grow in a dynamic company. Strong team player with good IT skills.",
              after:
                "Economics graduate (University of Leeds, 2026) with hands-on data skills in SQL, Python and Excel. Built a dashboard tracking 40 local businesses for a 10-week consulting project, now used by the client. Seeking a junior data analyst role in retail or consumer goods.",
              why: "Without job experience, the proof comes from projects, internships, part-time work or societies. \"Good IT skills\" becomes three named tools and something built with them.",
            },
          ],
        },
        {
          heading: "Career changer",
          blocks: [
            {
              before:
                "Teacher looking to transition into a new career in tech. Quick learner with transferable skills.",
              after:
                "Former secondary maths teacher moving into UX research, with a Google UX Design certificate and two portfolio case studies. Ran 200+ parent and student interviews a year and turned the feedback into curriculum changes adopted by four departments. Looking for a junior UX researcher role in education technology.",
              why: "A career changer's summary matters most, because the job titles below it point the wrong way. Name the new target first, then translate past work into the new field's vocabulary (interviews, feedback, adoption).",
            },
          ],
        },
        {
          heading: "Senior or leadership profile",
          blocks: [
            {
              before:
                "Seasoned executive with over 20 years of experience in various industries. Strategic thinker and inspirational leader.",
              after:
                "Operations director with 15 years in logistics, the last 6 leading teams of 120+ across three UK sites. Cut delivery costs by 12% while raising on-time delivery to 97% through a network redesign. Ready to take on a COO role in e-commerce fulfilment.",
              why: "Senior readers want scope (people, budget, sites) and business outcomes. \"Various industries\" dilutes; pick the field you are targeting and lead with it.",
            },
          ],
        },
        {
          heading: "Returning after a career gap",
          blocks: [
            {
              before:
                "Experienced accountant returning to work after a career break. Reliable and detail-oriented.",
              after:
                "ACCA-qualified accountant with 7 years in audit and month-end close for manufacturing groups. Kept skills current during a two-year family break with Xero and Power BI certifications and volunteer bookkeeping for a local charity. Looking for a management accountant role, full-time or four days a week.",
              why: "State the gap plainly in a few words and move on to what you did and what you offer. There is no need to justify it in the summary.",
            },
          ],
        },
      ],
    },
    {
      heading: "Mistakes that make recruiters skip the summary",
      blocks: [
        {
          list: [
            "Adjectives instead of evidence: \"dynamic\", \"passionate\", \"results-driven\". Show the result and the adjective becomes unnecessary.",
            "An objective about you, not them: \"seeking a role where I can grow\" tells the employer what you want from them, not what they get.",
            "Too long: past four or five lines it turns into a block of text that gets skipped. Cut it to the strongest two facts.",
            "A wall of keywords: a list of 15 skills is a skills section, not a summary. Keep the two or three that matter for this job.",
            "One version for every job: at minimum, rewrite the last line and the job title for each application.",
            "Facts you cannot back up: every claim may come up in the interview. If you cannot talk about a number for two minutes, do not put it there.",
          ],
        },
      ],
    },
    {
      heading: "Check your summary in two minutes",
      blocks: [
        "Read your summary out loud, then answer these questions honestly:",
        {
          list: [
            "Does the first line contain the job title you are applying for, or a close, honest equivalent?",
            "Is there at least one number, scale or recognisable name?",
            "Could someone in a different career have written any of the sentences? Rewrite those.",
            "Does every claim appear, with more detail, somewhere else on the CV?",
            "Is it four lines or fewer at your CV's normal font size?",
            "Does the last line match this specific job ad?",
          ],
        },
        "If you answered no to two or more, rewrite it with the formula above. Then check that the CV still fits on a sensible number of pages: see [how long a CV should be](/blog/how-long-should-a-cv-be). When you are done, you can [run your CV through the analyzer](/) for a free score and a short list of fixes across the whole document.",
      ],
    },
  ],
  faq: [
    {
      question: "How long should a CV summary be?",
      answer:
        "Two to four lines, or roughly 40 to 80 words. Long enough for an identity, one or two pieces of proof and a direction; short enough to be read in a glance.",
    },
    {
      question: "Should I write my CV summary in the first or third person?",
      answer:
        "Use the implied first person: drop the pronoun and start with the noun or verb (\"Data analyst with...\", \"Led a team of...\"). Writing \"I\" is acceptable but uses space; the third person (\"she is...\") reads oddly on a document you wrote yourself.",
    },
    {
      question: "Is a CV summary the same as a personal statement or a profile?",
      answer:
        "Yes. Summary, professional profile, personal profile and personal statement all name the short paragraph at the top of a CV. In the US, a resume summary plays the same role. It is different from a university personal statement, which is a long essay.",
    },
    {
      question: "Do I need a CV summary at all?",
      answer:
        "Not always. It helps most when the titles on your CV do not tell your story on their own: career changers, graduates, people returning after a gap, or anyone targeting a specific type of role. If your last two job titles already match the role exactly and you cannot add a specific fact, it is fine to skip it and let the experience section speak.",
    },
    {
      question: "What is the difference between a CV summary and a career objective?",
      answer:
        "An objective only says what you want. A summary says what you offer, with proof, and ends with what you want. Most recruiters prefer the summary; if you use an objective, attach at least one concrete fact to it.",
    },
  ],
};

export default post;
