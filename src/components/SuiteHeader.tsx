import styles from "./SuiteHeader.module.css";

/** Section heading, with a short plain-language count on the right. */
export default function SuiteHeader({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <header className={styles.header}>
      <h2 id={`${id}-title`} className={styles.title}>
        {title}
      </h2>
      {note && <p className={styles.note}>{note}</p>}
    </header>
  );
}
