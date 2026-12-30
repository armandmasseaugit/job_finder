import type { Post } from "@/lib/posts";

const CEFR =
  "https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale";
const EUROPASS =
  "https://europass.europa.eu/system/files/2020-05/CEFR%20self-assessment%20grid%20EN.pdf";
const GOETHE = "https://www.goethe.de/ins/in/en/m/spr/mag/20629104.html";
const LMU =
  "https://www.jobline.uni-muenchen.de/app_language/describing_language_skills/index.html";
const JOBTEASER =
  "https://www.jobteaser.com/en/advices/language-skills-how-do-i-assess-my-level";
const CIOL =
  "https://www.ciol.org.uk/sites/default/files/CIOL%20Basic%20to%20Independent%20Level%20Language%20Framework_0.pdf";
const ILR = "https://en.wikipedia.org/wiki/ILR_scale";
const IELTS = "https://ielts.idp.com/malaysia/about/ielts-validity";

const post: Post = {
  slug: "language-skills-on-cv",
  title: "Language skills on a CV: which level to write, with examples",
  description:
    "How to list languages on your CV: what A1 to C2 mean at work, how to find your honest level, why \"fluent\" is ambiguous, where the section goes, and before and after examples.",
  date: "2026-12-30",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Write each language with a plain word and a recognised level, strongest first: \"English (native), Spanish (professional, C1), German (conversational, B1)\". The word helps a reader who does not know the scale. The level helps one who does.",
        "Put the list in a short \"Languages\" section near the end of the CV. If the job needs one of them, also mention it in your summary and show it in use under a job. Leave out any language you could not use if the interviewer switched to it.",
      ],
    },
    {
      heading: "What the levels mean at work",
      blocks: [
        `The scale most used in Europe is the CEFR, the Common European Framework of Reference for Languages. It has six levels, from A1 to C2, and each one is defined by [what a person can do](${CEFR}). The second half of each line below is our own reading of what that means in a job, not part of the official scale.`,
        {
          list: [
            "A1: can interact simply if the other person speaks slowly and helps. At work: greetings and introductions.",
            "A2: can handle short, routine exchanges on familiar topics. At work: giving simple directions, or taking a basic order.",
            "B1: can deal with most situations that come up when travelling where the language is spoken. At work: a predictable conversation with a customer, or a simple email.",
            "B2: can talk with native speakers regularly without strain on either side. At work: taking part in meetings and handling most emails, with some mistakes.",
            "C1: can use the language flexibly for social, academic and professional purposes. At work: negotiating, presenting and writing reports.",
            "C2: can understand practically everything heard or read. At work: the language no longer limits which tasks you can take.",
          ],
        },
        "The gap that matters most is between B1 and B2. With B1 you can manage the conversations you expected. With B2 you can manage the ones you did not.",
      ],
    },
    {
      heading: "Why \"fluent\" is not enough",
      blocks: [
        `"Fluent" has no agreed level. The careers site JobTeaser [treats B2 as fluent](${JOBTEASER}). LMU Munich's guide to describing language skills [keeps the word for C2](${LMU}), two levels higher. If you write "fluent" alone, the recruiter has to guess which one you mean.`,
        `A code on its own has the opposite problem. In an article by the Goethe-Institut, Paul Ebsen of Germany's Federal Employment Agency warns that in small and medium-sized companies, the person reading applications [may have no idea what A1 or B2 means](${GOETHE}).`,
        "So use both:",
        {
          before: "Languages: French (fluent), Italian (good), Dutch (notions)",
          after:
            "Languages: English (native), French (fluent, C1), Italian (conversational, B1)",
          why: "\"Good\" could mean almost anything. The rewrite gives a word and a level for each language, adds the native language, and drops Dutch, which the candidate could not have used at work.",
        },
      ],
      subsections: [
        {
          heading: "What about the labels on LinkedIn?",
          blocks: [
            `LinkedIn uses labels such as "limited working" and "professional working" proficiency. They resemble the ILR scale, which comes from [the US government](${ILR}). There is no official conversion to the CEFR, and published tables disagree. For ILR level 3, "professional working", the UK's Chartered Institute of Linguists [gives B2 to C1](${CIOL}), while [other comparisons say C1](${ILR}).`,
            "On your CV, use the scale the employer uses. In Europe that is usually the CEFR. For a US federal job, check the announcement for an ILR level. Then make sure that your CV and your LinkedIn profile do not contradict each other.",
          ],
        },
      ],
    },
    {
      heading: "How to find your honest level",
      blocks: [
        "You do not need a certificate to give a level, but you do need a reason for it. This takes about 15 minutes:",
        {
          list: [
            `Read the [official self-assessment grid](${EUROPASS}). It describes listening, reading, conversation, speaking and writing separately.`,
            "For each skill, pick the highest level where you can do everything described today, not on your best day five years ago.",
            "Test yourself on the job itself. Explain your current role out loud for two minutes, then write a short email rescheduling a meeting. Note where you got stuck.",
            "If you hesitate between two levels, write the lower one. Doing better than expected in an interview is much more comfortable than doing worse.",
          ],
        },
        "Years of study are not a level. \"Six years of school Spanish\" tells the reader how long you sat in class, not whether you can answer the phone.",
      ],
      subsections: [
        {
          heading: "When your speaking and writing are not equal",
          blocks: [
            "This is common. People who grew up with a language at home often speak it far better than they write it, and people who learned it from technical documents have the reverse. Say so. It is more useful than an average, and it shows the reader that you have thought about it.",
            {
              before: "Portuguese: intermediate",
              after: "Portuguese: spoken C1 (family language), written B1",
              why: "An employer hiring for a phone support team now sees a strong candidate. One hiring a translator knows to look elsewhere, which saves everyone an interview.",
            },
          ],
        },
      ],
    },
    {
      heading: "Where to put languages on your CV",
      blocks: ["It depends on how much the job needs them."],
      subsections: [
        {
          heading: "The job requires a language",
          blocks: [
            "Do not make the reader hunt for it. Put it in the summary, in the language list, and in at least one bullet that shows you using it. Copy the wording of the ad when it is true for you: if it asks for \"business German\", those words should appear.",
            {
              before:
                "Customer service adviser with four years' experience. (Page 2: German, good.)",
              after:
                "Customer service adviser with four years' experience, working daily in English and German (C1).",
              why: "German was a requirement in the ad. It now appears in the first sentence, and \"daily\" says more than \"good\".",
            },
            "To see whether you have missed a language or another requirement, paste your CV and the ad into the [CV keyword checker](/tools/cv-keyword-checker).",
          ],
        },
        {
          heading: "The language is a bonus",
          blocks: [
            "One line near the end is enough, either under its own \"Languages\" heading or as a labelled line in your [skills section](/blog/skills-to-put-on-cv). Do not give it a paragraph.",
          ],
        },
        {
          heading: "You are applying in a language that is not your first",
          blocks: [
            "Include that language and its level, even though you have written the CV in it. The reader cannot know whether you had help. Then have a strong speaker proofread the page, because a CV claiming C1 English with errors in the first lines argues against itself.",
          ],
        },
      ],
    },
    {
      heading: "Prove it in your work experience",
      blocks: [
        `A level is a claim. A bullet describing something you did in the language is evidence, and it works even when the reader has never heard of the CEFR. The Goethe-Institut article makes the same point: [the more concrete the information](${GOETHE}), the easier it is for an employer to picture your level.`,
        "Here are three invented examples:",
        {
          list: [
            "Sales: \"Managed 25 accounts in Austria and Switzerland, with all calls and contracts in German.\"",
            "Nursing: \"Interpreted informally for Polish-speaking families on the ward, and called in a professional interpreter for consent and diagnosis.\"",
            "Software: \"Wrote the technical documentation in English for a team spread across Lisbon, Kraków and Leeds.\"",
          ],
        },
        "No work example yet? A semester abroad, volunteering or a long project counts too:",
        {
          before: "Erasmus semester in Bologna. Improved my Italian.",
          after:
            "Exchange semester, University of Bologna: took three courses taught and examined in Italian (B2).",
          why: "\"Improved\" does not say from what to what. Courses examined in Italian are a fact that the reader can weigh.",
        },
        "Our guide to [describing work experience](/blog/work-experience-on-cv) shows how to build bullets like these for the rest of your CV.",
      ],
    },
    {
      heading: "Certificates: when they help",
      blocks: [
        "List a certificate if the employer asks for one, if you have little work experience in the language, or if the result is recent and matches your current level. Give the name, the result and the year: \"IELTS Academic 7.5 (2026)\".",
        {
          list: [
            `Check the date. IELTS results are generally [recognised for two years](${IELTS}) from the test date, although each organisation decides what it accepts.`,
            "Leave out a result that undersells you. If you passed B1 in 2019 and now work in the language every day, give today's level and the work that proves it.",
            "Do not pay for an exam only to decorate a CV. If no employer has asked for one, a good bullet costs nothing.",
          ],
        },
      ],
    },
    {
      heading: "Mistakes to avoid",
      blocks: [
        {
          list: [
            "Flags, stars and progress bars. Four stars out of five is not a level, and software that reads text may see nothing at all. The guide to the [ATS-friendly CV](/blog/ats-friendly-cv) explains why.",
            "Rounding up. This is one of the easiest claims to check: the interviewer only has to change language.",
            "Listing a language you are just starting. Leave out A1 unless the ad welcomes beginners or you are moving to that country, in which case write \"German (A1, currently taking classes)\".",
            "Mixing scales. \"French B2, Spanish 4/5, Italian fluent\" cannot be compared. Choose one scale for the whole list.",
          ],
        },
      ],
    },
    {
      heading: "Lines you can copy",
      blocks: [
        "Replace the languages and levels with your own:",
        {
          list: [
            "Simple list: \"Languages: English (native), Spanish (professional, C1), French (conversational, B1)\"",
            "Two native languages: \"Languages: English and Welsh (native, spoken and written)\"",
            "With a certificate: \"French: C1, DALF C1 (2025)\"",
            "Uneven skills: \"Hindi: spoken fluently (C1), basic reading and writing (A2)\"",
            "Still learning: \"Dutch: B1, working towards B2 with weekly classes\"",
            "In a summary: \"Bilingual legal assistant (English and French) with three years in commercial property\"",
          ],
        },
        "Before you send the CV, prepare one answer: \"Tell me about a time you used this language at work\", spoken in that language. If you can say it, the level on the page is probably right. When the rest of the page is ready too, [run your CV through our free analyzer](/) for a score, a verdict and advice on what to improve.",
      ],
    },
  ],
  faq: [
    {
      question: "How do I describe my language level on a CV?",
      answer:
        "Use a plain word plus a CEFR level, for example \"Spanish (professional, C1)\" or \"German (conversational, B1)\". Use the same scale for every language in the list.",
    },
    {
      question: "Should I put my native language on my CV?",
      answer:
        "Yes, if you list any other language or if you are applying abroad. Write \"native\", with no CEFR level. If you speak only the language of the country where you are applying, you can skip the section.",
    },
    {
      question: "Is B2 fluent?",
      answer:
        "It depends who you ask, because \"fluent\" has no official level. Some guides use it for B2 and others only for C2. Write the level next to the word so that nobody has to guess.",
    },
    {
      question: "Should I list a language I only know at a basic level?",
      answer:
        "Only if it is relevant to the job or the country. A2 can be a small plus in a customer-facing role. Otherwise, use the space for something stronger.",
    },
    {
      question: "Can I write \"bilingual\" on my CV?",
      answer:
        "Yes, if you could do the whole job in either language. Name both languages, because \"bilingual\" alone does not say which ones.",
    },
    {
      question: "Do I need a certificate to put a language on my CV?",
      answer:
        "No, unless the employer asks for one. You can assess yourself with the official CEFR grid, then back up the level with an example of using the language at work or in your studies.",
    },
  ],
};

export default post;
