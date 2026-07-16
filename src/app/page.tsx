import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <span className={styles.badge}>Welcome</span>
          <h1>Your app will appear here once you complete your first deployment.</h1>
          <p className={styles.description}>
            Deployment didn&apos;t work? Here are some options:
          </p>

          <ul className={styles.linkList}>
            <li>
              Check out{' '}
              <a
                href="https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                our docs
              </a>
            </li>
            <li>
              Click the <strong>Feedback</strong> button in the bottom-left
              corner of the service page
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
