"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { sceneStudies } from "../lib/scene-studies";

export function dismissStudy(control, setStudyId) {
  control.studyManual = false;
  control.studyPinned = false;
  control.studyFocused = false;
  control.studyDismissed = true;
  setStudyId("");
}

export default function StudyOverlay({ control, studyId, setStudyId, ready }) {
  const study = sceneStudies[studyId];
  const cardId = useId();
  const toggle = useRef(null);

  function close() {
    dismissStudy(control, setStudyId);
    toggle.current?.focus();
  }

  return (
    <>
      <svg className="study-overlay" aria-hidden="true"><rect data-study-box rx="8" /><path data-study-line /></svg>
      <section
        id={cardId} className="study-card" hidden={!study} aria-label="장면 속 분석 기록"
        onPointerEnter={() => { control.studyPinned = true; }}
        onPointerLeave={() => { control.studyPinned = !!control.studyFocused; }}
        onFocus={() => { control.studyFocused = true; control.studyPinned = true; }}
        onBlur={event => {
          if (event.currentTarget.contains(event.relatedTarget)) return;
          control.studyFocused = false;
          control.studyPinned = false;
        }}
        onKeyDown={event => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          close();
        }}
      >
        <button className="study-close" type="button" aria-label="분석 기록 닫기" onClick={close}>×</button>
        {study && (
          <a href={study.href}>
            <Image src={study.image} width={48} height={48} alt="" sizes="48px" />
            <span><strong>{study.title}</strong><small>{study.text}</small></span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </section>
      <button
        ref={toggle} className="study-toggle" type="button" hidden={!ready}
        aria-controls={cardId} aria-expanded={!!study}
        onClick={() => {
          if (study) { dismissStudy(control, setStudyId); return; }
          control.studyDismissed = false;
          control.studyManual = true;
        }}
      >
        장면 속 분석 기록 {study ? <X size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
      </button>
    </>
  );
}
