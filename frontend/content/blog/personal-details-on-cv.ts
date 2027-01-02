import type { Post } from "@/lib/posts";

const NATIONAL_CAREERS =
  "https://nationalcareers.service.gov.uk/careers-advice/cv-sections";
const LAW_SOCIETY =
  "https://www.lawsociety.org.uk/Law-careers/Career-progression/Job-seeking/writing-a-cv/";
const GOV_UK =
  "https://www.gov.uk/employer-preventing-discrimination/recruitment";
const ESSEX =
  "https://www.essex.ac.uk/student/careers/applying-for-work-in-the-uk";
const MANCHESTER =
  "https://www.careers.manchester.ac.uk/applicationsinterviews/cv/international-student-cvs/";
const KARRIEREBIBEL =
  "https://karrierebibel.de/persoenliche-daten-im-lebenslauf/";
const FBI = "https://www.ic3.gov/PSA/2020/PSA200121";

const post: Post = {
  slug: "personal-details-on-cv",
  title: "Personal details on a CV: what to include and what to leave out",
  description:
    "Which personal details belong on a CV, whether to put your address, date of birth or nationality, how to write your phone number and right to work, with headers to copy and rewrites.",
  date: "2027-01-02",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Put five things at the top of your CV: your name, one phone number, one email address, your town or city, and a link to a LinkedIn profile or portfolio if it helps your application. Two lines are enough.",
        "For a job in the UK, Ireland or the US, leave out your date of birth, marital status, children, gender, religion and photo. Leave out your street address too, unless the employer asks for it. Never put an ID number, a passport number or bank details on a CV, in any country.",
        "A simple test for everything else: does the employer need it to contact you, or to know whether you can take the job? If not, it can wait.",
      ],
    },
    {
      heading: "A CV header you can copy",
      blocks: [
        "The names, numbers and addresses in this guide are invented. This version works for most jobs:",
        "Alex Example",
        "Payroll Officer",
        "Leeds · 07700 900123 · alex.example@example.com · linkedin.com/in/alexexample",
        "The second line is optional. Use it for the job title you have or the one you are applying for, as long as it is true to your experience. Do not write \"Curriculum Vitae\" above your name: the reader can see what the document is, and your name makes a better heading.",
        "You do not need a \"Personal details\" heading or labels such as \"Phone:\" and \"Email:\" either. A phone number looks like a phone number.",
      ],
    },
    {
      heading: "What to include, item by item",
      blocks: [],
      subsections: [
        {
          heading: "Name",
          blocks: [
            "Use the name you want to be called at work. It does not have to match your passport at this stage. If your certificates or references use another name, add it once: \"Sam Example (formerly Sam Sample)\". If people often get your name the wrong way round, write the family name in capitals: \"Minh Anh NGUYEN\".",
          ],
        },
        {
          heading: "Phone number",
          blocks: [
            "Give one mobile number, the one you answer. Group the digits so that it can be read and dialled without mistakes: \"07700 900123\", not \"07700900123\".",
            "If you apply abroad, use the international format and drop the first zero: \"+44 7700 900123\". A common mistake is to keep both, as in \"+44 07700 900123\". Check your voicemail greeting as well, because a recruiter may hear it before they hear you.",
          ],
        },
        {
          heading: "Email address",
          blocks: [
            "Use a plain address built from your name. If yours is taken, add a middle initial or your profession rather than your birth year, which gives away your age: \"alex.example.payroll@example.com\" works, \"alex1971@example.com\" says more than you meant to.",
            "Do not use your current work address, since your employer may be able to read it and you lose it when you leave. Be careful with a university address that will close after you graduate.",
          ],
        },
        {
          heading: "Location",
          blocks: [
            "Your town or city is usually enough. The next section covers the exceptions.",
          ],
        },
        {
          heading: "Links",
          blocks: [
            `The UK's National Careers Service lists [a work network profile such as LinkedIn](${NATIONAL_CAREERS}) with your name, phone number and email, if you have one. Add a portfolio, GitHub or personal site only if it shows work that matters for this job.`,
            "Write the address in visible text, \"linkedin.com/in/alexexample\", instead of hiding it behind the word \"LinkedIn\", so that it survives printing. Then open each link in a private window to check that a stranger can see the page, and that its job titles and dates match your CV.",
          ],
        },
      ],
    },
    {
      heading: "Should you put your address on your CV?",
      blocks: [
        `Advice differs. The Law Society, for example, still lists [a postal address among the contact details](${LAW_SOCIETY}) for legal CVs. Many other guides say that a town is enough, and for most applications we agree. Employers make first contact by phone or email, and your street name does not help anyone judge your work.`,
        "What your location does tell them is whether you can get there. So write the version that answers that question:",
        {
          list: [
            "You live nearby: \"Leeds\".",
            "You live in a small place nobody knows: \"Otley, near Leeds\".",
            "You are moving: \"Moving to Bristol in March 2027\". Give a date if you have one.",
            "You would move for the job: \"Leeds, open to relocating to Bristol\".",
            "The job is remote: town and country, plus the time zone if the team is abroad.",
            "You have no fixed address at the moment: the town where you are looking for work. You do not have to explain.",
          ],
        },
        "Give the full address when the ad or form asks for it, when the employer says it will reply by post, or when local convention expects it. A form often has its own address field. Fill that in and leave the CV as it is.",
        "Do not claim to live somewhere you do not. It falls apart at the first question about your commute.",
      ],
    },
    {
      heading: "What to leave out, and why",
      blocks: [],
      subsections: [
        {
          heading: "Date of birth and age",
          blocks: [
            `Your age does not show whether you can do the job. In Great Britain, the government tells employers they can only ask for a date of birth on an application form [if the job has a minimum age](${GOV_UK}), such as selling alcohol. They may also ask on a separate equality monitoring form, which the people choosing candidates should not see.`,
            "If the job does have a minimum age, answer exactly that: \"Over 18\".",
          ],
        },
        {
          heading: "Marital status, children, health and religion",
          blocks: [
            `The [same guidance](${GOV_UK}) tells employers not to ask whether candidates are married, single or in a civil partnership, or whether they have children or plan to. There is no reason to volunteer it. If you need an adjustment for an interview, ask for it when you are invited, in an email, not on the CV.`,
          ],
        },
        {
          heading: "ID numbers and bank details",
          blocks: [
            "Your National Insurance or social security number, passport number and bank details are for after you have accepted an offer from an employer you have checked. A CV is uploaded to job boards, forwarded and stored by people you will never meet.",
            `The risk is real. The FBI has warned about [fake job listings used to collect applicants' personal information](${FBI}), which can then serve to open accounts or create false documents. If a "recruiter" asks for these details before any interview, stop and contact the company through its own website.`,
          ],
        },
        {
          heading: "Photo",
          blocks: [
            "Leave it out for the UK, Ireland and the US. Elsewhere it depends on the country, and our guide to [photos on a CV](/blog/photo-on-cv) goes through them one by one.",
          ],
        },
      ],
    },
    {
      heading: "Nationality, visa and right to work",
      blocks: [
        `Nationality and right to work are two different things. Your nationality is personal. Whether you can legally start the job is a practical question, and one employers do ask. The University of Essex's careers service says a UK CV [does not contain nationality, marital status, age or gender](${ESSEX}), while Manchester's advises international students to [put their visa status in the heading or contact details](${MANCHESTER}).`,
        "If your CV could raise the question, because you studied or worked mainly abroad, answer it in one line:",
        {
          list: [
            "\"Full right to work in the UK\"",
            "\"Graduate visa, valid until September 2028\"",
            "\"EU citizen, no work permit needed in France\"",
            "\"Skilled Worker visa sponsorship required\"",
          ],
        },
        "The last one is hard to write. But if the form asks about sponsorship, answer truthfully, and aim for employers that can sponsor you. If all your work and studies are in the country where you are applying, you can skip this line.",
      ],
    },
    {
      heading: "It changes by country",
      blocks: [
        "Follow the convention of the country where the job is, not the one where you live.",
        {
          list: [
            "UK and Ireland: name, phone, email, town, link. No photo or date of birth.",
            "US and Canada: the same, with city and state or province.",
            `Germany: a fuller block is traditional, with address and date of birth. The career site Karrierebibel notes that, since the country's equal treatment law, [some of these details are now voluntary](${KARRIEREBIBEL}).`,
            "Switzerland: nationality or work permit type is common, because it tells the employer whether paperwork is needed.",
          ],
        },
        "For the rest of the differences, such as length and layout, see [CV vs resume, country by country](/blog/cv-vs-resume).",
      ],
    },
    {
      heading: "Three headers, rewritten",
      blocks: [
        {
          before:
            "CURRICULUM VITAE. Personal details. Name: Alex Example. Address: 14 Sample Street, Leeds. D.O.B.: 03/05/1988. Marital status: married, 2 children. Tel: 07700900123. Email: lexi_partytime@example.com",
          after:
            "Alex Example · Payroll Officer. Leeds · 07700 900123 · alex.example@example.com · linkedin.com/in/alexexample",
          why: "Seven lines become two. The reader loses nothing they need, and your first job moves up the page. The age and family details are gone, so nobody can be influenced by them.",
        },
        {
          before: "Priya Sample. Manchester. Nationality: Indian. Visa: yes.",
          after:
            "Priya Sample · Junior Data Analyst. Manchester · 07700 900456 · priya.sample@example.com · Graduate visa, valid until September 2028",
          why: "\"Visa: yes\" raises more questions than it answers. The rewrite gives the type and the end date, and adds the phone number and email that were missing.",
        },
        {
          before: "Tom Specimen. Lille, France. 06 00 00 00 00",
          after:
            "Tom Specimen · Pastry Chef. Lille, moving to Edinburgh in April 2027 · +33 6 00 00 00 00 · tom.specimen@example.com",
          why: "An Edinburgh employer could take the first version for a mistake. The second explains the distance, gives a date and uses a number that works from abroad.",
        },
      ],
    },
    {
      heading: "Where to put them on the page",
      blocks: [
        "Put your details at the top of page one, in the body of the document. Avoid the header area of Word or Google Docs, text boxes and images: some applicant tracking systems do not read them well, and an unreadable phone number is a missing one. Our guide to an [ATS-friendly CV](/blog/ats-friendly-cv) explains how to test this.",
        "Skip the icons as well, or at least keep the text next to them. On page two, your name and the page number are enough.",
        "Then check the details once more, slowly. Call the number from another phone, send an email to the address, and do it from the exact file you will send. It is dull, and it is the only part of your CV where a single wrong character can cost you the interview.",
        "Once the header is right, the space you saved belongs to your experience. You can [upload your CV for a free score and advice](/) to see what to work on next, or continue with [the summary that comes just below your details](/blog/how-to-write-a-cv-summary).",
      ],
    },
  ],
  faq: [
    {
      question: "Do I have to put my address on my CV?",
      answer:
        "No, not for most jobs. Your town or city is enough. Add the full address if the employer asks for it, replies by post, or if it is the custom in the country where you are applying.",
    },
    {
      question: "Should I put my date of birth on my CV?",
      answer:
        "Not in the UK, Ireland or the US. If the job has a minimum age, write \"Over 18\" instead. In countries such as Germany it is traditional, but you can choose to leave it out.",
    },
    {
      question: "Should I put my nationality on my CV?",
      answer:
        "Usually not. If an employer may wonder whether you can work in the country, state your right to work or your visa type and end date, which is what they need to know.",
    },
    {
      question: "Should I include my pronouns?",
      answer:
        "It is your choice. If you want to, put them after your name: \"Alex Example (they/them)\". Nobody should expect it, and leaving them out needs no explanation.",
    },
    {
      question: "Do I need to mention a driving licence?",
      answer:
        "Only if the job involves driving or is hard to reach without a car. Write \"Full UK driving licence\" in your skills section or in the header. Do not include the licence number.",
    },
    {
      question: "Is it safe to post my CV on a job board?",
      answer:
        "It is safer with fewer details. Use a version with your name, town, email and phone number only, check who can see it in the site's privacy settings, and take it down once you have found a job.",
    },
  ],
};

export default post;
