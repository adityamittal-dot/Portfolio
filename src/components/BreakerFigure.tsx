import styles from "./BreakerFigure.module.css";

// Requests served by each provider, from the gateway's own demo run:
// github.com/adityamittal-dot/llm-gateway, results/quality_breaker_demo.txt
const PHASES = [
  { label: "Healthy", primary: 40, backup: 0 },
  { label: "Answers get worse", primary: 18, backup: 22 },
  { label: "Still worse", primary: 7, backup: 33 },
  { label: "Provider fixed", primary: 119, backup: 81 },
  { label: "Recovered", primary: 40, backup: 0 },
];

/** Who answered in each phase of a silent fault. A table, so the numbers are
    readable without the bars. */
export default function BreakerFigure() {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        Requests answered by each provider during a silent fault
      </figcaption>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Phase</th>
            <th scope="col" className={styles.num}>
              <span className={styles.keyPrimary} aria-hidden="true" />
              Primary
            </th>
            <td className={styles.barCell} aria-hidden="true" />
            <th scope="col" className={styles.num}>
              <span className={styles.keyBackup} aria-hidden="true" />
              Backup
            </th>
          </tr>
        </thead>
        <tbody>
          {PHASES.map((p) => (
            <tr key={p.label} title={`${p.label}: ${p.primary} primary, ${p.backup} backup`}>
              <th scope="row">{p.label}</th>
              <td className={styles.num}>{p.primary}</td>
              <td className={styles.barCell} aria-hidden="true">
                <span className={styles.bar}>
                  <span className={styles.primary} style={{ flexGrow: p.primary }} />
                  {p.backup > 0 && <span className={styles.backup} style={{ flexGrow: p.backup }} />}
                </span>
              </td>
              <td className={styles.num}>{p.backup}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>
        Every response was a 200, so the HTTP circuit breaker stayed closed the whole time. Bars show each
        phase&apos;s share. Demo run with a mock provider.
      </p>
    </figure>
  );
}
