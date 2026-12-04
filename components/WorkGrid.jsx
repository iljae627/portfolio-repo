import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import WorkVisual from "./WorkVisual";
import styles from "./work-gallery.module.css";

export default function WorkGrid({ projects, lead = false }) {
  return (
    <ul className={styles.grid}>
      {projects.map((project, index) => (
        <li className={lead && index === 0 ? styles.lead : undefined} key={project.slug}>
          <Link className={styles.card} href={`/work/${project.slug}`}>
            <WorkVisual project={project} lead={lead && index === 0} />
            <div className={styles.copy}>
              <div className={styles.meta}>
                <span>{project.category}</span>
                <time dateTime={project.date}>{project.date.slice(0, 7).replace("-", ".")}</time>
              </div>
              <h3>{project.name}</h3>
              <p className={styles.achievement}>{project.achievement}</p>
              <p className={styles.summary}>{project.short}</p>
              <ArrowUpRight className={styles.arrow} size={21} strokeWidth={1.5} aria-hidden="true" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
