// Blog articles live in the repo (frontend/content/blog): no CMS.
import actionVerbs from "@/content/blog/action-verbs-for-cv";
import atsCv from "@/content/blog/ats-friendly-cv";
import commonMistakes from "@/content/blog/common-cv-mistakes";
import quantify from "@/content/blog/quantify-achievements-on-cv";
import careerGap from "@/content/blog/explain-career-gap-on-cv";
import cvVsResume from "@/content/blog/cv-vs-resume";
import coverLetter from "@/content/blog/how-to-write-a-cover-letter";
import tellMe from "@/content/blog/tell-me-about-yourself";
import careerChange from "@/content/blog/career-change-cv";
import tailorCv from "@/content/blog/tailor-cv-to-job-description";
import weakness from "@/content/blog/greatest-weakness-interview";
import cvLength from "@/content/blog/how-long-should-a-cv-be";
import cvSummary from "@/content/blog/how-to-write-a-cv-summary";
import noExperience from "@/content/blog/cv-with-no-experience";
import skills from "@/content/blog/skills-to-put-on-cv";
import starMethod from "@/content/blog/star-method-interview";
import interviewQuestions from "@/content/blog/questions-to-ask-at-the-end-of-an-interview";
import hireYou from "@/content/blog/why-should-we-hire-you";
import photo from "@/content/blog/photo-on-cv";
import hobbies from "@/content/blog/hobbies-and-interests-on-cv";
import references from "@/content/blog/references-on-cv";
import thankYou from "@/content/blog/thank-you-email-after-interview";
import salary from "@/content/blog/salary-expectations-interview";
import chatgptCv from "@/content/blog/chatgpt-cv";
import education from "@/content/blog/education-on-cv";
import workExperience from "@/content/blog/work-experience-on-cv";
import cvFormat from "@/content/blog/cv-format";
import workHere from "@/content/blog/why-do-you-want-to-work-here";
import languageSkills from "@/content/blog/language-skills-on-cv";
import leavingReason from "@/content/blog/reason-for-leaving-a-job";
import followUp from "@/content/blog/follow-up-on-job-application";
import personalDetails from "@/content/blog/personal-details-on-cv";

// A paragraph may contain inline links written as [text](/path or https://...).
export type Block =
  | string
  | { list: string[] }
  | { before: string; after: string; why: string };

export type Section = {
  heading: string;
  blocks: Block[];
  subsections?: { heading: string; blocks: Block[] }[];
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  sections: Section[];
  faq?: { question: string; answer: string }[];
};

// Newest first.
export const POSTS: Post[] = [personalDetails, followUp, leavingReason, languageSkills, workHere, cvFormat, workExperience, education, chatgptCv, salary, thankYou, references, hobbies, photo, hireYou, interviewQuestions, starMethod, skills, noExperience, weakness, tailorCv, careerChange, tellMe, coverLetter, cvVsResume, careerGap, quantify, commonMistakes, actionVerbs, atsCv, cvSummary, cvLength];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}
