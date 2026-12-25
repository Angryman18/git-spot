"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable (e.g. plain http); the text is still selectable
    }
  }

  return (
    <div className={styles.codeBlock}>
      <pre>
        <code>{code}</code>
      </pre>
      <button type='button' onClick={copy} className={copied ? styles.copied : styles.copy}>
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
