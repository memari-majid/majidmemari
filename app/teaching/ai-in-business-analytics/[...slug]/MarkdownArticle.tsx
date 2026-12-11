import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import { resolveAnalyticsMarkdownHref, type AnalyticsDocument } from "@/lib/business-analytics";
import styles from "./article.module.css";

type MarkdownNode = { type?: string; value?: string; children?: MarkdownNode[] };

// The snapshot mirrors a published source commit. Adapt only rendered text so
// its source bytes, citation URLs, and document routes keep their provenance.
const courseLabelReplacements = [
  ["MKTG 6640 AI & Text Intelligence", "AI & Text Intelligence"],
  ["MKTG 6601/6602 Causal Analytics I/II", "Causal Analytics I/II"],
  ["MKTG 6620 AI for Business Decisions", "AI for Business Decisions"],
  ["OSC 6610/6611 Analytical Decision Models", "Analytical Decision Models"],
  ["IS 6490 AI for Business Processes", "AI for Business Processes"],
  ["Use Eccles MKTG 4640 as a classroom model", "Use Eccles Marketing Text Analytics as a classroom model"],
  ["Stanford CS329Z's November 4 and 11 evaluation lectures", "the November 4 and 11 evaluation lectures in Stanford's Engineering AI Agents course"],
  ["Marketing Text Analytics (MKTG 4640)", "Marketing Text Analytics"],
  ["Business Analytics (B8101)", "Business Analytics"],
  ["Artificial Intelligence in Finance (MANG6605)", "Artificial Intelligence in Finance"],
  ["Business Experiments: Analytics for Causal Insight (B8257)", "Business Experiments: Analytics for Causal Insight"],
  ["Algorithms for Business Decisions (MKTG 6600)", "Algorithms for Business Decisions"],
  ["Causal Inference (STATS 361)", "Causal Inference"],
  ["Engineering AI Agents (CS329Z)", "Engineering AI Agents"],
  ["Product Management (MSB 341 / IS 693R)", "Product Management"],
  ["Stanford CS 329Z project brief", "Stanford Engineering AI Agents project brief"],
  ["MGT 6214 syllabus", "Business Analytics Practicum syllabus"],
  ["GBA 475P catalog entry", "Online Business Analytics Capstone Project catalog entry"],
  [" · MSB 341 / IS 693R / CS 498R · ", " · "],
  [" · CS 329Z · ", " · "],
  [" · MKTG 4640 · ", " · "],
] as const;

function useDescriptiveCourseNames() {
  return (tree: MarkdownNode) => {
    function visit(node: MarkdownNode) {
      if (node.type === "text" && node.value) {
        for (const [source, display] of courseLabelReplacements) {
          node.value = node.value.replaceAll(source, display);
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}

export function headingSlug(heading: string): string {
  return heading.toLowerCase().trim().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, "").replace(/ /g, "-");
}

function headingText(children: ReactNode): string {
  return Children.toArray(children).map((child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child);
    }
    if (isValidElement<{ children?: ReactNode }>(child)) {
      return headingText(child.props.children);
    }
    return "";
  }).join("");
}

export function MarkdownArticle({ document }: { document: AnalyticsDocument }) {
  const aliases = new Map<string, string>();
  // The original README preserves a legacy GitHub anchor. Map the known
  // anchor syntax onto the following heading without rendering raw HTML.
  const markdown = document.markdown
    .replace(/^# [^\r\n]+\r?\n+/, "")
    .replace(/^<a name="([\w.-]+)"><\/a>\r?\n(?:[ \t]*\r?\n)*(?=## ([^\r\n]+))/gm, (_match, alias: string, title: string) => {
      aliases.set(headingSlug(title), alias);
      return "";
    });
  const slugs = new Set([headingSlug(document.title)]);

  function heading(Tag: "h2" | "h3" | "h4" | "h5" | "h6") {
    return function ArticleHeading({ children }: { children?: ReactNode }) {
      const base = headingSlug(headingText(children));
      let id = base;
      for (let occurrence = 1; slugs.has(id); occurrence++) {
        id = base + "-" + occurrence;
      }
      slugs.add(id);
      const alias = aliases.get(id);
      return <Tag id={id}>{alias && <span id={alias} aria-hidden="true" />}{children}</Tag>;
    };
  }

  return (
    <div className={styles.article}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, useDescriptiveCourseNames]}
        skipHtml
        urlTransform={(href) => defaultUrlTransform(resolveAnalyticsMarkdownHref(document.sourcePath, href))}
        components={{
          h2: heading("h2"),
          h3: heading("h3"),
          h4: heading("h4"),
          h5: heading("h5"),
          h6: heading("h6"),
          pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
          table: ({ children }) => (
            <div className={styles.tableScroll} role="region" aria-label="Scrollable reference table" tabIndex={0}>
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
