"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import SequenceScene from "./SequenceScene";
import CyberScene from "./CyberScene";

const scenes = [
  { id: "forensics", title: "디지털 포렌식", description: "파일·디스크·로그에 남은 단서를 연결해 사건의 흐름을 재구성합니다.", href: "/work/digital-forensics", Scene: SequenceScene },
  { id: "android", title: "Android 앱 분석", description: "앱의 코드와 실행 중 동작을 비교하며 저장소와 컴포넌트의 신뢰 경계를 살펴봅니다.", href: "/work/android-security", Scene: SequenceScene },
  { id: "reversing", title: "리버스 엔지니어링", description: "바이너리의 명령과 실행 흐름을 읽어 프로그램이 어떻게 동작하는지 분석합니다.", href: "/work/defcon-bbbq", Scene: CyberScene },
  { id: "web", title: "웹 보안", description: "브라우저와 서버 사이의 요청·응답을 따라가며 입력 검증과 권한 확인을 공부합니다.", href: "/archive", Scene: CyberScene },
  { id: "fuzzing", title: "퍼징", description: "입력을 바꿔가며 프로그램의 동작 차이와 오류를 관찰합니다.", href: "https://iljae627.github.io/posts/fuzzing101-three-exercises/", Scene: CyberScene },
];

function ScenePreview({ scene }) {
  const stage = useRef(null);
  const [control] = useState(() => ({ progress: 0, visible: false, pointerX: 0, pointerY: 0, pointerActive: false }));
  const { Scene } = scene;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      control.visible = entry.isIntersecting;
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [control]);

  return (
    <section className="interest-preview" aria-labelledby="scene-title">
      <div className="interest-summary">
        <div>
          <h2 id="scene-title">{scene.title}</h2>
          <p>{scene.description}</p>
        </div>
        <Link className="portfolio-link" href={scene.href}>관련 기록 <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <label className="interest-scrubber">
        <span>장면 진행</span>
        <input type="range" min="0" max="100" defaultValue="0" onChange={event => {
          control.progress = event.currentTarget.valueAsNumber / 100;
        }} />
      </label>
      <div ref={stage} className="interest-preview-stage">
        <Scene kind={scene.id} control={control} />
      </div>
    </section>
  );
}

export default function InterestScenes() {
  const [active, setActive] = useState(scenes[0]);

  return (
    <>
      <div className="interest-picker" role="group" aria-label="살펴볼 관심 분야">
        {scenes.map(scene => (
          <button key={scene.id} type="button" aria-pressed={active === scene} onClick={() => setActive(scene)}>
            {scene.title}
          </button>
        ))}
      </div>
      <ScenePreview key={active.id} scene={active} />
    </>
  );
}
