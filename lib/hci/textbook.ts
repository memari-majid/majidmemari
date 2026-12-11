export const textbookPdf = "https://aaltodoc.aalto.fi/server/api/core/bitstreams/976a5436-ad4b-4ecd-94d3-003e4034aaeb/content";

export function textbookPage(page: number) {
  return {
    title: "Read in the textbook PDF · page " + page,
    href: textbookPdf + "#page=" + page,
  };
}
