import Image from "next/image";
import { ArrowDown, Award, GitMerge } from "lucide-react";
import styles from "./work-gallery.module.css";

export function WorkEvidence({ evidence }) {
  const Rows = evidence.ordered ? "ol" : "ul";
  return (
    <div className={styles.workEvidence}>
      <strong>{evidence.title}</strong>
      <Rows>
        {evidence.rows.map(([label, value]) => (
          <li key={label}><strong>{label}</strong><span>{value}</span></li>
        ))}
      </Rows>
      <p>{evidence.note}</p>
    </div>
  );
}

export default function WorkVisual({ project, compact = false, detail = false }) {
  const { image } = project;
  if (!image && project.evidence?.ordered && !compact) return <WorkEvidence evidence={project.evidence} />;
  if (!image) {
    return project.slug === "collector" ? (
      <div className={`${styles.visual} ${styles.lineage}`} aria-hidden="true">
        <div><span>npm</span><span>GitHub</span><span>Sigstore / Rekor</span></div>
        <ArrowDown size={24} strokeWidth={1.4} />
        <strong><GitMerge size={23} strokeWidth={1.5} /> Release lineage</strong>
      </div>
    ) : (
      <div className={`${styles.visual} ${styles.award}${compact ? " " + styles.compact : ""}`} aria-hidden="true">
        <Award strokeWidth={1} />
        <span>{project.achievement.split(" · ")[0]}</span>
      </div>
    );
  }

  return (
    <div className={`${styles.visual} ${image.contain ? styles.contain : ""}`}>
      <Image
        src={image.src}
        alt={detail ? image.alt : ""}
        fill
        sizes={compact ? "(max-width: 730px) 72px, 154px" : "(max-width: 730px) 100vw, 55vw"}
        style={{ objectPosition: image.position }}
      />
    </div>
  );
}
