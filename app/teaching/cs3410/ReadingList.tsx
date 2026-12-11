import type { HciReading } from "@/lib/hci/types";
import styles from "./reader.module.css";

export function ReadingList({ readings }: { readings: HciReading[] }) {
  return (
    <ul className={styles.readings}>
      {readings.map(({ href, title, guide, alternative }) => (
        <li key={href}>
          <a href={href}>{title}</a>
          <p>{guide}</p>
          {alternative && (
            <a className={styles.alternative} href={alternative.href}>
              {alternative.title}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
