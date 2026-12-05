"use client";

import { useRef } from "react";
import { Focus, Rotate3D } from "lucide-react";
import styles from "@/app/home.module.css";

const initialPose = { yaw: -9, pitch: 13 };

export default function BusinessCard() {
  const surface = useRef(null);
  const pose = useRef(initialPose);
  const gesture = useRef(null);
  const ignoreClick = useRef(false);

  function orient(yaw, pitch) {
    pose.current = { yaw, pitch };
    surface.current.style.setProperty("--yaw", `${yaw}deg`);
    surface.current.style.setProperty("--pitch", `${pitch}deg`);
  }

  function turn() {
    orient(Math.floor((pose.current.yaw + 90) / 180) * 180 + 180, 0);
  }

  function pointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    ignoreClick.current = false;
    gesture.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      ...pose.current,
    };
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event) {
    if (event.pointerType === "mouse" && !gesture.current) {
      const bounds = event.currentTarget.getBoundingClientRect();
      surface.current.style.setProperty("--shine-x", (((event.clientX - bounds.left) / bounds.width) * 100) + "%");
      surface.current.style.setProperty("--shine-y", (((event.clientY - bounds.top) / bounds.height) * 100) + "%");
    }
    const drag = gesture.current;
    if (drag?.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!ignoreClick.current && Math.hypot(dx, dy) < 5) return;
    ignoreClick.current = true;
    surface.current.dataset.dragging = "true";
    orient(drag.yaw + dx * 1.5, drag.pitch - dy * 1.15);
  }

  function pointerEnd(event) {
    if (gesture.current?.pointerId !== event.pointerId) return;
    gesture.current = null;
    delete surface.current.dataset.dragging;
  }

  function keyDown(event) {
    const steps = { ArrowLeft: [-45, 0], ArrowRight: [45, 0], ArrowUp: [0, 45], ArrowDown: [0, -45] };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    orient(pose.current.yaw + step[0], pose.current.pitch + step[1]);
  }

  return (
    <figure className={styles.viewer}>
      <button
        type="button"
        className={styles.cardControl}
        ref={surface}
        aria-label="정일재 명함 뒤집기"
        aria-describedby="card-help card-info"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerEnd}
        onPointerLeave={() => {
          surface.current.style.removeProperty("--shine-x");
          surface.current.style.removeProperty("--shine-y");
        }}
        onPointerCancel={pointerEnd}
        onLostPointerCapture={pointerEnd}
        onKeyDown={keyDown}
        onClick={event => {
          if (!ignoreClick.current || event.detail === 0) turn();
          ignoreClick.current = false;
        }}
      >
        <span className={styles.card} aria-hidden="true">
          <span className={`${styles.face} ${styles.front}`}>
            <span className={styles.cardTop}>
              <span>JUNG ILJAE</span>
              <Focus size={22} strokeWidth={1.3} />
            </span>
            <span className={styles.cardName}>정일재</span>
            <span className={styles.cardBottom}>중부대학교 정보보호학과</span>
          </span>
          <span className={`${styles.face} ${styles.back}`}>
            <span className={styles.cardTop}>
              <span>JUNG ILJAE</span>
              <Focus size={22} strokeWidth={1.3} />
            </span>
            <span className={styles.cardName}>Contact</span>
            <span className={styles.cardBottom}>
              <span>iljae627@gmail.com</span>
              <span>github.com/iljae627</span>
            </span>
          </span>
          <span className={styles.cardStock} />
        </span>
      </button>
      <span id="card-info" className="sr-only">
        중부대학교 정보보호학과 정일재. 이메일 iljae627@gmail.com, GitHub iljae627.
      </span>
      <figcaption id="card-help" className={styles.hint}>
        <Rotate3D size={17} strokeWidth={1.5} aria-hidden="true" />
        <span>끌어서 회전 · 눌러서 뒤집기</span>
        <span className="sr-only">방향키로도 명함을 회전할 수 있습니다.</span>
      </figcaption>
    </figure>
  );
}
