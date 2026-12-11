export type HciReading = {
  title: string;
  href: string;
  guide: string;
  alternative?: { title: string; href: string };
};

export type HciLesson = {
  slug: string;
  title: string;
  summary: string;
  explanation: string[];
  example: { title: string; text: string };
  question: string;
  readings: HciReading[];
};
