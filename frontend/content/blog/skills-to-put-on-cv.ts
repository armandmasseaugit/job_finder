import type { Post } from "@/lib/posts";

const post: Post = {
  slug: "skills-to-put-on-cv",
  title: "What skills to put on a CV (and how to prove them)",
  description:
    "How to choose the skills for your CV from the job ad, how to format the skills section, how to prove each skill in your experience, what to leave out, and examples for common jobs.",
  date: "2026-12-16",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Put the skills the job ad asks for that you can genuinely prove, and nothing else. In practice that means six to twelve specific hard skills and tools (software, methods, languages, certifications), grouped under a few clear labels, plus the two or three soft skills the role depends on, shown through results in your experience rather than listed as adjectives. Every skill in the list should appear again somewhere in your experience, projects or education, with evidence.",
        "Below: the difference between hard skills, soft skills and tools, a method to pick the right ones from a job ad, how to lay out the section (with before and after rewrites), how to prove skills in your bullet points, what to leave out, and short examples for common jobs.",
      ],
    },
    {
      heading: "Hard skills, soft skills and tools: what each one means on a CV",
      blocks: [
        "Most guides split skills into two groups. On a CV it is more useful to think in three, because each one is written and checked differently.",
        {
          list: [
            "Hard skills: teachable abilities you can test. Financial modelling, SQL, phlebotomy, contract drafting, technical SEO, forklift operation, fluent German.",
            "Tools: the named software, systems and equipment you use those skills with. Excel, Salesforce, Figma, SAP, Python, Epic, AutoCAD. Recruiters and applicant tracking systems often search for these exact names.",
            "Soft skills: how you work with people and problems. Communication, stakeholder management, prioritisation, negotiation, coaching, handling difficult customers.",
          ],
        },
        "Hard skills and tools belong in the skills section, because a recruiter can read them in one glance and check them in an interview. Soft skills are different: anyone can write \"excellent communicator\", so the word alone proves nothing. They belong in your experience, as the reason a result happened. More on that below.",
      ],
    },
    {
      heading: "How to choose which skills to put on your CV",
      blocks: [
        "The best skills section is not a list of everything you can do. It is the overlap between what the employer asks for and what you can prove. Here is a method that takes ten minutes per application.",
      ],
      subsections: [
        {
          heading: "1. Pull the skills out of the job ad",
          blocks: [
            "Copy the job ad into a document and highlight every skill, tool, method and qualification it mentions. Pay most attention to the requirements list and to anything repeated. Then sort what you highlighted into \"must have\" (in the requirements, or mentioned more than once) and \"nice to have\".",
            "Our free [CV keyword checker](/tools/cv-keyword-checker) does the comparison for you: paste the job ad and your CV, and it shows which terms from the ad your CV already contains and which are missing.",
          ],
        },
        {
          heading: "2. Keep only what you can prove",
          blocks: [
            "For each skill on the list, ask: could I describe a specific time I used this, and what came of it? If yes, it goes on the CV. If you have only watched a tutorial, leave it out or put it under \"currently learning\" with a project to show. Interviewers ask about the skills you list, and a skill you cannot talk about costs you more than a missing one.",
          ],
        },
        {
          heading: "3. Use the employer's words",
          blocks: [
            "If the ad says \"stakeholder management\" and your CV says \"working with partners\", a recruiter skimming quickly, or an [applicant tracking system](/blog/ats-friendly-cv) searching for keywords, may miss the match. Use the same term when it honestly describes what you did. Write the full name once if the ad uses it (\"search engine optimisation (SEO)\"), then the short form.",
          ],
        },
        {
          heading: "4. Order by relevance, not by how proud you are",
          blocks: [
            "Put the skills the job needs most at the start of each group. A data analyst applying to a finance team should lead with Excel and SQL, not with the machine learning course they enjoyed most. For the full process of adapting your CV to each ad, see [how to tailor your CV to a job description](/blog/tailor-cv-to-job-description).",
          ],
        },
      ],
    },
    {
      heading: "How to format the skills section",
      blocks: [
        "Keep it short, scannable and checkable. A few rules cover most cases:",
        {
          list: [
            "Group skills under two to four plain labels, such as \"Technical\", \"Tools\", \"Languages\", \"Certifications\". Labels make a list of twelve items readable in seconds.",
            "Be specific: \"Excel (pivot tables, Power Query, XLOOKUP)\" says more than \"Microsoft Office\".",
            "Give levels only where there is a standard scale. For languages, use a recognised one such as CEFR levels (B2, C1) or plain words like \"fluent\" and \"conversational\". For software, skip the levels.",
            "No skill bars, star ratings or percentages. \"Python: 80%\" cannot be checked, and charts are often unreadable for applicant tracking systems.",
            "Use real text in a single column, with a standard heading such as \"Skills\" or \"Key skills\".",
            "Place it after the profile when skills are your main selling point (technical roles, career changers), otherwise after experience.",
          ],
        },
        {
          before:
            "Skills: Communication, Teamwork, Hard-working, Problem solving, Microsoft Office, Social media, Leadership, Fast learner, Attention to detail",
          after:
            "Marketing: email campaigns, A/B testing, copywriting, paid social (Meta Ads). Tools: HubSpot, Google Analytics 4, Canva, Excel (pivot tables). Languages: English (native), Spanish (C1)",
          why: "The original mixes personality traits with vague tool names, and none of it can be checked. The rewrite groups specific, searchable skills and tools under labels, keeps languages with a recognised level, and leaves the soft skills to the experience section, where they can be proven.",
        },
      ],
    },
    {
      heading: "How to prove your skills in the experience section",
      blocks: [
        "The skills section is a claim. The experience section is the evidence. A recruiter who sees \"SQL\" in your skills will look for it in your jobs or projects, and will trust it far more when it comes with a result. A simple pattern for each bullet point: action, skill or tool, result.",
        {
          before: "Responsible for reporting using Excel and SQL.",
          after:
            "Rebuilt the weekly sales report with SQL and Excel Power Query, cutting preparation time from a day to under an hour.",
          why: "The skills are the same, but now they are attached to a task and an outcome the reader can picture. Numbers are illustrative: use your own.",
        },
        "Soft skills work the same way. Instead of naming them, describe a situation where they made the difference.",
        {
          before: "Excellent communication and stakeholder management skills.",
          after:
            "Ran a fortnightly update with the sales, finance and product leads during the CRM migration, so all three teams signed off the new process before launch.",
          why: "Nobody believes a self-description. A specific situation with several stakeholders and a clear outcome lets the recruiter conclude \"good communicator\" on their own.",
        },
        {
          before: "Good leadership skills.",
          after: "Trained and supervised four new team members over the busy season; all four passed their probation.",
          why: "Leadership shown through people and an outcome, not claimed as a trait.",
        },
        "If you are short of results, see [how to show results with numbers on your CV](/blog/quantify-achievements-on-cv), and for stronger openings to each bullet, the list of [action verbs that make a CV stronger](/blog/action-verbs-for-cv) and the free [action verb finder](/tools/action-verb-finder).",
      ],
    },
    {
      heading: "Skills to leave off your CV",
      blocks: [
        "Some skills take space without adding anything, and a few actively hurt.",
        {
          list: [
            "Generic traits: \"hard-working\", \"motivated\", \"team player\", \"fast learner\", \"detail-oriented\". Every candidate writes them, so they carry no information.",
            "Baseline skills for the role: email, internet browsing, \"Microsoft Word\" for an office job. Listing them suggests you have little else to show.",
            "Outdated tools, unless the employer still uses them: they can make the rest of your profile look old.",
            "Skills you cannot talk about in an interview, including anything you added only to match a keyword.",
            "Skills unrelated to the job, unless they are unusual and say something about you, in which case an interests line is a better place.",
          ],
        },
        "Cutting these makes the remaining skills easier to see. If your CV feels crowded, the [CV length checker](/tools/cv-length-checker) shows how your page count compares with what recruiters expect.",
      ],
    },
    {
      heading: "Examples of skills sections for common jobs",
      blocks: [
        "These are starting points, not lists to copy. Keep the ones the job ad mentions and you can prove, and add the specific tools the employer uses.",
      ],
      subsections: [
        {
          heading: "Software developer",
          blocks: [
            "Languages: TypeScript, Python, SQL. Frameworks: React, Node.js, Django. Practices: automated testing, code review, CI/CD. Tools: Git, Docker, AWS (or the cloud the ad names). In experience, prove it with what you built, for whom and what changed: speed, reliability, users served.",
          ],
        },
        {
          heading: "Data analyst",
          blocks: [
            "Analysis: SQL, Excel (pivot tables, Power Query), statistics, A/B test analysis. Visualisation: Power BI or Tableau. Programming: Python (pandas). In experience, show the decision your analysis supported, not just the dashboard you made.",
          ],
        },
        {
          heading: "Customer service or retail",
          blocks: [
            "Skills: handling complaints, upselling, cash handling, stock control, opening and closing procedures. Tools: the point-of-sale or ticketing system you used (for example Zendesk). Languages, if customers speak them. In experience, use what you can count: customers per day, ratings, complaints resolved.",
          ],
        },
        {
          heading: "Nurse or healthcare assistant",
          blocks: [
            "Clinical: medication administration, wound care, patient observations, care planning, infection control. Systems: the electronic patient record you used. Registration and certifications with their numbers or dates where relevant. In experience, give the setting (ward type, number of beds or patients) so the reader can picture your workload.",
          ],
        },
        {
          heading: "Project or product manager",
          blocks: [
            "Methods: Agile (Scrum, Kanban), roadmapping, user research, prioritisation, budgeting. Tools: Jira, Confluence, Miro, Excel. Certifications if the ad asks for them (for example PRINCE2 or a Scrum certification). In experience, show scope (team size, budget, timeline) and what shipped.",
          ],
        },
      ],
    },
    {
      heading: "A quick check before you send it",
      blocks: [
        "Read your skills section and, for each item, find where it is proven elsewhere on the CV. If you cannot find it, either add a bullet that shows it or remove the skill. Then compare the section with the job ad one more time. When you are done, you can [run your CV through the analyzer](/) for a free score and specific advice on what to fix, including vague skills and missing evidence.",
        "If you are starting out, [how to write a CV with no experience](/blog/cv-with-no-experience) shows how to prove skills from projects, volunteering and part-time jobs, and if you are changing field, [how to write a CV for a career change](/blog/career-change-cv) covers transferable skills in detail.",
      ],
    },
  ],
  faq: [
    {
      question: "How many skills should I put on my CV?",
      answer:
        "Usually six to twelve in the skills section, grouped under a few labels. Fewer, well-chosen skills that match the job ad are more convincing than a long list nobody reads to the end.",
    },
    {
      question: "Should I put soft skills in the skills section?",
      answer:
        "Mostly no. Two or three that the job ad stresses can appear in your profile, but the convincing place for soft skills is the experience section, shown through a situation and a result.",
    },
    {
      question: "Where should the skills section go on a CV?",
      answer:
        "After the profile if your skills are your strongest argument, for example in technical roles or when changing career. Otherwise after your experience. Either way, use a plain heading like \"Skills\" so recruiters and applicant tracking systems find it.",
    },
    {
      question: "Should I rate my skills with stars or percentages?",
      answer:
        "No. Self-ratings cannot be checked, invite awkward questions (\"why only 60% in Excel?\"), and are often unreadable for applicant tracking systems. Use specifics instead, and recognised levels for languages.",
    },
    {
      question: "Can I list skills I am still learning?",
      answer:
        "Yes, if you are honest about the level and can show something: a course with a final project, a personal project or a certification in progress. Label them clearly, for example \"Currently learning: Power BI (course project linked)\".",
    },
    {
      question: "Do I need a different skills section for every application?",
      answer:
        "You need a slightly different one. Keep a master list of everything you can prove, then pick and reorder the skills for each job ad. It takes a few minutes and makes the CV read as written for that role.",
    },
  ],
};

export default post;
