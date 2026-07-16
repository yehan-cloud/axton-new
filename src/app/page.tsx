"use client";

import { FormEvent, useState } from "react";
import styles from "./page.module.css";

const featureCards = [
  {
    title: "Amplify-ready shell",
    description:
      "A compact landing page for testing deploys, routing, and basic UI changes before wiring in AWS services.",
  },
  {
    title: "Text workflow focus",
    description:
      "A small editor panel makes it easy to verify form behavior and user-entered text without extra setup.",
  },
  {
    title: "Responsive by default",
    description:
      "The layout reshapes cleanly across desktop and mobile so you can check previews on both form factors.",
  },
];

const starterSignals = [
  "Hosting preview connected",
  "Smoke test input ready",
  "Deploy target: Amplify",
];

export default function Home() {
  const [note, setNote] = useState("Type a short test message here.");
  const [mode, setMode] = useState("Preview deploy");
  const [lastRun, setLastRun] = useState("Waiting for the first test run.");
  const [signals, setSignals] = useState(starterSignals);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedNote = note.trim();
    const message = `${mode} saved: ${trimmedNote || "No note entered."}`;

    setLastRun(message);
    setSignals((currentSignals) => [message, ...currentSignals].slice(0, 4));
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <span className={styles.badge}>AWS Amplify test bench</span>
          <h1>Next.js starter with a focused UI for quick smoke tests.</h1>
          <p>
            Use this page to validate hosting previews, text entry, and simple
            UI changes before wiring in backend services.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="#tester">
              Open tester
            </a>
            <button
              className={styles.secondaryButton}
              type="button"
              onClick={() => setNote("Amplify preview checked and ready.")}
            >
              Load sample note
            </button>
          </div>
        </section>

        <section className={styles.featureGrid} aria-label="Project highlights">
          {featureCards.map((card) => (
            <article key={card.title} className={styles.featureCard}>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
            </article>
          ))}
        </section>

        <section className={styles.workspace}>
          <form id="tester" className={styles.testerCard} onSubmit={handleSubmit}>
            <div className={styles.cardHeader}>
              <div>
                <p className={styles.cardLabel}>Text workflow</p>
                <h2>Enter a note and run a local test.</h2>
              </div>
              <span className={styles.statusPill}>{mode}</span>
            </div>

            <label className={styles.field}>
              <span>Mode</span>
              <select
                value={mode}
                onChange={(event) => setMode(event.target.value)}
              >
                <option>Preview deploy</option>
                <option>Content check</option>
                <option>Amplify smoke test</option>
              </select>
            </label>

            <label className={styles.field}>
              <span>Test note</span>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                rows={5}
                placeholder="Type a short message to verify the text flow."
              />
            </label>

            <div className={styles.formActions}>
              <button className={styles.primaryButton} type="submit">
                Run check
              </button>
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => setNote("")}
              >
                Clear note
              </button>
            </div>

            <p className={styles.runState}>{lastRun}</p>
          </form>

          <aside className={styles.signalCard}>
            <div className={styles.cardHeader}>
              <div>
                <p className={styles.cardLabel}>Recent signals</p>
                <h2>Useful checks for quick validation.</h2>
              </div>
            </div>

            <ul className={styles.signalList}>
              {signals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </aside>
        </section>
      </main>
    </div>
  );
}
