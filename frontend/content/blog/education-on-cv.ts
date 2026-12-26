import type { Post } from "@/lib/posts";

const post: Post = {
  slug: "education-on-cv",
  title: "How to write education on a CV (including an unfinished degree)",
  description:
    "Where the education section goes, what to write for a degree, A levels and GCSEs, and how to handle predicted grades, a 2:2, an unfinished degree or a foreign diploma.",
  date: "2026-12-26",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "List your qualifications with the most recent first. For each one, give the qualification and subject, the institution, the dates, and the grade if it helps or if the employer asks for it. Put the section near the top if you are a student or a recent graduate, and below your work experience once you have a couple of years of relevant jobs.",
        "A standard entry fits on one line:",
        "\"BSc Economics, 2:1, University of Leeds, 2023 to 2026\"",
        "The difficult cases are the ones that line does not cover: a degree you are still doing, one you left, a grade you are not proud of, or a diploma nobody in this country recognises. Each has a simple, honest wording, given below. The examples use UK qualifications, but the principles work elsewhere.",
      ],
    },
    {
      heading: "Where to put education on your CV",
      blocks: [
        "Ask which is the better proof that you can do this job: your studies or your work? That one goes first.",
        {
          list: [
            "Student, school leaver or recent graduate: education first, straight after your profile.",
            "Recent graduate with a relevant placement or job: experience can go first. A year in a lab says more to a lab than the degree does.",
            "Two or more years of relevant work: education goes after experience, and shrinks to a line or two.",
            "Career changer who has just retrained: put the new qualification near the top and older ones at the end. Our guide to the [career change CV](/blog/career-change-cv) shows the full order.",
            "Regulated or academic jobs: if the qualification is a condition of the job, as in nursing, teaching or law, make it visible on the first page, whatever your experience.",
          ],
        },
        "Use the plain heading \"Education\", or \"Education and training\" if you include courses. Both people and [applicant tracking systems](/blog/ats-friendly-cv) look for it.",
      ],
    },
    {
      heading: "How to write each qualification",
      blocks: [],
      subsections: [
        {
          heading: "A finished degree",
          blocks: [
            "Start with the qualification, not the dates: it is what the reader is looking for. If you graduated recently, add one or two lines that connect the degree to the job. A dissertation, a project or a piece of equipment you used says more than a list of module names, because everyone on your course took similar modules.",
            {
              before:
                "2023-2026: University of Leeds. Modules: Microeconomics 1, Microeconomics 2, Statistics, Econometrics, Economic History, Public Policy.",
              after:
                "BSc Economics, 2:1, University of Leeds, 2023 to 2026. Dissertation: effect of bus fare changes on city-centre footfall, using five years of council data analysed in R.",
              why: "The first version never says which degree it was or how it went. The second gives an employer hiring an analyst a method, a tool and something to ask about.",
            },
          ],
        },
        {
          heading: "A degree you are still studying for",
          blocks: [
            "Write \"expected\" next to the end date and \"predicted\" next to the grade, so nobody can mistake them for results:",
            "\"BEng Mechanical Engineering, University of Sheffield, 2024 to 2027 (expected). Predicted 2:1.\"",
            "Use a predicted grade only if it is based on something: marks so far, or what your tutor has told you. If you do not have one, give a real result instead, such as \"Second-year average: 64%\".",
          ],
        },
        {
          heading: "A levels, BTECs and GCSEs",
          blocks: [
            "How much to show depends on what came after:",
            {
              list: [
                "At school or just left: list your A levels or BTEC with subjects and grades, and summarise your GCSEs in one line.",
                "At university or a recent graduate: keep the A levels on one line. Keep GCSEs only if the ad asks for them, usually English and maths.",
                "Several years into work with a degree: you can drop both, unless the ad asks.",
                "Several years into work without a degree: show your highest qualification, and leave out the levels below it.",
              ],
            },
            {
              before:
                "GCSEs: English Language 6, English Literature 5, Maths 6, Biology 5, Chemistry 5, Physics 4, French 4, Geography 6, Art 7 (each on its own line)",
              after: "9 GCSEs at grades 7 to 4, including Maths (6) and English Language (6)",
              why: "One line instead of nine, with the two grades employers most often ask for. The space goes to a part-time job or a project.",
            },
          ],
        },
        {
          heading: "Professional qualifications and short courses",
          blocks: [
            "A qualification the job requires, such as an accounting, teaching or safety certificate, deserves its own line with the awarding body and the date. Say if it is in progress: \"AAT Level 3, in progress, exams booked for June 2027\".",
            "Be stricter with short online courses. Keep the two or three that match the job, and drop the rest. If you built something during the course, mention that rather than the certificate.",
          ],
        },
      ],
    },
    {
      heading: "How to put an unfinished degree on a CV",
      blocks: [
        "Leaving a degree is common, and it does not have to be hidden. The one real mistake is wording that lets the reader believe you graduated. \"University of Bristol, Biology, 2022 to 2024\" with nothing else does exactly that, and the question will come up at the interview or in a background check.",
      ],
      subsections: [
        {
          heading: "First, check whether you left with an award",
          blocks: [
            "Many universities give a lower award to students who leave part-way. At the Open University, for example, [120 credits can earn a Certificate of Higher Education and 240 credits a Diploma of Higher Education](https://help.open.ac.uk/using-certificate-or-diploma-of-higher-education-to-progress-your-career). Rules differ, so ask your old university or look at your transcript. If you have one, you hold a completed qualification, and you can list it as such:",
            "\"Certificate of Higher Education in Biology, University of Bristol, 2022 to 2023\"",
          ],
        },
        {
          heading: "If there was no award",
          blocks: [
            "Say what you completed, and stop there. The reason for leaving does not belong on a CV.",
            {
              before: "BSc Biology, University of Bristol, 2022 to 2024 (dropped out for personal reasons)",
              after:
                "Biology, University of Bristol, 2022 to 2024. Completed two years of a three-year BSc, including statistics and 120 hours of lab work.",
              why: "The first version claims a degree, then apologises. The second is just as honest, but puts the attention on what you did learn.",
            },
          ],
        },
        {
          heading: "When to leave it out",
          blocks: [
            "If you left after a few weeks, or it was long ago and has nothing to do with the job, you can leave it out. Two exceptions: when removing it opens a gap that raises more questions than the course would (see [how to explain a career gap](/blog/explain-career-gap-on-cv)), and when an application form asks for all your education. In that case, answer in full.",
            "Prepare one calm sentence for the interview: \"I realised after two years that I preferred working with customers to working in a lab, so I took a job in sales and stayed.\"",
          ],
        },
      ],
    },
    {
      heading: "Should you put a 2:2 or a third on your CV?",
      blocks: [
        "It is your choice, as long as you do not change it. You can write \"BA History, University of Kent, 2023 to 2026\" with no grade, but recruiters who care may notice, and some will assume the worst. A sensible rule:",
        {
          list: [
            "The ad sets a minimum grade: state yours. Hiding it only delays the answer.",
            "You are a recent graduate and the ad says nothing: a 2:2 can be shown or left out. If one part was strong, use it: \"Dissertation mark: 68%\".",
            "You have a few years of experience: leave it out. Your work now says more.",
          ],
        },
        "The grade also closes fewer doors than it used to. In the Institute of Student Employers' 2025 survey, [47% of employers asked for a 2:1](https://luminate.prospects.ac.uk/early-careers-recruitment-in-2025-integrity-inclusion-entry-standards), down from 71% in 2015/16. The survey covered 155 employers, so it describes organised graduate recruitment better than small companies.",
        "Never round up. Prospects, the UK graduate careers service, says that [changing a 2:2 to a 2:1 counts as degree fraud](https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/how-to-write-a-cv/). It also runs Hedd, a service employers use to check degrees with universities.",
      ],
    },
    {
      heading: "How to write a qualification from another country",
      blocks: [
        "Keep the original name, then add a short explanation in the reader's language. Do not simply replace it with a local title, because the name on your CV should match the one on your certificate.",
        {
          before: "Licence LEA, Université Lyon 2, mention Bien",
          after:
            "Licence in Applied Foreign Languages (three-year bachelor's-level degree), Université Lyon 2, France, 2022 to 2025. Awarded with honours (mention Bien).",
          why: "A British recruiter could read \"Licence\" as a permit. The rewrite gives the level, the length and the country in a few words.",
        },
        "For a UK employer who wants formal proof of level, UK ENIC sells a [Statement of Comparability](https://www.enic.org.uk/qualifications/soc). It compares the level of your qualification with UK ones, but does not convert your grades. Check that the employer needs it before you pay. For other differences between countries, see [CV vs resume](/blog/cv-vs-resume).",
      ],
    },
    {
      heading: "A complete example for each stage",
      blocks: [],
      subsections: [
        {
          heading: "School leaver",
          blocks: [
            {
              list: [
                "A levels: Maths (B), Business (B), Geography (C), Parkside Sixth Form, 2024 to 2026",
                "8 GCSEs at grades 8 to 5, including English Language (6) and Maths (7), Parkside School, 2024",
              ],
            },
          ],
        },
        {
          heading: "Recent graduate",
          blocks: [
            {
              list: [
                "BSc Computer Science, 2:1, University of Leicester, 2023 to 2026",
                "Final project: a booking app for a community sports hall, built with three other students in Python and React",
                "A levels: Computer Science (A), Maths (B), Physics (C), 2023",
              ],
            },
            "Little work experience to go with it? Start with [how to write a CV with no experience](/blog/cv-with-no-experience).",
          ],
        },
        {
          heading: "Experienced professional",
          blocks: [
            {
              list: [
                "CIPD Level 5 Associate Diploma in People Management, 2021",
                "BA English Literature, University of Exeter, 2014",
              ],
            },
            "Two lines are enough. If you worry that a graduation year reveals your age, you can leave the year out.",
          ],
        },
      ],
    },
    {
      heading: "Check the section before you send it",
      blocks: [
        {
          list: [
            "Every qualification the ad requires is there, using the ad's wording where it is accurate.",
            "Anything unfinished says \"expected\", \"in progress\" or \"completed two years of\".",
            "Titles, grades and dates match your certificates.",
            "The dates leave no accidental gap with your work experience.",
            "The section takes less space than your experience, unless you have just finished studying.",
          ],
        },
        "The [CV keyword checker](/tools/cv-keyword-checker) compares your CV with a job ad, which helps with the first point. To see whether the rest of the CV is as clear as this section, [run it through our free analyzer](/): it gives you a score and tells you what to fix first.",
      ],
    },
  ],
  faq: [
    {
      question: "Should education go before work experience on a CV?",
      answer:
        "Yes if you are a student or recent graduate and your studies are your best evidence. Once you have a couple of years of relevant work, put experience first.",
    },
    {
      question: "Do I need to put GCSEs on my CV?",
      answer:
        "Only if you have recently left school, they are your highest qualification, or the job ad asks for them. One line with the number, the range of grades, and your English and maths results is enough.",
    },
    {
      question: "Can I put a degree I did not finish on my CV?",
      answer:
        "Yes, if it is clear that you did not finish it. Write \"Completed two years of a three-year BSc\", or list the certificate or diploma you received when you left.",
    },
    {
      question: "How do I write a degree I have not finished yet?",
      answer:
        "Add \"expected\" after the end date, for example \"2024 to 2027 (expected)\", and \"predicted\" before the grade if you include one.",
    },
    {
      question: "What if I have no qualifications?",
      answer:
        "Leave the section out rather than writing \"None\", and use the space for experience, skills and training received at work, such as food hygiene, first aid or a forklift licence. If a form asks, answer truthfully.",
    },
  ],
};

export default post;
