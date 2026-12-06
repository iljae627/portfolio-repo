"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Aperture, Archive, ArrowLeft, Briefcase, CircleUserRound, LayoutGrid, ScanLine } from "lucide-react";

const links = [
  ["/showcase", "대표 프로젝트", LayoutGrid],
  ["/projects", "다른 프로젝트", Briefcase],
  ["/interests", "관심 분야", Aperture],
  ["/archive", "아카이브", Archive],
  ["/about", "소개", CircleUserRound],
];

export default function Header({ featuredPaths }) {
  const path = usePathname();
  const home = path === "/";
  const activePath = path === "/sources" ? "/archive"
    : featuredPaths.includes(path) ? "/showcase"
    : path?.startsWith("/work/") ? "/projects"
    : path;

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <Link href="/" className="site-brand" aria-label="정일재 첫 화면">
          <span><ScanLine size={17} strokeWidth={1.85} aria-hidden="true" /></span>
          정일재
        </Link>
        <nav aria-label="주 메뉴" className="glass-dock">
          {links.map(([href, label, Icon]) => (
            <Link
              key={href}
              href={href}
              aria-current={activePath === href ? (path === href ? "page" : "location") : undefined}
              prefetch={href === "/archive" ? false : undefined}
            >
              <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        {home ? (
          <div className="site-shortcuts">
            <a href="#selected-work">대표 성과</a>
            <a href="#contact">연락처</a>
          </div>
        ) : (
          <Link className="site-contact" href="/">
            <ArrowLeft size={16} aria-hidden="true" /> 첫 화면
          </Link>
        )}
      </div>
    </header>
  );
}
