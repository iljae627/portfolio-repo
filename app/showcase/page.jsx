import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortfolioEntry from "@/components/PortfolioEntry";
import WorkVisual from "@/components/WorkVisual";
import { featuredWork } from "@/lib/portfolio-work";
import styles from "../entry.module.css";

export const metadata = {
  title: "대표 프로젝트",
  description: "정일재가 맡은 세 가지 대표 보안 사례의 역할, 판단과 공개 근거.",
};

export default function Showcase() {
  return (
    <PortfolioEntry view="showcase">
      <div className={styles.detailIntro}>
        <h1>대표 프로젝트</h1>
        <p>VM 리버싱, 침해사고 분석, 소프트웨어 공급망 검증에서 맡은 작업입니다.</p>
      </div>
      <div className={styles.cases}>
        {featuredWork.map(project => (
          <article className={styles.case} id={project.slug} key={project.slug} aria-labelledby={`case-${project.slug}`}>
            <figure className={styles.evidence}>
              <WorkVisual project={project} detail />
              <figcaption>{project.imageCredit}</figcaption>
            </figure>
            <div className={styles.caseText}>
              <p className={styles.category}>{project.category} <span aria-hidden="true">·</span> <time dateTime={project.date}>{project.date.slice(0,7).replace("-", ".")}</time></p>
              <h2 id={`case-${project.slug}`}>{project.name}</h2>
              <p className={styles.achievement}>{project.achievement}</p>
              <dl className={styles.facts}>
                <div><dt>담당 역할</dt><dd>{project.role}</dd></div>
                <div><dt>결과</dt><dd>{project.result}</dd></div>
              </dl>
              <Link className={styles.caseLink} href={`/work/${project.slug}`}>분석과 근거 보기 <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>
    </PortfolioEntry>
  );
}
