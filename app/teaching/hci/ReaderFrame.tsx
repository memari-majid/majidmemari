import Link from "next/link";
import type { ReactNode } from "react";
import { NavBar } from "@/app/components/NavBar";
import { hciCourse } from "@/lib/teaching-catalog";
import styles from "./reader.module.css";

export function ReaderFrame({ current, children }: { current: string; children: ReactNode }) {
  return (
    <>
      <NavBar />
      <main id="main-content" className={styles.reader}>
        <nav aria-label="Course navigation" className={styles.crumbs}>
          <Link href="/teaching">Teaching</Link>
          <span aria-hidden="true">/</span>
          <Link href={hciCourse.href}>{hciCourse.title}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{current}</span>
        </nav>
        {children}
      </main>
    </>
  );
}
