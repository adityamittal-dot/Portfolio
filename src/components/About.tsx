import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <h2 id="about-title" className={styles.title}>
          About
        </h2>
        <div className={styles.body}>
          <p className={styles.lead}>
            I started in frontend work and drifted toward the parts that break under load.
          </p>
          <p className={styles.text}>
            In my own projects that means keeping AI on a short lead: MedVault holds Gemini to a strict
            JSON schema, and Canopy&apos;s chat can only talk about a repository&apos;s real call graph. At
            work it has meant chasing an OAuth race down to row-level locks, and making sure a customer
            never gets the same message twice. At college I ran coding contests and mentored juniors in
            the TMP club, and helped with Omega LEO Club&apos;s community work.
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Studying</dt>
              <dd>B.Tech CSE, Jaypee University</dd>
            </div>
            <div>
              <dt>Graduating</dt>
              <dd className="tabular">2027</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Noida, India</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
