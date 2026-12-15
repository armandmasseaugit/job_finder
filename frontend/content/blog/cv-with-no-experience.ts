import type { Post } from "@/lib/posts";

const post: Post = {
  slug: "cv-with-no-experience",
  title: "How to write a CV with no experience (with before and after examples)",
  description:
    "What to put on a CV when you have no work experience: the sections to use, the order, how to turn projects, volunteering and part-time jobs into strong bullet points, and a full example.",
  date: "2026-12-15",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "\"No experience\" almost always means \"no full-time job in this field\", not \"nothing to show\". Replace the empty work history with the evidence you do have: education, projects, part-time or casual jobs, volunteering, societies, sport, competitions and anything you have built or organised. Put your strongest section first, write each item as an achievement with a concrete result, add a skills section backed by proof, and keep the whole CV to one page.",
        "Below: what counts as experience, which sections to use and in what order, how to write bullet points for non-work activities (with before and after rewrites), a short example CV, and the mistakes that make a first CV look thin.",
      ],
    },
    {
      heading: "What counts as experience",
      blocks: [
        "Employers hiring for entry-level roles know you have not held the job before. What they look for is evidence that you can do the things the job needs: solve problems, work with other people, communicate clearly, learn quickly and turn up reliably. That evidence can come from almost anywhere. Go through this list and write down everything that applies, even if it feels small:",
        {
          list: [
            "Part-time, weekend, seasonal or casual jobs: retail, hospitality, tutoring, babysitting, delivery, warehouse work.",
            "Volunteering: charity shops, food banks, events, mentoring, helping a local club.",
            "Academic projects: a dissertation, a group project, a lab report, a case study, a design brief.",
            "Personal projects: a website, an app, a YouTube channel, a small online shop, a blog, a dataset you analysed.",
            "Societies and teams: committee roles, organising events, captaining a team, running a newsletter.",
            "Competitions, hackathons, debating, challenges, certifications and online courses with a final project.",
            "Responsibilities outside work: caring for a family member, managing a household budget, translating for relatives.",
            "Work experience placements, job shadowing and short internships, even one or two weeks long.",
          ],
        },
        "The question is not whether an activity was paid, but whether it shows a skill the employer needs. Serving tables on Saturdays shows reliability, working under pressure and dealing with customers. Running a society's social media shows writing, planning and basic analytics.",
      ],
    },
    {
      heading: "The sections to use, and in what order",
      blocks: [
        "A CV with little experience usually has five or six sections. Put the most relevant one first after your summary, because recruiters skim from the top.",
        {
          list: [
            "Contact details: name, phone, professional email, city, and a LinkedIn or portfolio link if you have one. No photo, date of birth or full address unless the local convention expects it (see [CV vs resume by country](/blog/cv-vs-resume)).",
            "Profile (summary): three or four lines saying what you are aiming for and your best proof. More on this below.",
            "Education: if it is your strongest asset, put it here, with relevant modules, projects and grades worth mentioning.",
            "Experience: one section for everything (jobs, volunteering, projects), or split it into \"Projects\" and \"Work and volunteering\" if you have several of each.",
            "Skills: technical skills, tools and languages, each one backed elsewhere on the CV.",
            "Optional: certifications, awards, or interests, but only interests that say something (\"run a 300-member book club\", not \"reading\").",
          ],
        },
        "If you have a relevant project or part-time job that is closer to the role than your degree, put Experience before Education. The order is a choice, not a rule: lead with what best proves you can do this job.",
      ],
      subsections: [
        {
          heading: "Should you use a skills-based CV?",
          blocks: [
            "A skills-based (functional) CV groups your evidence under skill headings instead of listing activities in date order. It can help when your experience is scattered, but many recruiters find it harder to read and some suspect it hides something. A safer middle ground: keep the standard reverse-chronological layout, and make every bullet point show a skill. You get the benefits of both, and the CV stays easy for [applicant tracking systems](/blog/ats-friendly-cv) to read.",
          ],
        },
      ],
    },
    {
      heading: "How to write the profile when you have no experience",
      blocks: [
        "The profile is the first thing a recruiter reads, so it should not apologise for your lack of experience. Say what you are, what you are looking for, and your two best pieces of evidence.",
        {
          before:
            "Hardworking and motivated recent graduate with excellent communication skills, looking for an opportunity to gain experience and grow in a dynamic company.",
          after:
            "Business graduate (2:1, University of Leeds) looking for a first role in marketing. Ran social media for a 400-member student society, growing its Instagram following from 300 to 1,100 in one year, and spent two summers in customer-facing retail jobs. Comfortable with Canva, Google Analytics and Excel.",
          why: "The original could describe anyone. The rewrite names the target role, gives two concrete proofs and lists tools the employer can check. The examples here are illustrative: use your own facts and numbers.",
        },
        "For more examples and a step-by-step method, see [how to write a CV summary](/blog/how-to-write-a-cv-summary).",
      ],
    },
    {
      heading: "How to turn non-work activities into strong bullet points",
      blocks: [
        "Most first CVs list duties: \"Responsible for...\", \"Helped with...\". Duties say what you were supposed to do. Achievements say what happened because you did it. Use this pattern for every bullet:",
        {
          list: [
            "Start with a strong verb: organised, built, led, trained, analysed, reduced (see [action verbs that make a CV stronger](/blog/action-verbs-for-cv)).",
            "Say what you did, specifically.",
            "End with a result: a number, an outcome, or who it helped.",
          ],
        },
        "If you think you have no numbers, you probably do: people served per shift, money raised, members recruited, pages written, grades achieved, time saved. Our guide on [showing results with numbers](/blog/quantify-achievements-on-cv) has ways to find them. All the rewrites below are illustrative.",
      ],
      subsections: [
        {
          heading: "A part-time job",
          blocks: [
            {
              before: "Waitress at a café. Responsible for serving customers and taking payments.",
              after:
                "Served up to 60 customers per shift at a busy city-centre café, handling orders and card payments; trusted to open the café alone on Saturdays after three months.",
              why: "The volume shows you can handle pressure, and being trusted to open alone shows reliability, which is exactly what an employer of a first-jobber worries about.",
            },
          ],
        },
        {
          heading: "Volunteering",
          blocks: [
            {
              before: "Volunteer at a food bank.",
              after:
                "Coordinated a rota of 12 volunteers for weekly food bank sessions, and set up a shared spreadsheet that cut last-minute gaps in the schedule.",
              why: "Coordination and a process improvement are workplace skills. \"Volunteer\" on its own says nothing about what you did.",
            },
          ],
        },
        {
          heading: "An academic project",
          blocks: [
            {
              before: "Group project on customer satisfaction for my marketing module.",
              after:
                "Led a team of four to survey 150 students on campus food services, analysed the results in Excel and presented three recommendations to the catering manager; the project received a first-class mark.",
              why: "Leading, survey design, analysis and presenting to a real stakeholder are all things a junior analyst or marketer does at work.",
            },
          ],
        },
        {
          heading: "A personal project",
          blocks: [
            {
              before: "I like coding in my free time.",
              after:
                "Built a web app in React that helps students split shared bills; about 80 classmates used it in the first term. Code on GitHub (link).",
              why: "A link the recruiter can open is stronger than any claim about being passionate. Real users, even a few, show you can finish and ship something.",
            },
          ],
        },
        {
          heading: "A society or team role",
          blocks: [
            {
              before: "Member of the debating society.",
              after:
                "Treasurer of the debating society: managed a £2,000 annual budget, negotiated venue prices for two inter-university competitions and kept the accounts that passed the student union's audit.",
              why: "Budget, negotiation and accountability are rare on a first CV and directly transferable to almost any office job.",
            },
          ],
        },
      ],
    },
    {
      heading: "A short example CV",
      blocks: [
        "Here is how the pieces fit together for a fictional graduate applying for a junior marketing role. Keep it to one page: with little experience, a second page only adds padding (see [how long should a CV be](/blog/how-long-should-a-cv-be)).",
        {
          list: [
            "Profile: Business graduate looking for a first marketing role. Grew a student society's Instagram from 300 to 1,100 followers in a year; two summers in customer-facing retail. Canva, Google Analytics, Excel.",
            "Education: BSc Business Management, University of Leeds, 2023 to 2026, 2:1. Dissertation: how small cafés use Instagram to attract students (survey of 150 students, 12 interviews).",
            "Projects and roles: Social media lead, Film Society (2024 to 2026): planned a weekly content calendar, ran three paid campaigns on a £150 budget, sold out four screenings. Treasurer, Debating Society (2025 to 2026): managed a £2,000 budget.",
            "Work: Sales assistant, clothing store (summers 2024 and 2025): served customers on the shop floor and tills, trained two new seasonal staff, top seller on the team for accessories in August 2025.",
            "Skills: Canva, Google Analytics, Meta Business Suite, Excel (pivot tables, charts), copywriting, French (conversational).",
          ],
        },
        "Notice that every skill in the last line appears somewhere above with proof. A skills list with no evidence behind it is easy to write and easy to ignore.",
      ],
    },
    {
      heading: "Tailor it to each job",
      blocks: [
        "With little experience, relevance matters more than volume. For each application, read the job ad, note the three or four skills it stresses most, and make sure your profile and your top bullets show those skills using the ad's own words where they are true for you. Move the most relevant activity to the top of its section. Our [worked example of tailoring a CV to a job description](/blog/tailor-cv-to-job-description) shows the process step by step, and the free [CV keyword checker](/tools/cv-keyword-checker) compares your CV with a pasted job ad to show which important terms are missing.",
      ],
    },
    {
      heading: "Mistakes that make a first CV look thin",
      blocks: [
        {
          list: [
            "Apologising: \"Although I have no experience...\" in the profile. Lead with what you have.",
            "Generic adjectives: \"hardworking, motivated, team player\" with no proof. Replace each with an example.",
            "Listing every module you took. Keep two or three that relate to the job, or a project that used them.",
            "Stretching to two pages with school grades, hobbies and a long skills list.",
            "Inflating or inventing: calling a two-day job shadowing an \"internship\", or claiming a skill you cannot demonstrate in an interview. Recruiters ask about everything on the page.",
            "An unprofessional email address, typos and inconsistent dates. On a short CV, small errors stand out more.",
            "Sending the same CV everywhere. See the [most common CV mistakes recruiters reject](/blog/common-cv-mistakes) for more.",
          ],
        },
        "Once your draft is ready, [run it through the analyzer](/) for a free score and specific advice on what to fix first. It reads the CV as a recruiter would and points out vague bullets and missing evidence, which are the usual weak spots of a first CV.",
      ],
    },
    {
      heading: "Use the cover letter for what the CV cannot say",
      blocks: [
        "A CV with little experience benefits from a short, specific cover letter: why this company, why this role, and one story that proves you can do it. It is also the place to explain a switch of direction or a gap. See [how to write a cover letter](/blog/how-to-write-a-cover-letter) for a structure and a full before and after example, and if you are moving from another field rather than starting out, [how to write a CV for a career change](/blog/career-change-cv) covers that case.",
      ],
    },
  ],
  faq: [
    {
      question: "What do I put in the experience section if I have never had a job?",
      answer:
        "Projects, volunteering, society roles, competitions and responsibilities outside work. Rename the section \"Experience\" or \"Projects and activities\" and write each item as an achievement with a result, exactly as you would for a job.",
    },
    {
      question: "Should I include school or high school grades?",
      answer:
        "If you are still at school or have just left, yes, briefly. Once you have a degree or a vocational qualification, keep only the highest level unless an employer specifically asks for earlier grades.",
    },
    {
      question: "Is babysitting or casual work worth putting on a CV?",
      answer:
        "Yes, if you describe it well. Looking after children shows responsibility and trust; casual work shows reliability and dealing with people. One or two specific bullets are enough.",
    },
    {
      question: "How long should a CV with no experience be?",
      answer:
        "One page. It is enough space for a profile, education, three to five activities and a skills section, and it reads as focused rather than thin.",
    },
    {
      question: "Should I use a CV template?",
      answer:
        "A simple one is fine, as long as it uses a single column, standard section headings and real text rather than images or text boxes, so that applicant tracking systems can read it. Avoid skill bars and rating charts: they say nothing a recruiter can check.",
    },
    {
      question: "Can I include online courses?",
      answer:
        "Yes, in a certifications section or under education, especially when they are relevant to the job. A course with a final project you can link to is worth more than a certificate of completion alone.",
    },
  ],
};

export default post;
