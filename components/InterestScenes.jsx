"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Aperture, Binary, Fingerprint, Pause, Play, RotateCcw } from "lucide-react";
import SequenceScene from "./SequenceScene";
import CyberScene from "./CyberScene";
import styles from "./interests.module.css";

const scenes = [
  {
    id: "forensics", title: "디지털 포렌식", Icon: Fingerprint, Scene: SequenceScene,
    description: "파일·디스크·로그에 남은 단서를 대조해 사건의 흐름을 재구성합니다.",
    phases: [["디스크 살펴보기", 0], ["내부 구조 열기", .53], ["아티팩트 살피기", 1]],
    records: [
      ["/work/digital-forensics", "Digital Forensic Challenge 2026", "참가 중 맡은 분석과 결과"],
      ["https://iljae627.github.io/posts/DFC2026/", "이벤트 로그와 메모리 분석", "Windows 아티팩트와 메모리에 남은 단서"],
      ["https://iljae627.github.io/posts/dfc-2-2026/", "Who Stole My Storage?", "MinIO 접근 기록으로 재구성한 타임라인"],
    ],
  },
  {
    id: "android", title: "Android 앱 분석", Icon: Aperture, Scene: SequenceScene,
    description: "앱의 코드와 실행 동작을 비교해 데이터가 어디에 남고, 컴포넌트가 어떻게 상호작용하는지 살펴봅니다.",
    phases: [["기기 살펴보기", 0], ["내부 부품 열기", .52], ["부품 구조 펼치기", 1]],
    records: [
      ["/work/android-security", "Android 앱 분석", "정적·동적 분석에서 수행한 작업"],
      ["https://iljae627.github.io/posts/hextree-android-track/", "HexTree Android Track", "14개 실습 과정의 분석 기록"],
      ["https://iljae627.github.io/posts/allsafe-android-writeup/", "Allsafe Android 실습", "앱 구조와 실행 동작을 비교한 분석"],
    ],
  },
  {
    id: "reversing", title: "리버스 엔지니어링", Icon: Binary, Scene: CyberScene,
    description: "바이너리의 명령과 실행 흐름을 읽어 프로그램의 동작을 설명합니다.",
    phases: [["분석 화면 살펴보기", 0], ["코드 흐름 따라가기", .5], ["추적 끝까지 보기", 1]],
    records: [
      ["/work/defcon-bbbq", "DEF CON 34 · BBBQ VM", "커스텀 VM 분석과 바이트코드 최적화"],
      ["https://iljae627.github.io/posts/python-debugger/", "직접 만든 Python 디버거", "브레이크포인트와 함수 호출 추적"],
    ],
  },
];

const playbackDuration = 7000;

function ScenePreview({ scene }) {
  const stage = useRef(null);
  const slider = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [control] = useState(() => ({ progress: 0, visible: false, pointerX: 0, pointerY: 0, pointerActive: false }));
  const { Scene } = scene;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { control.visible = entry.isIntersecting; });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [control]);

  function seek(progress) {
    control.progress = progress;
    slider.current.value = String(Math.round(progress * 100));
    setFinished(progress === 1);
  }

  useEffect(() => {
    if (!playing) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    let frame = 0;
    let previous = null;
    function tick(now) {
      const delta = previous === null ? 0 : Math.min(now - previous, 50);
      previous = now;
      if (control.visible && document.visibilityState === "visible") {
        control.progress = Math.min(control.progress + delta / playbackDuration, 1);
        slider.current.value = String(Math.round(control.progress * 100));
        if (control.progress === 1) {
          setFinished(true);
          setPlaying(false);
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    }
    function respectMotion() {
      if (motion.matches) setPlaying(false);
    }
    motion.addEventListener("change", respectMotion);
    frame = requestAnimationFrame(tick);
    return () => {
      motion.removeEventListener("change", respectMotion);
      cancelAnimationFrame(frame);
    };
  }, [control, playing]);

  function togglePlayback() {
    if (playing) { setPlaying(false); return; }
    if (control.progress === 1) seek(0);
    setPlaying(true);
  }

  function jumpTo(progress) {
    setPlaying(false);
    seek(progress);
  }

  return (
    <div className={styles.sceneContent}>
      <div className="interest-summary">
        <div>
          <h2 id={"title-" + scene.id}>{scene.title}</h2>
          <p>{scene.description}</p>
        </div>
      </div>
      <section id={`records-${scene.id}`} className={styles.records} aria-labelledby={`record-title-${scene.id}`}>
        <h2 id={`record-title-${scene.id}`}>관련 분석 글</h2>
        <ul>
          {scene.records.map(([href, title, note]) => (
            <li key={href}>
              <Link href={href}>
                <strong>{title}</strong>
                <span>{note}</span>
                <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className={"interest-preview " + styles.preview} aria-label="분야 소개 애니메이션">
        <div className={styles.controls}>
          <div className={styles.transport} role="group" aria-label="장면 재생">
            <button type="button" onClick={togglePlayback} aria-label={playing ? "일시 정지" : finished ? "다시 재생" : "재생"}>
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              <span>{playing ? "일시 정지" : finished ? "다시 재생" : "재생"}</span>
            </button>
            <button type="button" onClick={() => jumpTo(0)} aria-label="처음으로">
              <RotateCcw size={17} aria-hidden="true" />
            </button>
          </div>
          <label className={styles.timeline}>
            <span className="sr-only">장면 진행 위치</span>
            <input ref={slider} type="range" min="0" max="100" defaultValue="0" onChange={event => jumpTo(event.currentTarget.valueAsNumber / 100)} />
          </label>
          <div className={styles.phases} role="group" aria-label="장면 단계">
            {scene.phases.map(([label, progress]) => (
              <button type="button" key={label} onClick={() => jumpTo(progress)}>{label}</button>
            ))}
          </div>
        </div>
        <div ref={stage} className="interest-preview-stage">
          <Scene kind={scene.id} control={control} />
        </div>
      </section>
    </div>
  );
}

export default function InterestScenes() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  function moveTab(event, from) {
    let next;
    switch (event.key) {
      case "ArrowRight": next = (from + 1) % scenes.length; break;
      case "ArrowLeft": next = (from + scenes.length - 1) % scenes.length; break;
      case "Home": next = 0; break;
      case "End": next = scenes.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next].focus();
  }

  return (
    <>
      <div className={`interest-picker ${styles.tabs}`} role="tablist" aria-label="살펴볼 관심 분야">
        {scenes.map(({ id, title, Icon }, index) => (
          <button
            key={id} id={`tab-${id}`} ref={element => { tabs.current[index] = element; }}
            type="button" role="tab" aria-controls={`panel-${id}`} aria-selected={active === index}
            tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => moveTab(event, index)}
          >
            <Icon size={16} strokeWidth={1.7} aria-hidden="true" /> <span>{title}</span>
          </button>
        ))}
      </div>
      {scenes.map((scene, index) => (
        <div key={scene.id} id={`panel-${scene.id}`} role="tabpanel" aria-labelledby={`tab-${scene.id}`} hidden={active !== index}>
          {active === index && <ScenePreview scene={scene} />}
        </div>
      ))}
    </>
  );
}
