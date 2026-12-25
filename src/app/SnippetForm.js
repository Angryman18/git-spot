"use client";

import { useRef, useState } from "react";
import CodeBlock from "./CodeBlock";
import { DEFAULT_STYLE, SAMPLE_STYLES, badgeUrl } from "./badgeStyles";
import styles from "./page.module.css";

const FORMATS = {
  Markdown: (url) => `![Profile Views](${url})`,
  HTML: (url) => `<img src="${url}" alt="Profile Views" />`,
  Centered: (url) => `<p align="center">\n  <img src="${url}" alt="Profile Views" />\n</p>`,
};

export default function SnippetForm({ siteUrl }) {
  const [input, setInput] = useState("");
  const [user, setUser] = useState(null); // { name, base } once verified
  const [style, setStyle] = useState(DEFAULT_STYLE);
  const [format, setFormat] = useState("Markdown");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const current = SAMPLE_STYLES.find((s) => s.id === style) ?? SAMPLE_STYLES[0];
  const url = user ? badgeUrl(user.base, user.name, style) : "";

  async function submit(event) {
    event.preventDefault();
    const username = input.trim().replace(/^@/, "").replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "").replace(/\/+$/, "");
    if (!username) return;

    setBusy(true);
    setError("");
    setUser(null);
    try {
      // a browser request verifies the name without adding a view
      const res = await fetch(`/api/${encodeURIComponent(username)}`);
      if (res.ok) {
        const base = siteUrl || window.location.origin;
        setUser({ name: username, base });
      } else if (res.status === 400 || res.status === 404) {
        setError(`We couldn't find "${username}" on GitHub.`);
      } else {
        setError("Could not check that username. Please try again later.");
      }
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setUser(null);
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  return (
    <div id='claim' className={styles.claim}>
      <div className={styles.claimGlow} aria-hidden='true' />
      <div className={styles.claimCard}>
        {!user ? (
          <form onSubmit={submit} className={styles.form}>
            <label htmlFor='username' className={styles.srOnly}>
              Your GitHub username
            </label>
            <div className={styles.field}>
              <span className={styles.prefix}>github.com/</span>
              <input
                id='username'
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError("");
                }}
                placeholder='your-username'
                autoComplete='off'
                autoCapitalize='none'
                spellCheck={false}
                required
                disabled={busy}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "username-error" : undefined}
              />
            </div>
            <button type='submit' disabled={busy} className={styles.go}>
              {busy ? (
                <>
                  <span className={styles.spinner} aria-hidden='true' />
                  Checking
                </>
              ) : (
                <>
                  Generate
                  <span aria-hidden='true'>→</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className={styles.result}>
            <div className={styles.who}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://github.com/${user.name}.png?size=96`} alt='' width={48} height={48} className={styles.avatar} />
              <div>
                <p className={styles.whoName}>@{user.name}</p>
                <p className={styles.whoNote}>Your badge is ready</p>
              </div>
              <button type='button' onClick={reset} className={styles.change}>
                Change
              </button>
            </div>

            <div className={styles.preview}>
              {/* a browser load shows the current count without adding a view */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={style} src={badgeUrl("", user.name, style)} alt={`${current.name} profile views badge for ${user.name}`} />
            </div>

            <div className={styles.picker} role='radiogroup' aria-label='Badge style'>
              {SAMPLE_STYLES.map((s) => (
                <button
                  key={s.id}
                  type='button'
                  role='radio'
                  aria-checked={style === s.id}
                  title={`${s.name} · ${s.size}`}
                  className={style === s.id ? styles.chipOn : styles.chip}
                  onClick={() => setStyle(s.id)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt='' />
                  <span>{s.name}</span>
                </button>
              ))}
            </div>

            <div className={styles.tabs} role='tablist' aria-label='Snippet format'>
              {Object.keys(FORMATS).map((name) => (
                <button
                  key={name}
                  type='button'
                  role='tab'
                  aria-selected={format === name}
                  className={format === name ? styles.tabOn : styles.tab}
                  onClick={() => setFormat(name)}
                >
                  {name}
                </button>
              ))}
            </div>

            <CodeBlock key={format + style} code={FORMATS[format](url)} />

            <a
              className={styles.next}
              href={`https://github.com/${user.name}/${user.name}`}
              target='_blank'
              rel='noreferrer'
            >
              Paste it into the README of <strong>{user.name}/{user.name}</strong> ↗
            </a>
          </div>
        )}
      </div>

      {!user && (
        <p className={styles.chosen}>
          Pick from {SAMPLE_STYLES.length} badge styles after generating. <a href='#styles'>See examples</a>
        </p>
      )}

      {error && (
        <p id='username-error' role='alert' className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
