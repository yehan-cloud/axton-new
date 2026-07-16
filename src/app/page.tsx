import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <span className={styles.badge}>Development</span>
          <h1>Development deployment test is live.</h1>
          <p className={styles.description}>
            This visible change confirms that commits to the development branch deploy the web app.
          </p>

          <ul className={styles.linkList}>
            <li>
              Web deployment target: <strong>development</strong>
            </li>
            <li>
              Next deployment: push this commit to GitHub
            </li>
          </ul>
        </section>

        <section className={styles.tipGrid} aria-label="Quick tips">
          <article className={styles.tipCard}>
            <h2>Quick tips</h2>
            <ul>
              <li>
                Have you checked your build settings? The <strong>baseDirectory</strong>{' '}
                parameter in the <strong>artifacts</strong> step of your YAML file should match your build output directory.
              </li>
              <li>
                Building your app should produce an <strong>index.html</strong> file.
                Try building your app locally and check a file with that name exists in the artifacts base directory.
              </li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
}
