import Link from "next/link";
import type { ReactNode } from "react";
import { NavBar } from "@/app/components/NavBar";
import styles from "./course-overview.module.css";

type FrameProps = {
  title: string;
  href: string;
  children: ReactNode;
  showNavBar?: boolean;
};

export function CoursePageFrame({ title, href, children, showNavBar = true }: FrameProps) {
  return (
    <>
      {showNavBar && <NavBar />}
      <main id="main-content" className={styles.frame}>
        <nav className={styles.breadcrumb} aria-label="Course navigation">
          <Link href="/teaching">Teaching</Link>
          <span aria-hidden="true">/</span>
          <Link href={href} aria-current="page">{title}</Link>
        </nav>
        {children}
      </main>
    </>
  );
}

type OverviewProps = {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  description: string;
  audience: string;
  format: string;
  facts?: { label: string; value: string }[];
  action: { label: string; href: string };
  outcomes: string[];
  curriculum: ReactNode;
  resources: ReactNode;
};

const sections = [
  { id: "outcomes", title: "Learning outcomes" },
  { id: "curriculum", title: "Course structure" },
  { id: "resources", title: "Readings and resources" },
] as const;

export function CourseOverview({ title, eyebrow, subtitle, description, audience, format, facts = [], action, outcomes, curriculum, resources }: OverviewProps) {
  const details = [{ label: "Audience", value: audience }, { label: "Format", value: format }, ...facts];
  const bodies = {
    outcomes: <ul className={styles.outcomes}>{outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>,
    curriculum,
    resources,
  };

  return (
    <article className={styles.overview}>
      <header className={styles.hero}>
        <div>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          <p className={styles.intro}>{description}</p>
          <a className={styles.action} href={action.href}>{action.label}<span aria-hidden="true"> →</span></a>
        </div>
        <dl className={styles.facts} aria-label="Course details">
          {details.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </header>
      <nav aria-label="On this page" className={styles.jump}>
        {sections.map(({ id, title: label }) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      {sections.map(({ id, title: label }) => (
        <section key={id} id={id} aria-labelledby={`heading-${id}`} className={styles.section}>
          <h2 id={`heading-${id}`}>{label}</h2>
          <div className={styles.body}>{bodies[id]}</div>
        </section>
      ))}
    </article>
  );
}
