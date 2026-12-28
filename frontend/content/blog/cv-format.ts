import type { Post } from "@/lib/posts";

const YORK =
  "https://www.york.ac.uk/students/work-volunteering-careers/apply-interview/cv/";
const LSE =
  "https://blogs.lse.ac.uk/careers/2017/05/11/types-of-cv-and-when-to-use-them";
const SHEFFIELD = "https://sheffield.ac.uk/careers/grad/cv-formats";
const WARWICK = "https://warwick.ac.uk/services/careers/applications/cvs";
const NEWCASTLE =
  "https://ncl.ac.uk/careers/making-applications/applications/cvs/";
const BIRMINGHAM =
  "https://www.birmingham.ac.uk/study/student-experience/stories/search/how-to-write-a-standout-cv-advice-from-a-careers-adviser";
const TARGETJOBS =
  "https://targetjobs.co.uk/careers-advice/cvs-applications-and-tests/how-long-should-cv-be-graduate-jobs-and-other-cv-faqs-answered";

const post: Post = {
  slug: "cv-format",
  title: "CV format: which one to use, with the same CV written three ways",
  description:
    "Reverse chronological, skills-based or combination? See one person's CV in all three formats, choose the right one for your situation, and get the section order, font, margins and file type right.",
  date: "2026-12-28",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Use the reverse chronological format: a short summary, then your jobs with the most recent first, then education and skills. It suits most people, and it is the one recruiters expect.",
        "If your latest job is not your best argument, for example because you are changing career, use a combination format: a short block of relevant skills with proof, followed by the same dated work history. Be careful with a purely skills-based CV, which moves the jobs out of sight. Few people need one.",
        "For the page itself: one column, a plain font at 10 to 12 points, clear headings, and the file type the employer asks for.",
      ],
    },
    {
      heading: "The three CV formats",
      blocks: [
        "All three contain the same facts. What changes is which facts the reader meets first.",
      ],
      subsections: [
        {
          heading: "Reverse chronological",
          blocks: [
            `Your work history leads, newest job first, with achievements listed under the job where they happened. The University of York's careers service [recommends a chronological format](${YORK}) because it is easier for both recruiters and applicant tracking systems to follow.`,
            "Its weakness: it puts your latest job in the spotlight, even when that job has little to do with the one you want.",
          ],
        },
        {
          heading: "Skills-based (also called functional)",
          blocks: [
            `Skill headings such as "Project coordination" or "Customer service" take up most of the page, with evidence under each one. The jobs shrink to a short list. The University of Sheffield describes it as having [the same sections as a traditional CV, only briefer](${SHEFFIELD}), because the detail sits in the skills section.`,
            `LSE's careers blog says it can be useful [if you are changing career or have worked across many sectors](${LSE}). Its weakness: the reader cannot easily tell where or when you did each thing, and may wonder why.`,
          ],
        },
        {
          heading: "Combination (also called hybrid)",
          blocks: [
            "Three to five relevant skills with proof come first, then a normal dated work history. You choose the first impression, and the reader can still check everything. Its weakness: it gets long and repetitive if the same achievement appears in both halves.",
          ],
        },
      ],
    },
    {
      heading: "The same person in all three formats",
      blocks: [
        "Descriptions of formats are hard to picture, so here is one invented candidate. Priya has been a restaurant supervisor for four years, worked in a call centre before that, and is applying for an office job as an events coordinator.",
      ],
      subsections: [
        {
          heading: "Version 1: reverse chronological",
          blocks: [
            {
              list: [
                "Summary: Restaurant supervisor with four years' experience running private events for up to 60 guests.",
                "Restaurant Supervisor, The Old Tannery, Bristol. June 2022 to present",
                "Lead a front-of-house team of 8 on evening shifts",
                "Plan two or three private events a month, from first enquiry to final invoice",
                "Call Centre Adviser, Severn Energy, Bristol. May 2020 to May 2022",
                "Handled about 50 customer calls a day",
              ],
            },
            "This is clear and easy to trust. But the first bold words on the page are \"Restaurant Supervisor\", and the events work is the second bullet. A quick reader could miss it.",
          ],
        },
        {
          heading: "Version 2: skills-based",
          blocks: [
            {
              list: [
                "Event planning: planned private events for up to 60 guests, from enquiry to invoice",
                "Team leadership: led a team of 8",
                "Customer service: handled about 50 calls a day",
                "Employment: restaurant supervisor; call centre adviser",
              ],
            },
            "Event planning now comes first, but new questions appear. Were those events part of a job, or a favour for friends? Last month, or in 2020? The reader has to guess, and has other CVs to read.",
          ],
        },
        {
          heading: "Version 3: combination",
          blocks: [
            {
              list: [
                "Summary: Events coordinator with four years' experience of planning private events in a busy restaurant.",
                "Event planning: two or three private events a month at The Old Tannery since 2022, for up to 60 guests, from first enquiry to final invoice",
                "Supplier coordination: book florists, musicians and equipment hire, and agree delivery times",
                "Restaurant Supervisor, The Old Tannery, Bristol. June 2022 to present",
                "Lead a front-of-house team of 8 on evening shifts",
                "Call Centre Adviser, Severn Energy, Bristol. May 2020 to May 2022",
                "Handled about 50 customer calls a day",
              ],
            },
            "For Priya, this is the best of the three. The relevant work comes first, each claim says where and when it happened, and the jobs are still there with their dates.",
            "One correction before she sends it. Her job title is not \"events coordinator\", so the summary should not suggest that it is:",
            {
              before:
                "Events coordinator with four years' experience of planning private events in a busy restaurant.",
              after:
                "Restaurant supervisor moving into events coordination, with four years' experience of planning private events for up to 60 guests.",
              why: "The first version claims a title she has never held, and the work history below contradicts it. The second is accurate and still puts events in the first line.",
            },
          ],
        },
      ],
    },
    {
      heading: "Which CV format should you use?",
      blocks: [
        "Ask one question: does my most recent job help me get this one?",
        {
          list: [
            "Yes, it is in the same field: reverse chronological.",
            "Partly, because the relevant work is hidden inside another job: combination.",
            "No, you are changing field: combination, with courses and projects near the top. Our [career change CV guide](/blog/career-change-cv) has examples for five common moves.",
            "You are a student or have just graduated: reverse chronological, with education first. See [how to write a CV with no experience](/blog/cv-with-no-experience).",
            "You have a gap: reverse chronological, with [a short, honest line about the gap](/blog/explain-career-gap-on-cv). A format that hides the dates draws attention to them.",
            "You are applying for an academic post: follow the conventions of your field, which usually mean a longer CV with publications and teaching.",
          ],
        },
        "If the employer asks for a skills-based CV or supplies a template, use it. Their instructions beat any general advice, including ours.",
      ],
    },
    {
      heading: "What order should the sections go in?",
      blocks: [
        "For a reverse chronological CV with some work experience behind you:",
        {
          list: [
            "Name and contact details: phone, email, town, and a LinkedIn or portfolio link if it helps",
            "Summary: two to four lines ([how to write one](/blog/how-to-write-a-cv-summary))",
            "Work experience: newest first ([how to write each entry](/blog/work-experience-on-cv))",
            "Education and training",
            "Skills: tools, languages and certificates you can back up",
            "Optional: volunteering, publications or interests, if they add something",
          ],
        },
        "For a combination CV, add \"Relevant skills\" between the summary and the work experience, and leave out the separate skills list at the end unless it holds something new.",
        "This order is a default. If the ad insists on a licence or a professional registration, move it up to the summary, so nobody has to look for it on page two.",
      ],
    },
    {
      heading: "Font, margins and spacing",
      blocks: [
        "Even university careers services disagree on the details, which tells you that no single setting wins or loses a job:",
        {
          list: [
            `Font size: York suggests [10 to 12 points in a font such as Arial or Calibri](${YORK}). Warwick recommends [Calibri at 11 and nothing below 10](${WARWICK}). Newcastle asks for [at least 11 for the main content](${NEWCASTLE}). Eleven satisfies all three.`,
            `Margins: Word's standard margins are a safe start. If a few lines spill over, Birmingham's careers advice is to [switch to the "Narrow" setting](${BIRMINGHAM}).`,
            "Headings: the same size and style each time, a little larger than the text.",
            "Dates: one style throughout, such as \"June 2022 to present\", always in the same place.",
            "Colour: one dark accent colour is fine. Print the page in black and white to check that it still reads well.",
          ],
        },
        "If the CV only fits when the text is tiny, the problem is the content and not the format. Cut the weakest bullets first. The [CV length checker](/tools/cv-length-checker) shows how yours compares with what is usual for your experience.",
      ],
    },
    {
      heading: "One column or two?",
      blocks: [
        "Choose one. Two-column templates look tidy, but some software reads straight across the page and mixes the sidebar into your jobs. This is what that can look like:",
        {
          before:
            "Excel Restaurant Supervisor French Lead a team of 8 First aid June 2022 to present",
          after:
            "Restaurant Supervisor, June 2022 to present. Lead a team of 8. Skills: Excel, French, first aid.",
          why: "In the first version, a sidebar of skills has been merged with the job next to it, line by line. In a single column, the text can only be read in one order.",
        },
        "To test your own file, select all the text, copy it and paste it into a plain text editor. If it comes out in the right order, you are probably fine. Our guide to the [ATS-friendly CV](/blog/ats-friendly-cv) covers the other things that confuse the software.",
      ],
    },
    {
      heading: "PDF or Word?",
      blocks: [
        `Do what the ad says. If it says nothing, a PDF keeps your layout the same on every screen. TARGETjobs points out an exception: [large employers and recruitment agencies may prefer Word](${TARGETJOBS}), because of the software they use to scan CVs. Keep both versions ready, and export the PDF from your document rather than scanning a printed page.`,
        "Give the file a name that makes sense in someone else's downloads folder:",
        {
          before: "cv_final_v3 (2).pdf",
          after: "Priya-Nair-CV-Events-Coordinator.pdf",
          why: "The first name could belong to anyone. The second can be found again by name or by job.",
        },
      ],
    },
    {
      heading: "Check the format in five minutes",
      blocks: [
        {
          list: [
            "Look at the page for ten seconds, then look away. Do you remember the most relevant fact? If not, move it up.",
            "Every skill you claim says where you used it.",
            "Every job has a title, an employer and dates.",
            "The copied text reads in the right order.",
            "It looks right on a phone and on paper.",
          ],
        },
        "A good format makes strong content easy to find, but it cannot replace it. Once the layout is settled, [run your CV through our free analyzer](/) for a score, a verdict and advice on what to improve.",
      ],
    },
  ],
  faq: [
    {
      question: "What is the best CV format in the UK?",
      answer:
        "Reverse chronological for most people: summary, work experience with the newest job first, education, then skills. Consider a combination format if your most relevant experience is not in your latest job.",
    },
    {
      question: "Is a skills-based CV a bad idea?",
      answer:
        "Not always, but it is rarely the best choice. It separates your skills from the jobs where you used them, so the reader cannot check them easily. A combination CV gives your skills the same prominence and keeps the dates.",
    },
    {
      question: "What is the difference between a functional and a combination CV?",
      answer:
        "Both put skills first. A functional CV then reduces your jobs to a brief list, while a combination CV follows with a full work history, including dates and achievements.",
    },
    {
      question: "What font size should a CV be?",
      answer:
        "Between 10 and 12 points for the main text, with slightly larger headings. Eleven points in a plain font such as Calibri or Arial is a safe choice.",
    },
    {
      question: "Can I use a CV template?",
      answer:
        "Yes, if it has one column, real text and standard headings. Avoid skill bars, icons that replace words, and text boxes. Paste the text into a plain text editor to check that it reads in order.",
    },
    {
      question: "Should education or work experience come first?",
      answer:
        "Put first whichever is the stronger argument for this job. That is usually education for students and recent graduates, and work experience for everyone else.",
    },
  ],
};

export default post;
