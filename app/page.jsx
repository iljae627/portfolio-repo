import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import PortfolioEntry from "@/components/PortfolioEntry";
import { homeHighlights } from "@/lib/portfolio-work";
import styles from "./entry.module.css";

export default function Home() {
  return (
    <PortfolioEntry>
      <div className={styles.intro}>
        <h1>정일재</h1>
        <p className={styles.track}>디지털 포렌식·침해사고 분석 지망</p>
        <p>로그와 메모리에서 단서를 찾아 사건의 흐름을 재구성합니다.</p>
        <div className={styles.actions}>
          <a href="/showcase" className={styles.action}>대표 사례 보기 <ArrowRight size={16} aria-hidden="true" /></a>
          <a href="/resume-iljae-jeong.pdf" className={styles.action}><FileText size={16} aria-hidden="true" /> 이력서 PDF</a>
        </div>
      </div>
      <section id="selected-work" tabIndex={-1} className={styles.highlights} aria-labelledby="highlights-title">
        <h2 id="highlights-title">대표 성과</h2>
        <ul>
          {homeHighlights.map(({ project, href, contribution, label }) => (
            <li key={project.slug}>
              <a href={href}>
                <strong>{label ?? project.name}</strong>
                <span>{project.achievement}</span>
                <span>{contribution}</span>
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="contact" tabIndex={-1} className={styles.contact} aria-labelledby="entry-contact">
        <h2 id="entry-contact">연락처</h2>
        <a href="mailto:iljae627@gmail.com"><Mail size={16} aria-hidden="true" /> iljae627@gmail.com</a>
        <a href="https://github.com/iljae627">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
      </section>
    </PortfolioEntry>
  );
}
