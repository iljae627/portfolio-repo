import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { milestones } from "@/lib/projects";

export const metadata = { title: "소개", description: "정일재의 전공, 주요 활동과 연락처." };

export default function About() {
  return (
    <main id="main" className="shell portfolio-page">
      <h1>정일재</h1>
      <p className="portfolio-intro">중부대학교 정보보호학과에서 공부합니다. 디지털 포렌식과 Android 앱 분석에 관심이 있고, CTF와 팀 프로젝트에서 분석과 도구 개발을 경험했습니다.</p>
      <Link href="/interests" className="portfolio-link">관심 분야 <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <section className="portfolio-section" aria-labelledby="milestones">
        <div className="portfolio-section-heading"><h2 id="milestones">주요 활동</h2></div>
        <ul className="portfolio-milestones">
          {milestones.slice(0, 3).map(item => (
            <li key={item.title}>
              <a href={item.url}>
                <time>{item.date}</time>
                <span>{item.title}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="about-contact">
        <div className="portfolio-section-heading"><h2 id="about-contact">연락처</h2></div>
        <div className="portfolio-contact-links">
          <a className="portfolio-link" href="mailto:iljae627@gmail.com">iljae627@gmail.com <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="portfolio-link" href="https://github.com/iljae627">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="portfolio-link" href="https://iljae627.github.io">기술 블로그 <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>
    </main>
  );
}
