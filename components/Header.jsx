"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Aperture, Archive, ArrowLeft, Briefcase, CircleUserRound, LayoutGrid, ScanLine } from "lucide-react";

const sharedRoutes = new Set(["/", "/showcase", "/projects", "/interests", "/archive", "/about", "/sources"]);

const links = [
  ["/showcase", "대표 작업", LayoutGrid],
  ["/projects", "프로젝트", Briefcase],
  ["/interests", "관심 분야", Aperture],
  ["/archive", "아카이브", Archive],
  ["/about", "소개", CircleUserRound],
];

export default function Header() {
  const path = usePathname();
  if (sharedRoutes.has(path) || path.startsWith("/work/")) return null;

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <Link href="/showcase" className="site-brand">
          <span><ScanLine size={17} strokeWidth={1.85} aria-hidden="true" /></span>
          정일재
        </Link>
        <nav aria-label="주 메뉴" className="glass-dock">
          {links.map(([href, label, Icon]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : href === "/projects" && path.startsWith("/work/") ? "location" : undefined}
              prefetch={href === "/archive" ? false : undefined}
            >
              <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <a className="site-contact site-overview-link" href="/">
          <ArrowLeft size={16} aria-hidden="true" /> <span>첫 화면</span>
        </a>
      </div>
    </header>
  );
}
