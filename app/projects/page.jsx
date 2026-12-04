import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import WorkCollection from "@/components/WorkCollection";
import { latestWork, representativeWork } from "@/lib/portfolio-work";

export const metadata = { title: "프로젝트", description: "정일재의 프로젝트, 보안 대회와 분석 작업." };

export default function Projects() {
  return (
    <main id="main" className="shell portfolio-page">
      <h1>프로젝트와 활동</h1>
      <WorkCollection latest={latestWork} representative={representativeWork} />
      <Link className="portfolio-link" href="/archive">전체 활동 아카이브 <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </main>
  );
}
