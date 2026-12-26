import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import SuiteHeader from "./SuiteHeader";
import BreakerFigure from "./BreakerFigure";
import { PROJECTS } from "@/lib/content";
import styles from "./WorkSuite.module.css";

export default function WorkSuite() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className="container">
        <SuiteHeader
          id="work"
          title="Work"
          note={`${PROJECTS.length} projects, ${PROJECTS.filter((p) => p.live).length} live`}
        />

        <ol className={styles.cases}>
          {PROJECTS.map((project) => (
            <li key={project.id} id={project.id} className={styles.case}>
              <div className={styles.body}>
                <h3 className={styles.title}>
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                <p className={styles.meta}>
                  <span>{project.area}</span>
                  <span className="tabular">{project.dates}</span>
                </p>
                <p className={styles.summary}>{project.summary}</p>

                <ul className={styles.steps} aria-label={`What ${project.title} does`}>
                  {project.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>

                <div className={styles.footer}>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {project.live ? "Open live site" : "View source"}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {project.image ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.shot} ${project.imageFit === "contain" ? styles.shotContain : ""}`}
                  tabIndex={-1}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? ""}
                    fill
                    sizes="(max-width: 860px) 100vw, 520px"
                    className={styles.image}
                  />
                </a>
              ) : (
                <BreakerFigure />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
