import { businessPmCourse } from "@/lib/teaching-catalog";
import lessons from "./lessons.json";

export const weeks = lessons;

export const phases = [
  { title: "Choose a customer and a problem", weeks: weeks.slice(0, 3) },
  { title: "Design a viable AI product", weeks: weeks.slice(3, 7) },
  { title: "Test quality, economics, and control", weeks: weeks.slice(7, 11) },
  { title: "Launch and manage the product", weeks: weeks.slice(11) },
];

export function lessonPath(slug: string) {
  return businessPmCourse.href + "/" + slug;
}

export const book = {
  title: "Building AI-Powered Products",
  author: "Marily Nika",
  publisher: "O’Reilly",
  year: 2025,
  href: "https://books.google.com/books/about/Building_AI_Powered_Products.html?id=ycZGEQAAQBAJ",
  reason: "It follows a product from opportunity selection through rollout and gives a new product manager practical ways to compare build and buy options, measure quality, and set limits on an agent’s actions.",
};

export const leadershipBook = {
  title: "Strategic AI Product Leadership",
  author: "Derya Isler",
  publisher: "Addison-Wesley Professional",
  year: 2026,
  href: "https://www.pearson.com/en-us/subject-catalog/p/strategic-ai-product-leadership-build-successful-ai-products-to-transform-your-business/P200000014617/9780135491140",
  reason: "For readers managing several products, the chapters on prioritizing initiatives, measuring success, and organizational readiness extend the portfolio and rollout lessons.",
};

export const universityCourses = [
  {
    school: "Stanford University",
    title: "Building and Evaluating AI Products and Agents",
    href: "https://web.stanford.edu/class/msande203/syllabus/",
    role: "The public Fall 2026 syllabus and reading list connect discovery to evaluation. They inform how we compare a prototype with a baseline and use observed failures to make a launch decision.",
  },
  {
    school: "MIT Sloan School of Management",
    title: "New Enterprises",
    href: "https://ocw.mit.edu/courses/15-390-new-enterprises-spring-2013/pages/lecture-notes/",
    role: "These open entrepreneurship lectures supply the commercial foundation. The sessions on customer segmentation, value, acquisition cost, and distribution help explain how an AI product can earn its place in a buyer’s budget.",
  },
  {
    school: "Duke University",
    title: "AI Product Management",
    href: "https://online.duke.edu/course/ai-product-management/",
    role: "Duke’s public specialization outline provides a model for teaching machine learning intuition, privacy, and cross-functional product leadership without a programming prerequisite. Its taught courses are delivered through Coursera.",
  },
];
