import SuiteHeader from "./SuiteHeader";
import { ALSO_USED, PROOF_LABELS, STACK } from "@/lib/content";
import styles from "./Stack.module.css";

/** Each skill links to the work on this page that uses it. */
export default function Stack() {
  return (
    <section id="stack" className={styles.section} aria-labelledby="stack-title">
      <div className="container">
        <SuiteHeader id="stack" title="Stack" note="Each skill, and where I used it" />

        <div className={styles.layers}>
          {STACK.map((group) => (
            <div key={group.layer} className={styles.layer}>
              <h3 className={styles.layerName}>{group.layer}</h3>
              <dl className={styles.rows}>
                {group.rows.map((row) => (
                  <div key={row.skill} className={styles.row}>
                    <dt>{row.skill}</dt>
                    <dd>
                      {row.in.map((id, i) => (
                        <span key={id}>
                          {i > 0 && ", "}
                          <a href={`#${id}`}>{PROOF_LABELS[id]}</a>
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <div className={styles.layer}>
            <h3 className={styles.layerName}>Also used</h3>
            <p className={styles.also}>
              {ALSO_USED.join(", ")}. From coursework, past jobs and this site, with less to show here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
