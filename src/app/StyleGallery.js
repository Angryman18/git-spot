import { SAMPLE_STYLES } from "./badgeStyles";
import styles from "./page.module.css";

// examples only: the style is picked in the result card after generating
export default function StyleGallery() {
  return (
    <ul className={styles.gallery}>
      {SAMPLE_STYLES.map((s) => (
        <li key={s.id} className={`${styles.styleCard} ${s.id === "banner" ? styles.wide : ""}`}>
          <div className={styles.styleStage}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={`${s.name} badge example`} />
          </div>
          <div className={styles.styleMeta}>
            <span className={styles.styleName}>{s.name}</span>
            <span className={styles.styleSpec}>
              {s.size} · {s.font}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
