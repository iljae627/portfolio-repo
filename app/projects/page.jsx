import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortfolioEntry from "@/components/PortfolioEntry";
import WorkVisual from "@/components/WorkVisual";
import { additionalWork } from "@/lib/portfolio-work";
import styles from "../entry.module.css";

export const metadata = { title: "다른 프로젝트", description: "정일재가 공개한 개발과 보안 분석 기록을 최신순으로 정리했습니다." };

export default function Projects() {
  return (
    <PortfolioEntry view="projects">
      <div className={styles.detailIntro}>
        <h1>다른 프로젝트</h1>
        <p>공개한 개발과 보안 분석 기록을 최신순으로 모았습니다.</p>
      </div>
      <ul className={styles.projectIndex}>
        {additionalWork.map(project => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}`} className={styles.indexItem}>
              <div className={styles.indexImage}><WorkVisual project={project} compact /></div>
              <div>
                <p className={styles.category}>{project.category} · <time dateTime={project.date}>{project.date.slice(0, 7).replace("-", ".")}</time></p>
                <h2>{project.name}</h2>
                <p className={styles.indexResult}>{project.achievement}</p>
              </div>
              <ArrowRight className={styles.indexArrow} size={18} strokeWidth={1.65} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </PortfolioEntry>
  );
}
