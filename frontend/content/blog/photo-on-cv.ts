import type { Post } from "@/lib/posts";

const post: Post = {
  slug: "photo-on-cv",
  title: "Should you put a photo on your CV? (By country, with examples)",
  description:
    "When a photo helps, when it hurts, what to do in the UK, US, Germany, France, Switzerland and elsewhere, how to choose and place one, and how it affects ATS parsing.",
  date: "2026-12-20",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "In the UK, Ireland, the US, Canada and Australia: no. Leave the photo off unless the job ad explicitly asks for one (some acting, modelling and front-of-house roles do). In much of continental Europe, including Germany, Switzerland, Austria and France, a photo is still common and often expected, though not required. When in doubt, follow the country where the job is, not the country you come from, and look at what the job ad and the employer's own careers page say.",
        "Below: why the answer differs by country, a country-by-country guide, how to choose a photo when you do include one, where to put it, what it does to applicant tracking systems, and a personal details header rewritten.",
      ],
    },
    {
      heading: "Why the answer depends on where you apply",
      blocks: [
        "A CV photo is a convention, not a rule of good writing. Two things shape the convention in each country.",
        {
          list: [
            "Anti-discrimination practice. A photo shows things an employer is not supposed to base a decision on: apparent age, ethnicity, sex, sometimes religion or disability. In the US, guidance from the Equal Employment Opportunity Commission treats asking applicants for race-related information before hiring as something that can be used as evidence of discrimination ([EEOC, pre-employment inquiries and race](https://www.eeoc.gov/pre-employment-inquiries-and-race)). Employers in English-speaking countries therefore tend to avoid receiving photos at all, and some recruiters remove them before passing a CV on.",
            "Local habit. In German-speaking countries the CV (Lebenslauf) has traditionally included a professional photo, and many recruiters there still expect one. Habits change slowly, so the photo has stayed even as many large and international employers have stopped asking for it.",
          ],
        },
        "So the same photo can look professional in Munich and odd in Manchester. Neither reading is about you; it is about what the person reading your CV is used to.",
      ],
    },
    {
      heading: "Country-by-country guide",
      blocks: [
        "These are common norms, not laws. Large international companies often follow English-speaking conventions everywhere, and individual employers vary. If the ad says \"no photos\" or \"CV with photo\", do what it says.",
      ],
      subsections: [
        {
          heading: "UK and Ireland: no photo",
          blocks: [
            "A photo is unusual and can look out of place. It also takes space that you need for your experience on a two-page CV. Leave it off, along with date of birth, marital status and nationality (unless your right to work is relevant, in which case state that instead: \"Full right to work in the UK\"). See [CV vs resume](/blog/cv-vs-resume) for the other differences between UK and US conventions.",
          ],
        },
        {
          heading: "United States and Canada: no photo",
          blocks: [
            "Do not add a photo to a resume. Many employers prefer not to receive personal information that could expose them to discrimination claims, and a photo is the most visible example. Your LinkedIn profile is where a photo belongs.",
          ],
        },
        {
          heading: "Australia and New Zealand: no photo",
          blocks: [
            "Same as the UK: leave it off unless the role specifically calls for it.",
          ],
        },
        {
          heading: "Germany and Austria: usually yes",
          blocks: [
            "A professional photo is still common and many recruiters expect one, especially at small and medium-sized companies and in traditional sectors. Some employers, particularly international ones and startups, explicitly ask for applications without photos. If the ad is in English and the company works internationally, a CV without a photo is generally fine; if the ad is in German and the company is local, include one.",
          ],
        },
        {
          heading: "Switzerland: usually yes",
          blocks: [
            "Photos are common in Swiss applications, in German-, French- and Italian-speaking regions alike. As in Germany, multinationals are less attached to them.",
          ],
        },
        {
          heading: "France and Belgium: optional, often included",
          blocks: [
            "A photo is common but no longer expected everywhere. It is frequent in sales, hospitality and customer-facing roles, and less so in tech and at large groups that run anonymised hiring. If you include one, it must be professional; a casual photo hurts more than no photo.",
          ],
        },
        {
          heading: "Netherlands and the Nordic countries: optional",
          blocks: [
            "Both are seen. Many recruiters do not mind either way, and many international employers there prefer no photo. A plain CV without one is a safe default.",
          ],
        },
        {
          heading: "Southern and Eastern Europe, the Middle East and much of Asia",
          blocks: [
            "Photos are widely used in many of these countries. Check a few current job ads and CV examples from the specific country and sector before deciding, because practice varies a lot between countries and between local and international employers.",
          ],
        },
      ],
    },
    {
      heading: "If you include a photo: how to choose it",
      blocks: [
        "A bad photo is worse than none. The photo should look like you on a normal working day in the job you are applying for.",
        {
          list: [
            "Head and shoulders, facing the camera or slightly turned, eyes at the camera.",
            "Plain, light or neutral background. No holiday scenery, no cropped-out friends, no car interior.",
            "Clothing you would wear to the interview for this role. A suit for a bank, a clean shirt or top for most office jobs.",
            "Even, soft light on your face. Daylight from a window works; overhead light and flash tend to create hard shadows.",
            "Recent: within the last couple of years, and looking like you do now.",
            "No filters, heavy retouching or sunglasses. A natural, friendly expression; a slight smile is fine.",
            "Good resolution, but a small file. Compress the image so the whole CV stays a few hundred kilobytes, not several megabytes.",
          ],
        },
        "You do not need a professional photographer. A phone on a timer or a friend, a window to the side and a plain wall will do, as long as the result is sharp and well lit.",
      ],
    },
    {
      heading: "Where to put it",
      blocks: [
        "Put the photo in the header of the first page, usually the top right or top left, next to your name and contact details. Keep it small: roughly passport-sized on the page (around 3.5 to 4.5 cm tall on A4) is enough. It should support the CV, not dominate it.",
        {
          list: [
            "Only on the first page, only once.",
            "Not as a background or watermark behind the text.",
            "Not inside a decorative shape that takes a quarter of the page.",
            "Never as your entire CV. A CV saved as one big image cannot be read by recruiting software or searched by a recruiter.",
          ],
        },
      ],
    },
    {
      heading: "Photos and applicant tracking systems",
      blocks: [
        "Most employers that receive many applications run CVs through an applicant tracking system (ATS), which extracts your text into fields. The photo itself is usually ignored by that extraction. The risks come from how the photo is placed:",
        {
          list: [
            "Layouts built around a photo often use text boxes, tables and columns, which some parsers read in the wrong order or skip.",
            "Text placed on top of an image, or contact details embedded in an image, may not be extracted at all.",
            "A CV exported as a scanned or image-only PDF has no text to read.",
          ],
        },
        "A quick test: open your PDF, select all the text and paste it into a plain text editor. If your name, contact details and job titles come out in a sensible order, a parser will most likely read them too. Our guide to [making your CV ATS-friendly](/blog/ats-friendly-cv) covers the other formatting traps.",
      ],
    },
    {
      heading: "A personal details header, rewritten",
      blocks: [
        "The photo is usually part of a bigger question: how much personal information to put at the top. These examples are illustrative.",
        {
          before:
            "[Large holiday photo] CURRICULUM VITAE. Jane Doe. Born 14/03/1992 in Lyon. Married, two children. Nationality: French. Address: 12 rue des Lilas, 69003 Lyon. Phone: +33 6 12 34 56 78. Email: janedoe92@hotmail.com",
          after:
            "Jane Doe. Product Marketing Manager. Lyon, France · +33 6 12 34 56 78 · jane.doe@example.com · linkedin.com/in/janedoe",
          why: "For a UK or US application, the rewrite removes the photo, date of birth, marital status, children and full street address: none of them help the employer judge your work, and several invite bias. It adds a target job title, a professional email address and a LinkedIn link. For a German or Swiss application, add a small professional headshot to the same header, and nothing else from the original.",
        },
        {
          before:
            "Photo: cropped from a wedding picture, taking a third of the page, with the name and contact details written in white text over it.",
          after:
            "Photo: a head-and-shoulders shot against a plain wall, passport-sized in the top right corner. Name, job title and contact details as normal text to its left.",
          why: "The rewrite looks professional, leaves room for content and keeps every contact detail as selectable text that software and recruiters can copy.",
        },
      ],
    },
    {
      heading: "What matters more than the photo",
      blocks: [
        "Whatever you decide, the photo will not get you the interview: the content will. Recruiters look for a clear match between your experience and the job. Spend the time you would spend on a photo shoot on the parts that decide the outcome:",
        {
          list: [
            "A summary that states who you are and what you bring to this role. See [how to write a CV summary](/blog/how-to-write-a-cv-summary).",
            "Bullet points that show results, not duties. See [how to quantify achievements on your CV](/blog/quantify-achievements-on-cv).",
            "The right length for your market. The free [CV length checker](/tools/cv-length-checker) tells you if yours is too long or too short.",
            "The words from the job ad. Paste both into the free [CV keyword checker](/tools/cv-keyword-checker) to see what is missing.",
          ],
        },
        "If you want a second opinion on the whole document, [run your CV through the free analyzer](/) for a score and specific advice on what to fix first. It reads the text of your CV, so it also tells you quickly whether the content can be extracted at all.",
      ],
    },
  ],
  faq: [
    {
      question: "Is it illegal to put a photo on a CV?",
      answer:
        "No. You are free to include a photo anywhere. The question is whether the employer wants one. In English-speaking countries, many employers prefer not to receive photos and some will ignore or remove them; in German-speaking countries, a photo is often expected.",
    },
    {
      question: "Will a photo get my CV rejected in the UK or the US?",
      answer:
        "Usually not on its own, but it can look unprofessional to recruiters who are not used to it and takes space from your experience. There is no upside, so leave it off unless the ad asks for one.",
    },
    {
      question: "I'm applying from Germany to a job in the UK. Should I keep my photo?",
      answer:
        "No. Follow the conventions of the country where the job is. Remove the photo, date of birth and marital status, and adapt the rest of the format to UK norms.",
    },
    {
      question: "Can I use a selfie?",
      answer:
        "Only if it does not look like one: shot from eye level, sharp, well lit, against a plain background, with interview-appropriate clothing. Arm-length angles, filters and busy backgrounds give it away.",
    },
    {
      question: "Should I put a photo on my LinkedIn profile even if not on my CV?",
      answer:
        "Yes. A professional photo on LinkedIn is standard in every country, including the UK and the US. Use the same kind of photo described above.",
    },
    {
      question: "Does a photo affect ATS parsing?",
      answer:
        "The image itself is usually ignored. Problems come from layouts built around it, such as text boxes, columns or text placed over the image, and from image-only PDFs. Keep all text as real, selectable text.",
    },
  ],
};

export default post;
