import type { Post } from "@/lib/posts";

const post: Post = {
  slug: "chatgpt-cv",
  title: "How to use ChatGPT to write a CV (prompts that don't invent things)",
  description:
    "How to write a CV with ChatGPT without sounding like everyone else: prompts to copy, what to remove before you paste, AI bullets rewritten, and whether employers mind.",
  date: "2026-12-25",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Use ChatGPT as an editor and an interviewer, not as the author. Write down the raw facts of each job yourself, ask it to question you about what is missing, then let it tighten your wording one section at a time. Check every line against what really happened before you send it.",
        "What fails is the one-line request, \"Write me a CV for a marketing job\". It has no facts to work with, so you get empty phrases, or details that are not true. The prompts below work in ChatGPT and in similar assistants such as Claude, Gemini or Copilot.",
      ],
    },
    {
      heading: "Do employers mind if you use ChatGPT?",
      blocks: [
        "Some do, and it depends on how you use it. In a [TopResume survey of 600 US hiring managers](https://topresume.com/career-advice/ai-in-hiring-survey), about one in five (19.6%) said they would reject a candidate whose resume or cover letter was AI-generated. A third said they could spot one in under twenty seconds. That is what they believe about themselves, not a test of whether they are right, and TopResume sells resume writing, so read the figures with some caution.",
        "Some employers also publish rules. The University of Edinburgh's careers service advises applicants to [find out the employer's position and follow it](https://careers.ed.ac.uk/cvs-and-applications/guidelines-on-the-use-of-generative-ai-in-the-application-process), because some will not accept AI-generated applications. Look at the careers page and the application form before you start.",
        "Where there is no rule, the real risk is not the tool. It is a CV that could belong to anyone, or one with a claim you cannot explain in the interview.",
      ],
    },
    {
      heading: "Before you paste: remove your personal details",
      blocks: [
        "ChatGPT does not need to know who you are to improve a bullet point. Take out:",
        {
          list: [
            "Your name, address, phone number, email and links to your profiles.",
            "Your date of birth, nationality and photo.",
            "Names and contact details of referees, colleagues and clients.",
            "Anything confidential: unpublished revenue, client lists, internal project names. Write \"a large retail client\" instead.",
          ],
        },
        "Then look at the settings. In ChatGPT, you can turn off \"Improve the model for everyone\" under Data controls, or use a temporary chat. OpenAI explains both in its [data controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq). Add your contact details back in your own document at the end.",
      ],
    },
    {
      heading: "How to write your CV with ChatGPT, step by step",
      blocks: [
        "Work in one conversation, and one section at a time. Asking for the whole CV at once gives you a long text that is hard to check.",
      ],
      subsections: [
        {
          heading: "1. Write your raw notes first",
          blocks: [
            "For each job, write five to ten rough lines: what you did, how often, for how many people, with which tools, and what changed because of you. Spelling and style do not matter. This is the part ChatGPT cannot do for you, and it decides how good the result will be.",
            "For example: \"ordered stock for the cafe, used to throw away loads of food, I started counting what we sold each day and changed the orders, waste went down a lot, trained the 3 new people.\"",
          ],
        },
        {
          heading: "2. Set the rules",
          blocks: [
            "Start the conversation with this prompt:",
            "\"I am improving my CV for [job title] roles in [country]. Use British English and plain words. Use only the facts I give you. Never add a number, tool, qualification or result that I have not mentioned. If something is missing, ask me. Do not write anything yet: confirm that you understand.\"",
            "Change British English to the variety your market uses. The rule about facts reduces invention, but does not remove it, which is why step 6 exists.",
          ],
        },
        {
          heading: "3. Let it interview you",
          blocks: [
            "This is the most useful prompt of all, and few people think of it:",
            "\"Here are my notes for one job: [notes]. Act as a recruiter for [job title]. Ask me up to eight questions, one at a time, to find the scale, the results and the decisions that were mine. Do not suggest answers.\"",
            "Good questions bring back details you had forgotten: how many orders a week, how long the task took before, who used your report. If you do not know a figure, say so or give an honest estimate you could defend. Our guide to [showing results with numbers](/blog/quantify-achievements-on-cv) explains how to do that when nobody measured anything.",
          ],
        },
        {
          heading: "4. Turn your answers into bullets",
          blocks: [
            "\"Using only my notes and answers, write four bullets for this job. Start each with a verb, keep it under 25 words, and put the result first when there is one. Avoid these words: spearheaded, leveraged, results-driven, passionate, seamless, dynamic. After each bullet, quote the part of my notes it comes from.\"",
            "The last sentence makes checking quick: a bullet with no source in your notes is a bullet to delete. If the verbs all sound alike, pick better ones with the [action verb finder](/tools/action-verb-finder).",
          ],
        },
        {
          heading: "5. Compare it with the job ad",
          blocks: [
            "\"Here is a job ad: [ad]. Here is my CV: [CV]. Make three lists: requirements my CV clearly shows, requirements it shows weakly, and requirements it does not show. Quote the line of my CV each time. Do not rewrite anything.\"",
            "Use the second list to improve your wording. For the third, add something only if it is true. Asking ChatGPT to \"match my CV to this ad\" tends to produce the opposite: skills you do not have, copied from the ad. You can cross-check the words with our [CV keyword checker](/tools/cv-keyword-checker), and see a full example in [how to tailor your CV](/blog/tailor-cv-to-job-description).",
          ],
        },
        {
          heading: "6. Ask it to attack the result",
          blocks: [
            "\"Read this CV as a sceptical interviewer. List every claim you would question, and the question you would ask. Then list every phrase that could appear on anyone's CV.\"",
            "If you cannot answer one of the questions, change the claim. The same list is good interview preparation.",
          ],
        },
      ],
    },
    {
      heading: "What AI writing looks like, and how to fix it",
      blocks: [
        "These examples are illustrative. In each one, the \"before\" is the kind of text a vague prompt produces.",
        {
          before:
            "Spearheaded comprehensive inventory optimisation initiatives, leveraging data-driven insights to significantly reduce waste and enhance operational efficiency.",
          after:
            "Cut food waste from about four crates a week to one by tracking daily sales and adjusting orders; trained three new staff on the method.",
          why: "Same job, but the first version hides it. The rewrite says what was done and what changed, with figures the candidate remembered during the interview step.",
        },
        {
          before:
            "Results-driven marketing professional with a proven track record of delivering impactful campaigns in fast-paced environments.",
          after:
            "Marketing assistant with three years in a regional theatre. I run the newsletter (12,000 subscribers) and plan the social media for eight shows a season.",
          why: "Nobody could guess the person behind the first sentence. The second could only describe one candidate. More examples in [how to write a CV summary](/blog/how-to-write-a-cv-summary).",
        },
        {
          before:
            "Increased customer satisfaction by 35% through the implementation of innovative support strategies.",
          after:
            "Wrote 20 help-centre articles for the questions customers asked most, so that the support team could send a link instead of typing the answer again.",
          why: "The 35% was invented: the notes only said \"customers were happier\". A concrete action without a percentage is stronger than a figure that falls apart at the first question.",
        },
      ],
      subsections: [
        {
          heading: "Signs that a line needs rewriting",
          blocks: [
            {
              list: [
                "You would never say it out loud.",
                "It still works if you replace your job title with another one.",
                "It has three adjectives and no fact.",
                "Every bullet has the same length and the same rhythm.",
                "The style changes sharply between your CV and your cover letter or emails.",
              ],
            },
            "Read the CV aloud and change what makes you wince. If a line is correct but does not sound like you, go back to your notes: your own rough sentence is often closer to the final one than you think.",
          ],
        },
      ],
    },
    {
      heading: "What ChatGPT does badly",
      blocks: [
        {
          list: [
            "Knowing what is true. It produces plausible text, and a plausible certificate or date is worse than a missing one.",
            "Knowing what matters most. It does not know that the small project was the one your manager still talks about. You choose what goes first.",
            "Judging honestly. Ask \"Is my CV good?\" and you may get compliments. Ask for the three weakest lines and why.",
            "Scores. Ask twice for a mark out of 100 in an ordinary chat, and you can get two different marks. Look at the reasons, not the number.",
            "Layout. Copy the text into a simple document yourself. Tables and columns can cause trouble when software reads your CV, as our [ATS guide](/blog/ats-friendly-cv) explains.",
          ],
        },
      ],
    },
    {
      heading: "The final check before you send it",
      blocks: [
        {
          list: [
            "Every figure, date, tool, job title and qualification is correct.",
            "You can talk for a minute about each bullet.",
            "No brackets, notes or leftover sentences such as \"Here is your improved CV\".",
            "One spelling variety throughout, British or American.",
            "Your contact details are back, and they are right.",
            "The employer's rules on AI are respected.",
          ],
        },
        "Then get a second opinion. A friend who knows your work is the best judge of whether it sounds like you. For the structure and the impact, you can [run it through our free analyzer](/). It uses AI too, so apply the same rule: it points out what to fix first, and you decide what is true.",
      ],
    },
  ],
  faq: [
    {
      question: "Can recruiters tell if my CV was written by ChatGPT?",
      answer:
        "Sometimes. Vague claims, stock phrases and a perfectly even tone make them suspicious, but neither people nor detection tools can be certain. A CV full of specific, true details gives them little reason to wonder.",
    },
    {
      question: "Is it cheating to use ChatGPT for a CV?",
      answer:
        "Using it to edit, structure or question your own experience is similar to asking a friend for help, unless the employer forbids it. Letting it add experience or skills you do not have is lying, whoever typed it.",
    },
    {
      question: "Should I say that I used AI?",
      answer:
        "If the form or the employer asks, tell the truth. If nobody asks, you do not normally need to mention that a tool helped with the wording.",
    },
    {
      question: "Do I need the paid version of ChatGPT?",
      answer:
        "No. The method here is ordinary text in a conversation. If you reach a usage limit, continue later: working one section at a time makes that easy.",
    },
    {
      question: "Can ChatGPT write my cover letter too?",
      answer:
        "The same method works: give it the facts, the ad and your real reason for applying, then rewrite the opening yourself. The reason you want this job is the part it cannot know.",
    },
  ],
};

export default post;
