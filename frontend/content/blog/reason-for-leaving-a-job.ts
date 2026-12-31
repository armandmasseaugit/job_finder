import type { Post } from "@/lib/posts";

const PEW =
  "https://www.pewresearch.org/short-reads/2022/03/09/majority-of-workers-who-quit-a-job-in-2021-cite-low-pay-no-opportunities-for-advancement-feeling-disrespected/";
const GOV_REFERENCE = "https://www.gov.uk/work-reference";
const EASTON =
  "https://www.gov.uk/employment-appeal-tribunal-decisions/mr-p-easton-v-secretary-of-state-for-the-home-department-border-force-2025-eat-15";
const EASTON_SUMMARY =
  "https://www.dacbeachcroft.com/en/what-we-think/recruitment-employee-fairly-dismissed-for-dishonest-failure-to-disclose-prior-gross-misconduct";

const post: Post = {
  slug: "reason-for-leaving-a-job",
  title: "Reason for leaving a job: what to say in interviews and on forms",
  description:
    "How to explain why you are leaving a job, or why you left: short lines for application forms, interview answers for low pay, a bad manager, redundancy and dismissal, and weak answers rewritten.",
  date: "2026-12-31",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Give one true reason in one sentence, then spend the rest of the answer on why this job fits: \"I've run the same product line for three years and there's no larger role in the team. This job covers four product lines, which is the step I'm looking for.\" Twenty to thirty seconds is enough.",
        "On an application form, two to five words will do: \"Seeking more responsibility\", \"Redundancy\", \"End of contract\". You can leave out feelings and details. Do not change the facts, especially if you were dismissed.",
      ],
    },
    {
      heading: "What the interviewer wants to find out",
      blocks: [
        "The question sounds personal, but there are usually three practical worries behind it:",
        {
          list: [
            "Will the same problem happen here? If you left because of weekend work and this job has weekend work, both sides need to know now.",
            "Did you choose to leave, or did something go wrong?",
            "How will you talk about us one day? The way you describe your last employer is the only sample they have.",
          ],
        },
        `Wanting to leave is not a black mark. When the Pew Research Center asked US workers who had quit a job in 2021 why they did so, [63% cited low pay, 63% a lack of opportunities for advancement and 57% feeling disrespected](${PEW}).`,
      ],
    },
    {
      heading: "How to choose which reason to give",
      blocks: [
        "Most people leave for several reasons at once. You do not owe anyone the full list, but the one you pick has to be true. Write them all down in private, then keep the one that passes these three checks:",
        {
          list: [
            "The new job solves it. \"I want to manage people\" works if the job has a team. If it does not, you have just explained why you would leave again.",
            "It is about the work, not about a person. \"Decisions took months\" can be discussed. \"My director was useless\" cannot.",
            "It survives a follow-up. Expect \"Did you raise it with your manager?\" and have an honest answer.",
          ],
        },
        "Then build the answer in three short parts: something you valued in the job, the reason, and the link to this role.",
      ],
    },
    {
      heading: "What to write in the \"reason for leaving\" box",
      blocks: [
        "Forms want a label, not a story. Pick the line that is true for you:",
        {
          list: [
            "You resigned to progress: \"Seeking more responsibility\" or \"Career progression\"",
            "You resigned for pay: \"Career progression\" if that is also true, otherwise \"Improved salary and benefits\"",
            "You moved: \"Relocated to Leeds\"",
            "Your contract ended: \"End of fixed-term contract\"",
            "Your job was cut: \"Redundancy\" in the UK, \"Position eliminated\" or \"Laid off\" in the US",
            "You went back to study: \"Full-time study\"",
            "You cared for someone: \"Family caring responsibilities (now ended)\"",
            "You were dismissed: \"Dismissed. Happy to discuss.\"",
            "You are still there: \"Currently employed\", or your reason for looking if the form asks for it",
          ],
        },
        "This belongs on the form only. Your CV does not need a reason for leaving next to each job, and adding one takes space away from [what you achieved there](/blog/work-experience-on-cv). The exception is a short stay that would otherwise raise a question: \"(six-month contract)\" after the job title answers it. If you had time out between jobs, see [how to explain a career gap](/blog/explain-career-gap-on-cv).",
      ],
    },
    {
      heading: "Interview answers for each situation",
      blocks: [
        "The people and details below are invented. Copy the structure and use your own facts.",
      ],
      subsections: [
        {
          heading: "There is no room to grow",
          blocks: [
            {
              before:
                "I'm bored. I've learned everything I can there and nobody ever gets promoted.",
              after:
                "I've learned a lot in accounts payable, and last year I took over month-end for two of our entities. The team is four people, so there's no senior position to move into. This role includes the full close and some reporting, which is what I want to learn next.",
              why: "The reason is the same. The rewrite explains it with a fact, the size of the team, and names the part of the new job that solves it.",
            },
          ],
        },
        {
          heading: "The pay is too low",
          blocks: [
            "Pay is a fair reason, but it says nothing about why you want this job in particular. If it is one of several reasons, lead with another. If it is the main one, say so calmly and attach it to the work you do:",
            "\"My role has grown a lot. I now train new starters and handle the escalations, and we couldn't agree on a salary that reflects that. I'm looking for a position where those tasks are part of the job from the start, and yours describes them.\"",
            "The next question may well be about your number, so prepare your [salary expectations](/blog/salary-expectations-interview) at the same time.",
          ],
        },
        {
          heading: "You have a bad manager",
          blocks: [
            "Translate the person into a working condition. Ask yourself what you were missing: clear priorities, feedback, trust, stability? Then say that you are looking for it.",
            {
              before:
                "To be honest, my manager is a micromanager. She checks every email and it's driving everyone away.",
              after:
                "I like the clients and I'm proud of the accounts I've kept. The way the team is set up, every reply goes through an approval, and I do my best work when I own an account from start to finish. You mentioned that each adviser here has their own portfolio, and that's a big part of why I applied.",
              why: "Nothing in the second version is false, and nobody is attacked. The interviewer learns how you like to work, which is useful to them.",
            },
            "If you left because of harassment or discrimination, you do not have to describe it. \"The environment wasn't one I could stay in, and I'd rather not go into it. What I'm looking for now is...\" is a complete answer.",
          ],
        },
        {
          heading: "You were made redundant or laid off",
          blocks: [
            "Say it in one sentence, with the scale if you know it, and move on. It was the job that was cut:",
            "\"The company closed its Bristol office in September and all 30 positions there went, including mine. I used the notice period to hand over our suppliers properly. Now I'm looking for another purchasing role, ideally in food, because that's the sector I know best.\"",
            "Do not say \"I decided to move on\". A reference can contradict you, over something that was not your fault.",
          ],
        },
        {
          heading: "You were dismissed",
          blocks: [
            "This is the hardest version, and the only one worth learning almost word for word. Use four steps: what happened, your part in it, what you changed, and back to the job.",
            "\"I was dismissed from that role. I missed my sales targets two quarters running, and I didn't ask for help early enough. Since then I've worked in account management, where I'm stronger, and I review my numbers with my manager every two weeks. That's the kind of work this role is about.\"",
            "Then stop talking. A long defence makes a short problem sound bigger.",
          ],
        },
        {
          heading: "You are leaving after a few months",
          blocks: [
            "One short stay is easy to explain when the job turned out to be different from the one advertised: \"I was hired to do content, and after a reorganisation in my second month the role became mostly event logistics. I raised it, and there was no plan to change it back. I'd rather be open about that now than stay a year in the wrong job.\"",
          ],
        },
        {
          heading: "You resigned with nothing lined up",
          blocks: [
            "Show that it was a decision and that you are ready to start: \"I finished the project I'd committed to, then left in October to look properly, which I couldn't do with the hours I was working. I've been selective, and this is one of three roles I've applied for this month.\"",
          ],
        },
      ],
    },
    {
      heading: "Will they find out the real reason?",
      blocks: [
        `They might. In the UK, an employer does not usually have to give a reference, but one that does must be fair and accurate, and it [can say that you were sacked](${GOV_REFERENCE}). You can ask your former HR department what it discloses.`,
        `Hiding a dismissal can also cost you the new job later. In a 2025 decision, the UK Employment Appeal Tribunal [upheld the dismissal of a Border Force officer](${EASTON}) who had left an earlier dismissal for gross misconduct off his application form. He argued that the form was only a blank box with no instructions about what to include. [That argument failed](${EASTON_SUMMARY}).`,
        "In practice, there is a difference between being brief and misleading someone:",
        {
          list: [
            "Fine: choosing one true reason out of three.",
            "Fine: \"I'd rather not go into the details, but I can tell you what I'm looking for now.\"",
            "Not fine: \"Resigned\" when you were dismissed.",
          ],
        },
        "Rules differ by country. If you signed a settlement agreement or were dismissed in a dispute, check what you agreed to say, and ask an employment adviser or a union if you are unsure.",
      ],
    },
    {
      heading: "Mistakes to avoid",
      blocks: [
        {
          list: [
            "Giving a reason this job does not solve. Read the ad again before the interview with your reason in mind.",
            "Telling two stories. If the form says \"Redundancy\" and you say \"I wanted a change\", the interviewer will wonder which one is true.",
            "Stopping at the reason. \"There was no progression\" is half an answer. The other half is [why you want to work here](/blog/why-do-you-want-to-work-here).",
          ],
        },
      ],
    },
    {
      heading: "Prepare yours in ten minutes",
      blocks: [
        {
          list: [
            "List every reason you have, including the ones you would never say.",
            "Cross out those about a person, and those the new job does not solve.",
            "Write one sentence for the reason that is left and two about the new role.",
            "Prepare one line for each earlier job on your CV. You may be asked about those too.",
            "Say it all out loud and time it. Past 45 seconds, cut the part about the old job.",
          ],
        },
        "Finally, check that your CV tells the same story. If you say you are leaving for more responsibility, the page should already show some. You can [run your CV through our free analyzer](/) for a score, a verdict and advice before you apply. For the question that often comes first, read our guide to [\"Tell me about yourself\"](/blog/tell-me-about-yourself).",
      ],
    },
  ],
  faq: [
    {
      question: "What is the best reason for leaving a job?",
      answer:
        "A true one that the new job solves. Wanting more responsibility, learning something new, relocating, the end of a contract and redundancy are all easy for an employer to accept.",
    },
    {
      question: "Can I say I am leaving for a better salary?",
      answer:
        "Yes, but do not make it the whole answer. Link it to how your work has grown, and add what attracts you to this role.",
    },
    {
      question: "Should I put my reason for leaving on my CV?",
      answer:
        "No, unless a very short job needs a label such as \"six-month contract\". Keep the reason for the application form, if it asks, and for the interview.",
    },
    {
      question: "What do I put on an application form if I was fired?",
      answer:
        "Write the truth briefly, for example \"Dismissed. Happy to discuss.\" Do not write \"Resigned\". If a reference or a later check shows otherwise, you could lose the offer or the job.",
    },
    {
      question: "Can I write \"personal reasons\"?",
      answer:
        "Yes, if it is true. It will probably lead to a question, so prepare one sentence that closes the subject, such as \"It was a family matter that is now resolved, and I'm available full time.\"",
    },
    {
      question: "How do I explain leaving a job because of my health?",
      answer:
        "You can keep it private: \"I took time off for a health matter and I'm ready to return.\" You do not have to name a condition to answer this question. If you need adjustments at the interview or at work, you can raise them separately.",
    },
  ],
};

export default post;
