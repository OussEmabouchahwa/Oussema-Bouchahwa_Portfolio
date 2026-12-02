"use client";

import { useState } from "react";
import styles from "./CopyEmail.module.css";

type CopyEmailProps = {
  email: string;
  labels: { copy: string; copied: string; failed: string };
};

export function CopyEmail({ email, labels }: CopyEmailProps) {
  const [feedback, setFeedback] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback(labels.copied);
      setTimeout(() => setFeedback(""), 2500);
    } catch {
      setFeedback(labels.failed);
    }
  };

  return (
    <div className={styles.box}>
      <p id="addr" className={styles.email}>
        {email}
      </p>
      <div className={styles.row}>
        <button id="copy" type="button" onClick={handleCopy} className="btn btn-primary">
          {labels.copy}
        </button>
        <span id="copied" className={styles.feedback} aria-live="polite">
          {feedback}
        </span>
      </div>
    </div>
  );
}
