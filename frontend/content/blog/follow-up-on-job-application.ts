import type { Post } from "@/lib/posts";

const GHOSTING =
  "https://hrreview.co.uk/hr-news/recruitment/half-of-businesses-are-ghosting-job-applicants/151565";
const WYE_VALLEY =
  "https://www.wyevalley.nhs.uk/work-with-us/recruitment-process/your-job-application.aspx";
const LINCOLNSHIRE =
  "https://www.ulh.nhs.uk/jobs/vacancies/our-recruitment-process/";
const ASK_A_MANAGER =
  "https://www.askamanager.org/2013/03/how-to-check-on-the-status-of-your-job-application.html";
const ASK_A_MANAGER_RECRUITER =
  "https://www.askamanager.org/2019/11/should-i-really-follow-up-on-my-job-applications-a-week-after-applying.html";

const post: Post = {
  slug: "follow-up-on-job-application",
  title: "How to follow up on a job application (with email examples)",
  description:
    "When to follow up on a job application, when not to, how long to wait and who to write to, with five short messages to copy, weak lines rewritten and what to do if nobody replies.",
  date: "2027-01-01",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Wait until the date in the job ad has passed. If there is no date, wait about two weeks after you applied. Then send one short email to a named person: the role, the date you applied, one reason you fit, and an offer to send anything else they need. Keep it under 100 words.",
        "If nobody answers, leave it there and keep applying. A follow-up can get a good application noticed. It cannot fix a weak one, and a third message only makes you look impatient.",
        "This guide is about the time between applying and hearing anything. If you have already had an interview, read [when to follow up after an interview](/blog/thank-you-email-after-interview) instead, because the timing is different.",
      ],
    },
    {
      heading: "Should you follow up at all?",
      blocks: [
        `Career advice disagrees on this. Many guides tell you to always follow up after a week. Alison Green, who writes the Ask a Manager column, takes the opposite view: [the ball is in the employer's court once you have applied](${ASK_A_MANAGER}). If you still want to write, she suggests waiting at least two weeks and not asking for a reply.`,
        "The right answer depends on your situation.",
      ],
      subsections: [
        {
          heading: "A follow-up is worth sending when",
          blocks: [
            {
              list: [
                "You have something new to say: a certificate you have just passed, a changed notice period, a portfolio piece that matches the ad.",
                `You applied through a recruiter or an agency. Green makes [an exception for these](${ASK_A_MANAGER_RECRUITER}).`,
                "Someone at the company referred you, or you have already spoken to the hiring manager.",
                "You have an offer from somewhere else and a deadline to answer it.",
              ],
            },
          ],
        },
        {
          heading: "Skip it when",
          blocks: [
            {
              list: [
                "The ad says \"no calls or emails\", or that only shortlisted candidates will be contacted.",
                "The closing date has not passed.",
                "You have an online account that shows the status of your application. Look there first.",
                "Your only message would be \"Did you get my CV?\" and you already have an automatic confirmation.",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "How long to wait",
      blocks: [
        "Count from the closing date, not from the day you applied. An employer who closes applications on the 31st may not open any of them until the 1st, even if yours arrived on the 5th.",
        {
          list: [
            "The ad gives a reply date: wait until it has passed, plus two working days.",
            "The ad gives a closing date only: wait one to two weeks after it.",
            "The ad gives no date: wait about two weeks after you applied.",
            "You applied through a recruiter: three to five working days is fine, since answering candidates is part of their job.",
            "You applied just before a holiday: start counting from the first full working week after it.",
          ],
        },
        `Some employers publish their own rule, especially in the public sector. Wye Valley NHS Trust says that if you have not heard [within two weeks of the closing date](${WYE_VALLEY}), you should assume you have not been shortlisted. For United Lincolnshire Hospitals, it is [three weeks](${LINCOLNSHIRE}). Check the careers page for a line like this before you write.`,
        `Silence is also common. In a 2023 study by Resource Solutions, which looked at about 100 companies, [44% gave applicants no definitive answer within four weeks](${GHOSTING}). A quiet inbox is not a verdict on you.`,
      ],
    },
    {
      heading: "Before you write: three quick checks",
      blocks: [
        {
          list: [
            "Your spam folder, and the email address on your CV. One wrong letter explains a lot of silence.",
            "The job ad. If it has disappeared, the job may be filled or applications may simply have closed. If it has been posted again, the employer is probably still looking, which is a good moment to write.",
            "The documents you sent. Open the exact file. If you find a mistake that matters, such as a wrong phone number, your follow-up has a real purpose: sending the corrected version.",
          ],
        },
      ],
    },
    {
      heading: "Who to contact",
      blocks: [
        "Go down this list and stop at the first one you have:",
        {
          list: [
            "The contact named in the ad. They expect questions about this job.",
            "The person or address that sent your confirmation, unless it is a \"no-reply\" address.",
            "The recruiter or HR person who handles this type of role, often visible on LinkedIn.",
            "The hiring manager, if you are confident you have the right person.",
            "The general careers address, with the reference number in the subject line.",
          ],
        },
        "Choose one person and one channel. Writing to HR, the manager and the director on the same day gets you noticed for the wrong reason. Do not guess private addresses or write to personal social media accounts.",
      ],
    },
    {
      heading: "Five messages to copy and adapt",
      blocks: [
        "The names and details are invented. Replace them with true ones, and keep the length.",
      ],
      subsections: [
        {
          heading: "1. Standard follow-up email",
          blocks: [
            "Subject: Payroll officer application (ref. 2231), Alex Example",
            "Hi Priya,",
            "I applied for the payroll officer role on 11 January and wanted to say that I'm still very interested. Your ad mentions moving to a new payroll system this year. I worked through the same kind of change in my current job, for 180 employees, and ran the test payrolls before the switch.",
            "My CV is attached again in case it's useful. I'm happy to send anything else you need.",
            "Best wishes, Alex Example, 07000 000000",
          ],
        },
        {
          heading: "2. When you have news",
          blocks: [
            "Subject: Update to my application: junior data analyst",
            "Hi Tom,",
            "A short update to the application I sent on 11 January for the junior data analyst role. I passed my SQL certification last week, which your ad lists as an advantage. My updated CV is attached and replaces the earlier one.",
            "Kind regards, Alex Example",
          ],
        },
        {
          heading: "3. To a recruiter",
          blocks: [
            "With a recruiter, you can ask directly:",
            "Hi Sam, I applied for the warehouse team leader job in Leeds (ref. 874) last Tuesday. Has the client started looking at CVs yet? If this one isn't a match, I'm also open to shift manager roles within 30 minutes of Leeds. I can start with two weeks' notice. Thanks, Alex",
          ],
        },
        {
          heading: "4. When you have another offer",
          blocks: [
            "Hi Priya, I applied for the payroll officer role on 11 January. I've now received another offer and need to answer by Friday 5 February. Your role interests me a lot, so I wanted to ask whether you expect to contact candidates before then. I completely understand if that isn't possible. Best wishes, Alex",
            "Only send this if the offer exists.",
          ],
        },
        {
          heading: "5. Short LinkedIn message",
          blocks: [
            "Hi Lena, I applied for the events assistant role on your team last week. I ran the volunteer desk at a 600-person conference last year, so the part about on-site registration caught my eye. If you're not the right person for this, no need to reply. Thanks, Alex",
          ],
        },
      ],
    },
    {
      heading: "Weak lines, rewritten",
      blocks: [
        {
          before: "I am writing to follow up on my application as I have not heard back from you.",
          after:
            "I applied for the payroll officer role on 11 January and I'm still very interested.",
          why: "The first version opens with a complaint. The second gives the two facts needed to find your application: the role and the date.",
        },
        {
          before: "I am a hard-working and motivated person and would be an asset to your company.",
          after:
            "Your ad mentions late shifts at the weekend. I've worked Friday to Sunday evenings for two years and would be glad to keep doing so.",
          why: "Anyone can claim to be motivated. The rewrite picks a requirement from the ad and removes a doubt the employer may have.",
        },
        {
          before: "Please let me know the status of my application at your earliest convenience.",
          after: "I'm happy to send references or work samples if they would help.",
          why: "The first gives the reader a task. The second offers something and can be ignored without awkwardness, which keeps the tone friendly.",
        },
      ],
    },
    {
      heading: "Should you call or visit?",
      blocks: [
        "Email is the safer default. A call interrupts someone who probably does not have your CV in front of them.",
        "Calling makes sense when the ad gives a phone number for questions, when a recruiter asked you to, or when the work itself is fast and local, such as a café or a small shop. Visiting can work there too, outside busy hours. Have your opening ready:",
        "\"Hello, my name is Alex Example. I applied for the barista job last Monday and wanted to check whether you need anything else from me. I can come in to talk any morning this week.\"",
        "If they say they will be in touch, thank them and do not call again.",
      ],
    },
    {
      heading: "If there is still no reply",
      blocks: [
        "For most applications, one message is enough. A second one, a week or two later, is reasonable only if you have news or if a real person answered the first. After that, treat it as a no and stop checking.",
        "A simple list keeps this under control. For each application, note the job, the date, the closing date, the file you sent, the contact and a \"follow up on\" date. Once you have followed up, mark the line as closed.",
        "Then look at the whole list, not one line of it. One silent employer tells you nothing. If fifteen or twenty applications for suitable jobs have all gone quiet, following up harder will not help. Something earlier needs to change:",
        {
          list: [
            "You may be missing an essential requirement. Compare your last five ads with your CV, line by line.",
            "Your CV may not show the match. Paste an ad and your CV into the [CV keyword checker](/tools/cv-keyword-checker) to see which of its terms are missing, and add those that are true for you.",
            "You may be sending the same CV everywhere. Our guide to [tailoring your CV to a job description](/blog/tailor-cv-to-job-description) shows what to change in a few minutes.",
            "The CV itself may be hard to read or vague. You can [get a free score, verdict and advice on it](/) before the next application.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "How long should I wait to follow up on a job application?",
      answer:
        "About two weeks after you applied, or one to two weeks after the closing date if the ad gives one. If the employer announced a reply date, wait until it has passed.",
    },
    {
      question: "Is it rude to follow up on a job application?",
      answer:
        "No, if you send one short and polite message and the ad does not ask you not to. It becomes a problem when you write several times, use several channels at once or complain about the wait.",
    },
    {
      question: "Should I attach my CV again?",
      answer:
        "Yes, if you are writing to a person. It saves them a search. Send the same version as before, unless you say clearly that the new one replaces it.",
    },
    {
      question: "Does no response mean I was rejected?",
      answer:
        "Not always, but act as if it does and keep applying. Some employers state a limit, such as two or three weeks after the closing date, after which silence means no.",
    },
    {
      question: "Can I apply again if I never heard back?",
      answer:
        "Yes, if the job is advertised again or a similar one opens. Improve the CV and the cover letter first, since the same documents are likely to get the same result.",
    },
  ],
};

export default post;
