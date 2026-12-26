import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import SuiteHeader from "./SuiteHeader";
import { LAB } from "@/lib/content";
import styles from "./LabSuite.module.css";

export default function LabSuite() {
  return (
    <section id="lab" className={styles.section} aria-labelledby="lab-title">
      <div className="container">
        <SuiteHeader id="lab" title="Lab" note="Smaller builds, side projects and open source" />

        <ul className={styles.rows}>
          {LAB.map((item) => (
            <li key={item.id} id={item.id}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.row}>
                {item.image ? (
                  <span className={styles.thumb}>
                    <Image src={item.image} alt="" fill sizes="160px" className={styles.thumbImage} />
                  </span>
                ) : (
                  <span className={`mono ${styles.thumb} ${styles.thumbText}`} aria-hidden="true">
                    {item.coverText}
                  </span>
                )}
                <span className={styles.text}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.description}>{item.description}</span>
                </span>
                <span className={styles.open}>
                  {item.linkLabel}
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
