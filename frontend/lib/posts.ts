// Blog articles live in the repo: no CMS. Each paragraph is a plain string.
export type Section = { heading: string; paragraphs: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  sections: Section[];
};

export const POSTS: Post[] = [
  {
    slug: "how-long-should-a-cv-be",
    title: "How long should a CV be?",
    description:
      "One page or two? A practical rule for choosing the right CV length for your experience level.",
    date: "2026-12-05",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Aim for one page if you have under ten years of experience, and two pages at most if you have more. Recruiters spend seconds on a first pass, so every line must earn its place.",
        ],
      },
      {
        heading: "Length by experience level",
        paragraphs: [
          "Students and early-career candidates: one page. Show education, internships, projects and the skills you can prove.",
          "Mid-career (3 to 10 years): one page is usually enough, and a dense second page rarely helps. Cut older roles to a single line.",
          "Senior and managerial profiles: two pages is acceptable when the second page carries real, recent achievements rather than a long history.",
        ],
      },
      {
        heading: "How to cut a CV down",
        paragraphs: [
          "Remove roles older than 10 to 15 years unless they are directly relevant. Replace duty lists with two or three results per role, ideally with numbers.",
          "Drop generic lines such as hobbies, references on request and a full address. Keep a short summary only if it says something the rest of the CV does not.",
        ],
      },
      {
        heading: "Length is a symptom, not the goal",
        paragraphs: [
          "A tight two-page CV beats a padded one-pager in tiny font. Judge each line by whether it helps the recruiter decide to call you.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}
