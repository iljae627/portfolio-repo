import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "@/app/entry.module.css";

const sections = [
  { id: "overview", href: "/", label: "첫 화면" },
  { id: "showcase", href: "/showcase", label: "대표 프로젝트" },
  { id: "projects", href: "/projects", label: "다른 프로젝트" },
  { id: "interests", href: "/interests", label: "관심 분야" },
  { id: "archive", href: "/archive", label: "아카이브" },
  { id: "about", href: "/about", label: "소개" },
];

function SideLink({ section, back = false, fullDocument = false }) {
  const Arrow = back ? ArrowLeft : ArrowRight;
  const className = back ? `${styles.edge} ${styles.edgeBack}` : styles.edge;
  const content = <><span><Arrow size={20} strokeWidth={1.6} aria-hidden="true" /></span><span className={styles.edgeLabel}>{section.label}</span></>;
  const label = `${back ? "이전 화면" : "다음 화면"} · ${section.label}`;
  return section.href === "/" || fullDocument
    ? <a className={className} href={section.href} aria-label={label}>{content}</a>
    : <Link className={className} href={section.href} aria-label={label}>{content}</Link>;
}

export default function PortfolioEntry({ view = "overview", returnTo, children }) {
  const index = sections.findIndex(section => section.id === view);
  const overview = index === 0;
  const current = index < 0 ? (returnTo?.id ?? (view === "sources" ? "archive" : "projects")) : view;
  const previous = index < 0 ? (returnTo ?? sections.find(section => section.id === current)) : sections[index - 1];
  const next = index < 0 ? null : sections[index + 1];

  return (
    <main id="main" className={`portfolio-entry ${styles.page} ${overview ? styles.overview : styles.detail}`}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <a href="/" className={styles.wordmark} aria-label="정일재 첫 화면">정일재</a>
          {overview ? (
            <nav aria-label="소개 메뉴"><a href="#selected-work">대표 성과</a><a href="#contact">연락처</a></nav>
          ) : (
            <nav aria-label="상세 포트폴리오" className={styles.innerNav}>
              {sections.slice(1).map(section => (
                <Link key={section.id} href={section.href}
                  aria-current={section.id === current ? (index < 0 ? "location" : "page") : undefined}
                  prefetch={section.id === "archive" ? false : undefined}
                >
                  {section.label}
                </Link>
              ))}
            </nav>
          )}
        </header>
        {previous && <SideLink section={previous} back />}
        {next && <SideLink section={next} fullDocument={overview} />}
        <div className={styles.body}>{children}</div>
      </div>
    </main>
  );
}
