"use client";

import { useEffect, useRef, useState } from "react";
import { DownloadSimple, GithubLogo, List, X } from "@phosphor-icons/react/dist/ssr";
import ThemeToggle from "./ThemeToggle";
import { GITHUB_URL } from "@/lib/profile";
import { OPEN_CONSOLE_EVENT } from "./CommandPalette";
import styles from "./Toolbar.module.css";

const TABS = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "failed", label: "Failed ideas" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Toolbar() {
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // The active tab is the last section whose top has passed a line 30%
    // down the window. At the very bottom, the last section wins even if
    // it's short.
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      if (atBottom && sections.length) current = sections[sections.length - 1].id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // One pressed-in marker slides between the tabs. It is measured again when
  // the row changes size, which covers late fonts and window resizes.
  useEffect(() => {
    const nav = tabsRef.current;
    if (!nav) return;
    const place = () => {
      const tab = active ? nav.querySelector<HTMLElement>(`[data-tab="${active}"]`) : null;
      nav.toggleAttribute("data-marked", tab !== null);
      if (!tab) return;
      nav.style.setProperty("--marker-x", `${tab.offsetLeft}px`);
      nav.style.setProperty("--marker-w", `${tab.offsetWidth}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(nav);
    return () => ro.disconnect();
  }, [active]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  return (
    <header className={styles.toolbar} ref={barRef}>
      <div className={styles.bar}>
        <a href="#top" className={styles.brand}>
          Aditya Mittal
        </a>

        <nav aria-label="Sections" className={styles.tabs} ref={tabsRef}>
          <span className={styles.marker} aria-hidden="true" />
          {TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              data-tab={tab.id}
              className={styles.tab}
              aria-current={active === tab.id ? "location" : undefined}
            >
              {tab.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.icon} ${styles.console}`}
            onClick={() => window.dispatchEvent(new Event(OPEN_CONSOLE_EVENT))}
            aria-label="Open command console"
            title="Command console"
          >
            <kbd className={styles.kbd}>/</kbd>
          </button>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.icon} ${styles.github}`}
            aria-label="GitHub profile"
          >
            <GithubLogo size={20} weight="fill" />
          </a>
          <ThemeToggle />
          <a
            href="/aditya-mittal-resume.pdf"
            download="Aditya Mittal - Resume.pdf"
            className={`button button-primary ${styles.resume}`}
            aria-label="Download resume (PDF)"
          >
            <DownloadSimple size={16} weight="bold" aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            ref={menuButtonRef}
            className={`${styles.icon} ${styles.menuButton}`}
            aria-expanded={menuOpen}
            aria-controls="section-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>

      <nav id="section-menu" aria-label="Sections" className={styles.menu} hidden={!menuOpen}>
        {TABS.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={styles.menuLink}
            aria-current={active === tab.id ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {tab.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
