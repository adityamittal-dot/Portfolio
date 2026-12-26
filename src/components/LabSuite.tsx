import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import SuiteHeader from "./SuiteHeader";
import { LAB } from "@/lib/content";
import styles from "./LabSuite.module.css";

export default function LabSuite() {
  return (
    <section id="lab" className={styles.section} aria-labelledby="lab-title">
      <div className="container">
        <SuiteHeader id="lab" title="Lab" note="Smaller builds and side projects" />

        <ul className={styles.rows}>
          {LAB.map((item) => {
            const content = (
              <>
                <span className={styles.thumb}>
                  <Image src={item.image} alt="" fill sizes="160px" className={styles.thumbImage} />
                </span>
                <span className={styles.text}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.description}>{item.description}</span>
                </span>
                {item.href && (
                  <span className={styles.open}>
                    Source
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </span>
                )}
              </>
            );
            return (
              <li key={item.id} id={item.id}>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.row}>
                    {content}
                  </a>
                ) : (
                  <div className={styles.row}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
