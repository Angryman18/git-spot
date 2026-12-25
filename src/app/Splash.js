"use client";

import { useEffect, useState } from "react";
import styles from "./Splash.module.css";

// Intro shown on every full page load. It is server-rendered so it covers the
// page before hydration, then unmounts once its exit animation finishes.
export default function Splash() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    root.classList.add("gs-splashing");
    // fallback in case animationend never fires (background tab, etc.)
    const t = setTimeout(() => setDone(true), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (done) document.documentElement.classList.remove("gs-splashing");
  }, [done]);

  if (done) return null;

  return (
    <div
      className={styles.splash}
      aria-hidden='true'
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setDone(true);
      }}
    >
      <div className={styles.stage}>
        <div className={styles.glow} />
        <svg className={styles.logo} viewBox='0 0 64 64' width='112' height='112'>
          <defs>
            <linearGradient id='spl-bg' x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stopColor='#38bdf8' />
              <stop offset='0.5' stopColor='#818cf8' />
              <stop offset='1' stopColor='#e879f9' />
            </linearGradient>
            <linearGradient id='spl-shine' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0' stopColor='#fff' stopOpacity='0.28' />
              <stop offset='0.5' stopColor='#fff' stopOpacity='0' />
            </linearGradient>
          </defs>
          <g className={styles.tile}>
            <rect width='64' height='64' rx='16' fill='url(#spl-bg)' />
            <rect width='64' height='64' rx='16' fill='url(#spl-shine)' />
          </g>
          <g
            className={styles.art}
            fill='none'
            stroke='#fff'
            strokeWidth='4'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M3 32h8M53 32h8' />
            <g className={styles.eye}>
              <path
                vectorEffect='non-scaling-stroke'
                d='M11 32C17 21.5 24 16 32 16s15 5.5 21 16c-6 10.5-13 16-21 16s-15-5.5-21-16Z'
              />
              <g className={styles.iris}>
                <circle vectorEffect='non-scaling-stroke' cx='32' cy='32' r='7.5' />
                <circle className={styles.glint} cx='33.9' cy='30.1' r='1.9' fill='#fff' stroke='none' />
              </g>
            </g>
          </g>
        </svg>
        <div className={styles.word}>
          Git<span className={styles.accent}>Spot</span>
        </div>
      </div>
    </div>
  );
}
