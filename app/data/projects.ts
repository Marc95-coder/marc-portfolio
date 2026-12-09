export type ProjectStatus = "live" | "building" | "concept";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  status: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "This Website",
    description:
      "My personal portfolio website — built by me with Next.js, TypeScript and Tailwind CSS. I use modern AI development tools like Cursor, Claude and ChatGPT as support while building. The project documents my learning progress and is continuously being improved.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "live",
    githubUrl: "https://github.com/Marc95-coder/marc-portfolio",
    liveUrl: "https://marc-portfolio-opal.vercel.app/",
  },
  {
    title: "Food Roulette",
    description:
      "A PWA that uses a casino-style roulette wheel to suggest a random meal — filtered by cuisine, diet, budget and prep time. Includes 59 dishes with recipe variants (meat, fish, vegetarian, vegan), portion scaling with price calculation, a shopping list with direct links to Migros and Coop, WhatsApp sharing, and favourites and locked dishes that influence spin probabilities. Installable on mobile as a PWA with deep links to individual recipes.",
    tags: ["HTML", "CSS", "JavaScript", "JSON", "Service Worker"],
    status: "live",
    githubUrl: "https://github.com/Marc95-coder/food_roulette",
    liveUrl: "https://marc95-coder.github.io/food_roulette",
  },
  {
    title: "Job Application Agent",
    description:
      "Automates my own job search end-to-end. n8n (self-hosted on Docker) reads job alert emails every morning from jobs.ch and LinkedIn, scores each listing against my profile using the Claude API, drafts a cover letter for strong matches, logs everything to Google Sheets, and sends me a daily email summary. Will be published on GitHub.",
    tags: ["n8n", "Docker", "Claude API", "Gmail API", "Google Sheets"],
    status: "building",
  },
  {
    title: "FlashcardApp",
    description:
      "A desktop app that automatically generates flashcards and study questions from lecture PDFs using an LLM. Built in Java with a JavaFX interface.",
    tags: ["Java", "JavaFX", "Maven", "LLM API"],
    status: "building",
  },
  {
    title: "Flashcard Learning Platform",
    description:
      "My biggest personal software project so far. A learning platform with spaced repetition, custom card decks and a modern interface. I am actively developing this project and will publish it on GitHub later.",
    tags: ["Next.js", "TypeScript", "React"],
    status: "building",
  },
];
