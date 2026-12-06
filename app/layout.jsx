import "./globals.css";
import "./glass.css";
import Header from "@/components/Header";
import { featuredWork } from "@/lib/portfolio-work";
import Link from "next/link";
const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadata = {
  metadataBase: new URL(site),
  title: { default: "정일재 — 정보보호 포트폴리오", template: "%s | 정일재" },
  description:
    "정보보호를 공부하는 정일재의 포트폴리오. 디지털 포렌식, CTF 분석과 보안 도구 개발을 소개합니다.",
  openGraph: {
    title: "정일재 — 정보보호 포트폴리오",
    description: "Digital Forensics · Security Research · Development",
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }) {
  return (
    <html lang="ko">
      <body>
        <a href="#main" className="skip-link">
          본문으로 이동
        </a>
        <Header featuredPaths={featuredWork.map(project => "/work/" + project.slug)} />
        {children}
        <footer className="footer shell site-footer">
          <div>
            <span>© 2026 정일재</span>
            <Link href="/archive">아카이브</Link>
            <Link href="/sources">출처</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
