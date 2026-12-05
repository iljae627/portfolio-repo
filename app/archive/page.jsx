import { Suspense } from "react";
import Link from "next/link";
import PortfolioEntry from "@/components/PortfolioEntry";
import styles from "../entry.module.css";
import { getArchive } from "@/lib/content";
import ArchiveExplorer from "@/components/ArchiveExplorer";
import { selectedWriting } from "@/lib/portfolio-work";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "활동 아카이브",
  description:
    "기술 블로그, 전공 학습 노트, GitHub 저장소를 검색하는 정일재의 활동 아카이브.",
};
export default async function Archive({ searchParams }) {
  const [{ items }, filters] = await Promise.all([getArchive(), searchParams]);
  const hasFilters = Boolean(filters?.source);
  const archiveItems = items.map(item => {
    if (item.url === "https://iljae627-portfolio.vercel.app/work/collector") return { ...item, url: "/work/collector" };
    return item;
  });
  return (
    <PortfolioEntry view="archive">
      <div className={styles.detailIntro}><h1>활동 아카이브</h1><p>블로그의 분석 글과 공개 저장소를 검색합니다.</p></div>
      <div className={styles.endSpace}>
        <section className="portfolio-project-notes" aria-labelledby="selected-writing">
          <h2 id="selected-writing">대표 분석 글</h2>
          <ul>{selectedWriting.map(({ title, href }) => <li key={href}><a className="portfolio-link" href={href}>{title}</a></li>)}</ul>
        </section>
        <details className="portfolio-project-notes" open={hasFilters || undefined}>
          <summary>전체 기록 검색 ({items.length}건)</summary>
          <Suspense fallback={<p>아카이브를 불러오는 중입니다.</p>}>
            <ArchiveExplorer items={archiveItems} />
          </Suspense>
        </details>
        <Link className="portfolio-link" href="/sources">기록의 출처</Link>
      </div>
    </PortfolioEntry>
  );
}
