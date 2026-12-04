import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { allProjects } from "@/lib/projects";
import { workCases, workSlugs } from "@/lib/portfolio-work";
import ProjectRecord from "./project-record";
import WorkVisual from "@/components/WorkVisual";
import styles from "@/components/work-gallery.module.css";

export function generateStaticParams() {
  return workSlugs.map(slug => ({ slug }));
}

function findProject(slug) {
  const work = workCases.find(item => item.slug === slug);
  if (work) return work;
  return allProjects.find(item => item.slug === slug);
}

export async function generateMetadata({ params }) {
  const project = findProject((await params).slug);
  return { title: project?.name || "프로젝트", description: project?.short };
}

export default async function Project({ params }) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  if (!project.achievement) return <ProjectRecord project={project} />;

  return (
    <main id="main" className="shell portfolio-page portfolio-detail">
      <Link href="/projects" className="portfolio-link detail-back"><ArrowLeft size={16} aria-hidden="true" /> 전체 프로젝트</Link>
      <div className="portfolio-detail-head">
        <div>
          <p className="portfolio-work-label">
            {project.category} · {project.date.slice(0, 7).replace("-", ".")}
          </p>
          <h1>{project.name}</h1>
          <p className={styles.detailAchievement}>{project.achievement}</p>
          <p className="portfolio-intro">{project.short}</p>
        </div>
        {project.imageCredit && (
          <figure className={styles.detailFigure}>
            <WorkVisual project={project} detail />
            <figcaption>{project.imageCredit}</figcaption>
          </figure>
        )}
      </div>
      <section className="portfolio-project-summary" aria-label="프로젝트 요약">
        <div>
          <h2>담당 역할</h2>
          <p>{project.role}</p>
        </div>
        <div>
          <h2>결과</h2>
          <p>{project.result}</p>
        </div>
      </section>
      {project.sources.length > 0 && (
        <div className="portfolio-contact-links project-records">
          {project.sources.map(([label, url]) => (
            <a href={url} className="portfolio-link" key={url}>
              {label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
          {project.slug === "sunheart-popup" && <Link href="/work/securecommerce" className="portfolio-link">SecureCommerce 쇼핑몰 사례 <ArrowUpRight size={16} aria-hidden="true" /></Link>}
        </div>
      )}
      {project.approach?.length > 0 && (
        <details className="portfolio-project-notes">
          <summary>작업 과정 보기</summary>
          <h2>접근 방법</h2>
          <ol>{project.approach.map(step => <li key={step}>{step}</li>)}</ol>
        </details>
      )}
    </main>
  );
}
