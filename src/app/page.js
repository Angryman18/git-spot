import { generateSVG } from "@/lib/badge";
import SnippetForm from "./SnippetForm";
import StyleGallery from "./StyleGallery";
import styles from "./page.module.css";

const REPO = "https://github.com/Angryman18/github-profile-views";

// rendered from the real generator, so the preview never drifts or counts a view
const preview = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(generateSVG(12847))}`;

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = host ? `https://${host}` : "";

const STEPS = [
  ["Enter your username", "We check that the account exists on GitHub. Nothing to sign up for."],
  ["Copy one line", "Pick Markdown or HTML. The snippet points at your own personal counter."],
  ["Paste in your README", "Add it to your profile repository and every visit starts counting."],
];

const FAQ = [
  [
    "The badge is not showing",
    [
      "Check that the username in the URL is spelled as on GitHub.",
      "A newly created account can take up to a day to be recognized.",
    ],
  ],
  [
    "The counter is not increasing",
    [
      "Only views loaded through GitHub count, so opening the badge URL directly will not change it.",
      "View your GitHub profile, then reload it.",
    ],
  ],
  [
    "Which README do I put it in?",
    [
      "Your profile README lives in a public repository named exactly like your username.",
      "Its README.md is shown at the top of your GitHub profile page.",
    ],
  ],
];

export default function GitHubProfileViewsLanding() {
  return (
    <div className={styles.shell}>
      <div className={styles.sky} aria-hidden='true'>
        <div className={styles.stars} />
        <div className={`${styles.aurora} ${styles.a1}`} />
        <div className={`${styles.aurora} ${styles.a2}`} />
        <div className={`${styles.aurora} ${styles.a3}`} />
        <div className={styles.floor} />
      </div>

      <nav className={styles.nav}>
        <a href='#' className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/gitspot-logo.svg' alt='' width={34} height={34} className={styles.brandMark} />
          <span>
            Git<span className={styles.brandAccent}>Spot</span>
          </span>
        </a>
        <a href={REPO} target='_blank' rel='noreferrer' className={styles.navLink}>
          <svg viewBox='0 0 16 16' width='16' height='16' fill='currentColor' aria-hidden='true'>
            <path d='M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z' />
          </svg>
          Source
        </a>
      </nav>

      <main className={styles.main}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} />A live counter for your GitHub profile
          </p>

          <h1 className={styles.title}>
            See who is
            <br />
            <em>watching.</em>
          </h1>

          <p className={styles.lede}>
            One line in your profile README shows how many people visited it, updated with every view.
          </p>

          <SnippetForm siteUrl={SITE} />

          <ul className={styles.perks}>
            <li>Free</li>
            <li>No sign-up</li>
            <li>One line of Markdown</li>
          </ul>
        </header>

        <section id='styles' className={styles.styles} aria-labelledby='styles-title'>
          <p className={styles.kicker}>Twenty styles</p>
          <h2 id='styles-title' className={styles.h2}>
            Pick a card that <em>fits your profile.</em>
          </h2>
          <p className={styles.stylesLede}>
            Each style has its own size, typeface and link. Generate your code above, then pick the one you like.
          </p>
          <StyleGallery />
        </section>

        <section className={styles.showcase} aria-labelledby='showcase-title'>
          <div className={styles.stage}>
            <div className={styles.orbit} />
            <div className={`${styles.orbit} ${styles.orbit2}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.showBadge} src={preview} width={480} height={220} alt='Example profile views badge' />
          </div>
          <div className={styles.showCopy}>
            <p className={styles.kicker}>The badge</p>
            <h2 id='showcase-title' className={styles.h2}>
              Small on the page,
              <br />
              <em>hard to miss.</em>
            </h2>
            <p>
              A self-contained SVG card with a live pulse. It matches GitHub&apos;s dark theme and loads with your
              profile, with no scripts and no tracking.
            </p>
          </div>
        </section>

        <section className={styles.steps} aria-labelledby='steps-title'>
          <p className={styles.kicker}>How it works</p>
          <h2 id='steps-title' className={styles.h2}>
            Three steps, <em>under a minute.</em>
          </h2>
          <ol>
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className={styles.num}>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.faq} aria-labelledby='faq-title'>
          <div>
            <p className={styles.kicker}>Troubleshooting</p>
            <h2 id='faq-title' className={styles.h2}>
              Something <br />
              <em>not right?</em>
            </h2>
          </div>
          <div>
            {FAQ.map(([q, answers]) => (
              <details key={q}>
                <summary>{q}</summary>
                <ul>
                  {answers.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <h2 className={styles.h2}>
            Your profile is <em>already being seen.</em>
          </h2>
          <a href='#claim' className={styles.ctaButton}>
            Get your badge
          </a>
        </section>
      </main>

      <footer className={styles.footer}>
        <p className={styles.wordmark} aria-hidden='true'>
          GitSpot
        </p>
        <p>
          Crafted by{" "}
          <a href='https://github.com/Angryman18' target='_blank' rel='noreferrer'>
            Shyam Mahanta
          </a>
          {" · "}
          <a href={REPO} target='_blank' rel='noreferrer'>
            Open source
          </a>
        </p>
      </footer>
    </div>
  );
}
