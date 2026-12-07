import type { Post } from "@/lib/posts";

const BOCK = "https://qz.com/201088";

const post: Post = {
  slug: "quantify-achievements-on-cv",
  title: "How to show results with numbers on your CV (even if you think you have none)",
  description:
    "Where to find the numbers behind your work, how to estimate them honestly, and how to write them into CV bullets, with before and after examples for nurses, teachers, developers, admin and retail roles.",
  date: "2026-12-07",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Put a number in a CV bullet when it shows the scale of your work or the change you caused: how much, how many, how fast, how often, or compared with what. Write each bullet as result, measure, method: what got better, by how much, and what you did. If you do not have exact figures, use honest estimates you could explain in an interview (\"about 40 calls a day\"). If a result really cannot be counted, show scope, a before and after state, or recognition instead.",
        "Everyone has numbers. Most people just have not gone looking for them. This guide shows where to look, how to write them, and how not to overdo it.",
      ],
    },
    {
      heading: "Why numbers make a bullet stronger",
      blocks: [
        "A recruiter reading \"Managed customer accounts\" cannot tell whether you handled three small clients or the company's largest contracts. \"Managed 25 business accounts worth about £1.2M a year\" answers that question in the same line. A number gives scale, makes a claim checkable, and lets the reader compare you with other candidates without guessing.",
        "Numbers also force better writing. You cannot add a figure to \"Responsible for social media\" without first deciding what you actually achieved there. That is why the most common fix in our guide to [common CV mistakes](/blog/common-cv-mistakes) is turning duties into results.",
      ],
    },
    {
      heading: "A formula for each bullet: result, measure, method",
      blocks: [
        `In a 2014 LinkedIn post, Laszlo Bock, then head of people operations at Google, suggested writing every achievement as [\"accomplished X as measured by Y by doing Z\"](${BOCK}). You do not need to use those words, but checking that each bullet has the three parts is a reliable test:`,
        {
          list: [
            "Result (X): what improved, was delivered or was avoided.",
            "Measure (Y): the number that shows it, ideally with a baseline (\"from 12 to 4 days\", not just \"to 4 days\").",
            "Method (Z): what you personally did to cause it.",
          ],
        },
        {
          before: "Handled supplier invoices for the finance team.",
          after:
            "Cleared a backlog of about 400 overdue supplier invoices in 6 weeks by introducing a weekly matching routine with purchasing, bringing late-payment reminders down from several a week to none.",
          why: "Result (backlog cleared), measure (about 400 invoices, 6 weeks, reminders down to none), method (a weekly matching routine). Start the bullet with a strong verb: see our list of [action verbs for a CV](/blog/action-verbs-for-cv).",
        },
      ],
    },
    {
      heading: "Six kinds of numbers you probably already have",
      blocks: [
        "When people say they have no numbers, they are usually thinking only of money. Go through these six types for each role on your CV:",
      ],
      subsections: [
        {
          heading: "1. Money",
          blocks: [
            "Revenue generated, costs saved, budget managed, value of contracts, size of deals. If the figures are confidential, use a percentage or an order of magnitude (\"a six-figure budget\").",
          ],
        },
        {
          heading: "2. Time",
          blocks: [
            "Hours saved per week, turnaround cut from days to hours, projects delivered ahead of a deadline, onboarding shortened. Time saved is easy to estimate and rarely confidential.",
          ],
        },
        {
          heading: "3. Volume",
          blocks: [
            "Customers served per day, tickets resolved per week, invoices processed per month, events organised per year, lines of a product range managed. Volume shows the load you can carry.",
          ],
        },
        {
          heading: "4. Scope and scale",
          blocks: [
            "Size of the team you led or trained, number of sites, users, countries, students or patients you were responsible for. Scope works even when there is no \"result\" to report.",
          ],
        },
        {
          heading: "5. Quality",
          blocks: [
            "Error rates reduced, complaint numbers, customer satisfaction scores, audit results, defects caught before release, repeat business. Quality figures often live in reports nobody shows you, so ask for them.",
          ],
        },
        {
          heading: "6. Rank and frequency",
          blocks: [
            "Top performer out of a team of 12, chosen twice to train new hires, promoted within 18 months, asked to present to the board every quarter. Rankings and repeated selection signal trust without needing a business metric.",
          ],
        },
      ],
    },
    {
      heading: "How to find your numbers",
      blocks: [
        "Spend thirty minutes digging before you write. Good places to look:",
        {
          list: [
            "Performance reviews, objectives and bonus letters: they usually state targets and whether you met them.",
            "Dashboards, CRM, ticketing or sales tools you used: export or screenshot your own figures while you still have access.",
            "Old emails and chat messages: congratulations, project wrap-ups and launch announcements often contain figures.",
            "Your calendar: count recurring meetings you ran, training sessions you gave, clients you met.",
            "Colleagues and former managers: ask what changed after your project, and what the team would have done without it.",
          ],
        },
        "Then ask yourself four questions about each role: What did I do more of, faster, or with fewer errors than before? Who used what I built? What would have gone wrong without me? What was I trusted with that others were not?",
      ],
    },
    {
      heading: "Estimating honestly",
      blocks: [
        "An estimate is fine. An invented number is not. The difference is whether you can explain how you got it. Some rules:",
        {
          list: [
            "Round down, not up, and use \"about\", \"over\" or a range (\"30 to 40 calls a day\") when you are not sure.",
            "Base it on something real: an average week times the number of weeks, a figure from a report, a count from your calendar.",
            "Prefer percentages for confidential figures, and never disclose information your employer considers secret.",
            "Only claim the share that was yours. \"Contributed to a 15% sales increase\" is different from \"increased sales by 15%\".",
            "Rehearse the story behind each number. Interviewers often ask \"How did you measure that?\", and a confident answer adds credibility.",
          ],
        },
      ],
    },
    {
      heading: "Before and after, by job",
      blocks: [
        "The figures below are illustrative. Use your own, from the sources above.",
      ],
      subsections: [
        {
          heading: "Nurse",
          blocks: [
            {
              before: "Provided patient care on a busy ward.",
              after:
                "Cared for 8 to 10 patients per shift on a 28-bed acute medical ward; mentored 5 student nurses through their placements.",
              why: "Clinical roles rarely have revenue figures, but they have ratios, bed counts and mentoring. Scope does the work here.",
            },
          ],
        },
        {
          heading: "Teacher",
          blocks: [
            {
              before: "Taught maths to secondary school students.",
              after:
                "Taught maths to five classes (about 140 students, ages 11 to 16); introduced weekly low-stakes quizzes that the department adopted for all Year 9 classes.",
              why: "Class sizes, age ranges and adoption by colleagues show both load and influence. Add exam results only if you can source them.",
            },
          ],
        },
        {
          heading: "Software developer",
          blocks: [
            {
              before: "Worked on improving the performance of the website.",
              after:
                "Cut the product page load time from about 4 s to 1.5 s by lazy-loading images and caching API responses, for a site with around 50,000 daily visitors.",
              why: "Baseline, result, method and scale in one line. \"Around\" signals an honest estimate.",
            },
          ],
        },
        {
          heading: "Administrative assistant",
          blocks: [
            {
              before: "Handled scheduling and office administration.",
              after:
                "Managed the calendars of 3 directors and organised over 60 meetings and 4 off-site events a year; set up a shared booking system that ended double-booked meeting rooms.",
              why: "Volume plus one before and after state. \"Ended double bookings\" needs no number to be convincing.",
            },
          ],
        },
        {
          heading: "Retail",
          blocks: [
            {
              before: "Worked as a sales assistant and helped customers.",
              after:
                "Served 100+ customers per shift on weekends; exceeded the monthly accessory sales target in 9 of 12 months and trained 4 new starters on the till system.",
              why: "Targets hit, frequency and training others are all countable, even in entry-level roles.",
            },
          ],
        },
      ],
    },
    {
      heading: "When a result really cannot be counted",
      blocks: [
        "Some work does not produce clean figures, especially in research, design, care or support roles. You can still show impact without a number:",
        {
          list: [
            "Before and after state: \"Replaced an undocumented manual process with a written procedure now used by the whole team\".",
            "Adoption: who uses what you made, and whether it spread to other teams.",
            "Firsts: the first in the company to do something, the first project of its kind.",
            "Recognition: an award, a client's written thanks, being asked to lead or train.",
          ],
        },
      ],
    },
    {
      heading: "Don't overdo it",
      blocks: [
        "Not every bullet needs a number. Two or three quantified bullets per recent role are plenty; a CV packed with percentages starts to look padded. Keep your strongest figure for the top of the CV as well: a single number in your [CV summary](/blog/how-to-write-a-cv-summary) frames everything below it.",
        "Once you have rewritten your bullets, [run your CV through the analyzer](/) for a free score and advice on what to fix next.",
      ],
    },
  ],
  faq: [
    {
      question: "What if my job has no numbers at all?",
      answer:
        "Look for volume (how many people, cases, requests), scope (team size, sites, budget), time and frequency. If nothing is countable, describe a clear before and after state, who adopted your work, or the recognition you received.",
    },
    {
      question: "Is it okay to estimate numbers on a CV?",
      answer:
        "Yes, if the estimate is realistic and you can explain how you got it. Round down, use \"about\" or a range, and base it on something real such as an average week or a report. Never invent a figure.",
    },
    {
      question: "Should I use percentages or absolute numbers?",
      answer:
        "Use whichever is more meaningful, and both when you can (\"from 300 to 450 leads a month, +50%\"). Percentages on small bases can mislead: a 100% increase from 2 to 4 sales is not impressive. Use percentages when absolute figures are confidential.",
    },
    {
      question: "How many bullets should include numbers?",
      answer:
        "Aim for two or three per recent role. The rest can show scope, method or recognition. A number in every line makes a CV harder to read, not stronger.",
    },
    {
      question: "Can I use numbers from a team result?",
      answer:
        "Yes, but say what your part was. \"Part of a team of 6 that cut delivery costs by 10%; I rebuilt the routing model\" is honest and still strong. Claiming the whole result as yours can backfire in an interview or a reference check.",
    },
  ],
};

export default post;
