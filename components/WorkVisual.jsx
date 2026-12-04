import Image from "next/image";
import { ArrowDown, Award, GitMerge } from "lucide-react";
import styles from "./work-gallery.module.css";

export default function WorkVisual({ project, lead = false, detail = false }) {
  const { image } = project;
  if (!image) {
    return project.slug === "collector" ? (
      <div className={`${styles.visual} ${styles.lineage}`} aria-hidden="true">
        <div><span>npm</span><span>GitHub</span><span>Sigstore / Rekor</span></div>
        <ArrowDown size={24} strokeWidth={1.4} />
        <strong><GitMerge size={23} strokeWidth={1.5} /> Release lineage</strong>
      </div>
    ) : (
      <div className={`${styles.visual} ${styles.award}`} aria-hidden="true">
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
        sizes={lead || detail ? "(max-width: 700px) 100vw, 58vw" : "(max-width: 700px) 100vw, (max-width: 940px) 50vw, 360px"}
        style={{ objectPosition: image.position }}
      />
    </div>
  );
}
