import PortfolioEntry from "@/components/PortfolioEntry";
import BusinessCard from "@/components/BusinessCard";
import nameCard from "@/app/home.module.css";
import styles from "../entry.module.css";

export const metadata = { title: "소개", description: "정일재의 전공과 분석 작업에 대한 소개." };

export default function About() {
  return (
    <PortfolioEntry view="about">
      <div className={styles.detailIntro}>
        <h1>소개</h1>
        <p>중부대학교 정보보호학과 정일재입니다. 분석에서 관찰한 사실과 해석을 구분하고, 검증한 범위를 기록하는 데 관심이 있습니다.</p>
      </div>
      <div className={styles.endSpace}>
        <div className="portfolio-contact-links">
          <a className="portfolio-link" href="/resume-iljae-jeong.pdf">이력서 PDF</a>
          <a className="portfolio-link" href="mailto:iljae627@gmail.com">이메일</a>
          <a className="portfolio-link" href="https://github.com/iljae627">GitHub</a>
        </div>
        <details className="portfolio-project-notes">
          <summary>3D 명함 보기</summary>
          <div className={nameCard.nameCardPanel}><BusinessCard /></div>
        </details>
      </div>
    </PortfolioEntry>
  );
}
