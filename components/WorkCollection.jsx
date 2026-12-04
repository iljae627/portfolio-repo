"use client";

import { useState } from "react";
import WorkGrid from "./WorkGrid";
import styles from "./work-gallery.module.css";

export default function WorkCollection({ latest, representative }) {
  const [sort, setSort] = useState("latest");
  return (
    <section aria-label="프로젝트와 활동 목록" className={styles.collection}>
      <div className={styles.sort} role="group" aria-label="프로젝트 정렬">
        <button type="button" onClick={() => setSort("latest")} aria-pressed={sort === "latest"}>최신순</button>
        <button type="button" onClick={() => setSort("representative")} aria-pressed={sort === "representative"}>대표 성과순</button>
      </div>
      <WorkGrid lead projects={sort === "latest" ? latest : representative} />
    </section>
  );
}
