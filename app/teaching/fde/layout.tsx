import Link from "next/link";
import { NavBar } from "@/app/components/NavBar";
import styles from "./course.module.css";

export default function CourseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavBar />
      <main id="main-content" className={styles.course}>
        <nav className={styles.breadcrumb} aria-label="Course navigation">
          <Link href="/teaching">Teaching</Link>
          <span aria-hidden="true">/</span>
          <Link href="/teaching/fde">Forward Deployed Engineering</Link>
        </nav>
        {children}
      </main>
    </>
  );
}
