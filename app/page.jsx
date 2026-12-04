import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import BusinessCard from "@/components/BusinessCard";
import WorkGrid from "@/components/WorkGrid";
import { featuredWork } from "@/lib/portfolio-work";
import styles from "./home.module.css";

export default function Home() {
  return (
    <main id="main">
      <section className={styles.hero} aria-labelledby="home-name">
        <h1 id="home-name" className="sr-only">정일재 포트폴리오</h1>
        <BusinessCard />
        <a href="#selected-work" className={styles.jump}>
          대표 작업 <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>
      <div className={styles.content}>
        <section id="selected-work" className="shell portfolio-section" aria-labelledby="selected-title">
          <div className="portfolio-section-heading">
            <div>
              <h2 id="selected-title">대표 작업</h2>
            </div>
            <Link className="portfolio-link" href="/projects">
              전체 프로젝트 <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <WorkGrid lead projects={featuredWork} />
        </section>
        <section className={`shell ${styles.contact}`} aria-labelledby="home-contact">
          <h2 id="home-contact">연락하기</h2>
          <div>
            <a className="portfolio-link" href="mailto:iljae627@gmail.com">iljae627@gmail.com <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="portfolio-link" href="https://github.com/iljae627">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </section>
      </div>
    </main>
  );
}
