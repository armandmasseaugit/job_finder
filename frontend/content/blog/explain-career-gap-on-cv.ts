import type { Post } from "@/lib/posts";

const LINKEDIN_BREAKS =
  "https://www.socialmediatoday.com/news/linkedin-launches-expanded-career-break-listing-option-to-all-users/619898/";
const NCS =
  "https://nationalcareers.service.gov.uk/careers-advice/explain-gaps-in-work-history/";

const post: Post = {
  slug: "explain-career-gap-on-cv",
  title: "How to explain a career gap on your CV (with examples for every reason)",
  description:
    "Whether to mention a gap, where to put it, and exactly what to write for caring, health, redundancy, study, travel or burnout, with CV lines, a cover letter sentence and an interview answer.",
  date: "2026-12-08",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Show a gap of more than a few months as a one-line, dated entry in your experience section, with a plain reason and, if you have it, one thing you did during that time: \"Career break, family care (Mar 2023 – Jan 2025). Completed a Xero certification.\" Then add one or two sentences in your cover letter saying you are ready to return, and prepare a 30-second answer for the interview. Do not hide the gap, apologise for it or give more detail than the employer needs.",
        "Gaps are common, and recruiters see them every day. What worries a reader is not the gap itself but not knowing what it was. One honest line removes the question.",
      ],
    },
    {
      heading: "Do you need to explain it at all?",
      blocks: [
        "Not every gap needs a line. A rough guide:",
        {
          list: [
            "A few weeks or a couple of months between jobs: no explanation needed. That is a normal job search or notice period.",
            "Three to six months: optional. Add a line if you did something relevant, or if the dates would otherwise look odd next to each other.",
            "More than six months: add a dated line. Without it, the reader fills the blank with their own guess.",
            "A gap that is many years old, followed by a long stable career: it matters less every year. If it falls outside the period your CV covers, leave it out.",
          ],
        },
        "Keep month and year on every role. Writing only years (\"2022 – 2023\") can hide a short gap, but recruiters know the trick, and if it comes out in a background check it looks worse than the gap would have. Our list of [common CV mistakes](/blog/common-cv-mistakes) includes unclear dates for this reason.",
      ],
    },
    {
      heading: "Where to put it on your CV",
      blocks: [
        "Treat the gap like a short role: put it in your experience section, in date order, with the same date format as everything else. One line is enough, two if you did something worth mentioning.",
        {
          list: [
            "Label: \"Career break\", followed by a short reason if you are comfortable sharing it.",
            "Dates: month and year, exactly like your other entries.",
            "Optional detail: a course, a certification, volunteering, freelance work or a project, stated in one line.",
          ],
        },
        `Do the same on LinkedIn: since 2022 its profiles have a [dedicated \"Career break\" entry](${LINKEDIN_BREAKS}), so you can show the break in the same timeline instead of leaving a blank.`,
        "Avoid switching to a \"skills-based\" CV with no dates just to hide a gap. It makes the reader work harder to understand your history and can suggest you have something to hide.",
      ],
    },
    {
      heading: "What to write, by reason",
      blocks: [
        "The examples below show a typical first attempt and a better line. Dates and details are illustrative: use your own.",
      ],
      subsections: [
        {
          heading: "Raising children or caring for a relative",
          blocks: [
            {
              before: "2021 – 2024: Stay-at-home mum, sorry for the gap!",
              after:
                "Career break, family care (Sep 2021 – Aug 2024). Treasurer of a parents' association (budget about £8,000 a year).",
              why: "Neutral label, exact dates, no apology. The second sentence is optional, but if you ran anything, it shows skills still in use.",
            },
          ],
        },
        {
          heading: "Illness, injury or mental health",
          blocks: [
            {
              before:
                "Off work for depression and anxiety, now on medication and feeling much better.",
              after: "Career break, health reasons, now fully resolved (Feb 2023 – Nov 2023).",
              why: "You do not have to give medical details on a CV. \"Health reasons\" or \"personal reasons\" is enough. Mention that it is resolved only if it is true, and keep the rest for a conversation you choose to have.",
            },
          ],
        },
        {
          heading: "Redundancy or layoff, then a job search",
          blocks: [
            {
              before: "Unemployed (2024).",
              after:
                "Role made redundant in a company-wide restructuring (Mar 2024). Job search and Google Data Analytics certificate (Apr – Sep 2024).",
              why: "Redundancy is about the role, not you, and naming the restructuring makes that clear. Put the redundancy line under the role itself, and the search period as its own short entry.",
            },
          ],
        },
        {
          heading: "Study or retraining",
          blocks: [
            {
              before: "Took time off to study.",
              after:
                "Full-time study, MSc Data Science, University of Manchester (Sep 2023 – Sep 2024). Dissertation on demand forecasting for retail.",
              why: "Study is not really a gap. List it in your education section with dates, and the timeline closes on its own.",
            },
          ],
        },
        {
          heading: "Travel or a sabbatical",
          blocks: [
            {
              before: "Gap year travelling around the world.",
              after:
                "Sabbatical, travel in South America (Jan – Oct 2024). Volunteered 3 months with a reforestation charity in Peru; reached B2 Spanish.",
              why: "Travel reads as intentional when you say what you got from it. A language level or volunteering role is concrete; \"found myself\" is not.",
            },
          ],
        },
        {
          heading: "Relocation or a partner's move",
          blocks: [
            {
              before: "Moved country.",
              after:
                "Career break, relocation from France to the UK (Jun – Dec 2024). Obtained UK right to work; completed a CIPD Level 3 course.",
              why: "Mentioning the right to work answers a screening question before it is asked.",
            },
          ],
        },
        {
          heading: "Freelance work, side projects or a failed start-up",
          blocks: [
            {
              before: "Various projects.",
              after:
                "Freelance web developer (May 2023 – Feb 2024). Built and maintained websites for 5 small businesses, including an online booking system for a dental practice.",
              why: "This is work, not a gap. Give it a title, dates and results like any other role. A start-up that closed is experience too: say what you built and what you learned.",
            },
          ],
        },
        {
          heading: "Burnout or a deliberate rest",
          blocks: [
            {
              before: "Needed a break from the stress of my last job.",
              after: "Career break, planned rest and reskilling (Jul 2024 – Jan 2025). Completed a project management course (PRINCE2 Foundation).",
              why: "\"Planned\" signals a decision rather than a collapse. Do not criticise your former employer on the CV.",
            },
          ],
        },
      ],
    },
    {
      heading: "In the cover letter: two sentences",
      blocks: [
        "Your CV states the facts; the cover letter can add one sentence of context and one about why you are ready now. No more.",
        "Example: \"After two years caring for a family member, I am returning to finance full time. During my break I kept my skills current with a Power BI certification, and I am keen to bring my month-end close experience to your team.\"",
        "If the gap is short or obvious from the CV, you do not need to mention it in the letter at all. For the rest of the letter, see [how to write a cover letter](/blog/how-to-write-a-cover-letter).",
      ],
    },
    {
      heading: "In the interview: a 30-second answer",
      blocks: [
        `The [National Careers Service](${NCS}) advises being open and honest and ready to explain what you were doing. A simple structure keeps the answer short and confident:`,
        {
          list: [
            "What it was: one sentence, the same reason as on your CV.",
            "What you did: anything that kept your skills or network active, even informally.",
            "Why you are ready now: and why this role in particular.",
          ],
        },
        "Example: \"I was made redundant when the company closed its London office. I used the next six months to finish a data analytics certificate and do two small freelance dashboards for local businesses. I'm now looking for a full-time analyst role, and your focus on retail data is exactly where I want to go.\"",
        "Practise it out loud until it sounds like a fact, not an excuse. Then stop talking and let the interviewer move on. The break will often come up in your answer to the first question too: see [how to answer \"Tell me about yourself\"](/blog/tell-me-about-yourself).",
      ],
    },
    {
      heading: "Make the rest of the CV do the work",
      blocks: [
        "A gap matters less when the rest of the CV is strong. Lead with a [CV summary](/blog/how-to-write-a-cv-summary) that names the job you are targeting, so the reader sees your direction before your dates. Make your most recent role count with concrete results: our guide on [showing results with numbers](/blog/quantify-achievements-on-cv) helps if your bullets read like a list of duties.",
        "When the CV is ready, [run it through the analyzer](/) for a free score and advice on what to fix first.",
      ],
    },
    {
      heading: "Checklist",
      blocks: [
        {
          list: [
            "Every role and every gap over a few months has a month and a year.",
            "Each gap has a one-line, neutral label in the experience section.",
            "No apology, no medical detail, no criticism of a former employer.",
            "Anything you did during the gap (courses, volunteering, freelance, caring responsibilities you want to mention) is stated in one line.",
            "Your LinkedIn timeline matches your CV.",
            "You have a 30-second interview answer you have practised out loud.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "How long a gap is too long?",
      answer:
        "There is no cut-off. Returning after five or ten years is common, especially after caring for children. The longer the gap, the more it helps to show recent learning or activity and to target roles close to your previous experience.",
    },
    {
      question: "Should I mention mental health on my CV?",
      answer:
        "You do not have to. \"Health reasons\" or \"personal reasons\" is enough on a CV. Whether you discuss it further in an interview is your choice.",
    },
    {
      question: "Do I need to show I did something productive during the gap?",
      answer:
        "No. If you spent the time caring for someone or recovering, saying so is enough. If you did take a course or volunteer, mention it, because it shows current skills.",
    },
    {
      question: "Can I write only years instead of months to hide a gap?",
      answer:
        "It is not a lie, but recruiters recognise it, and application forms or background checks often ask for exact dates anyway. A short honest line usually works better.",
    },
    {
      question: "How do I explain a gap after graduating?",
      answer:
        "Say what you did: job search, temporary or part-time work, projects, travel, further study. Temporary jobs outside your field still count as experience and show reliability; list them briefly.",
    },
  ],
};

export default post;
