import { Check, DotsThree, X } from "@phosphor-icons/react/dist/ssr";
import type { Status } from "@/lib/content";
import styles from "./StatusMark.module.css";

const LABEL: Record<Status, string> = { passed: "Passed", running: "In progress", failed: "Failed" };
const ICON = { passed: Check, running: DotsThree, failed: X };

/** Used only where the state varies: a mark on every row would say nothing. */
export default function StatusMark({
  status = "passed",
  size = "md",
  className = "",
}: {
  status?: Status;
  size?: "md" | "lg";
  className?: string;
}) {
  const Icon = ICON[status];
  return (
    <span
      className={`${styles.mark} ${styles[status]} ${styles[size]} ${className}`}
      role="img"
      aria-label={LABEL[status]}
    >
      <Icon weight="bold" aria-hidden="true" />
    </span>
  );
}
