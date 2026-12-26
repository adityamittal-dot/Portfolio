import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import SuiteHeader from "./SuiteHeader";
import StatusMark from "./StatusMark";
import { FAILED_IDEAS } from "@/lib/content";
import styles from "./FailedIdeas.module.css";

export default function FailedIdeas() {
  return (
    <section id="failed" className={styles.section} aria-labelledby="failed-title">
      <div className="container">
        <SuiteHeader id="failed" title="Failed ideas" note={`${FAILED_IDEAS.length} ideas, built and shelved`} />
        <p className={styles.intro}>
          I thought each of these could work in the real world. None of them did, and each one changed how I
          pick the next.
        </p>

        <ol className={styles.ideas}>
          {FAILED_IDEAS.map((idea) => (
            <li key={idea.id} id={idea.id} className={styles.idea}>
              <div className={styles.head}>
                <h3 className={styles.name}>
                  <StatusMark status="failed" />
                  {idea.name}
                </h3>
                <p className={styles.meta}>
                  <span className="tabular">{idea.dates}</span>
                  {idea.href && (
                    <a href={idea.href} target="_blank" rel="noopener noreferrer" aria-label={`${idea.name} source`}>
                      Source
                      <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                    </a>
                  )}
                </p>
              </div>
              <p className={styles.bet}>{idea.bet}</p>
              <dl className={styles.result}>
                <div>
                  <dt>What happened</dt>
                  <dd>{idea.outcome}</dd>
                </div>
                <div>
                  <dt>What I learned</dt>
                  <dd className={styles.lesson}>{idea.lesson}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
