import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/** Headline figure. An arrow in the figure ("96→2") is drawn, not typed,
    and both figures stay on one baseline. */
export default function Numeral({ value, label, className }: { value: string; label: string; className?: string }) {
  const parts = value.split("→");
  return (
    <span className={className} role="img" aria-label={label}>
      {parts.map((part, i) => (
        <span key={i} aria-hidden="true">
          {i > 0 && <ArrowRight weight="regular" style={{ display: "inline", width: "0.5em", height: "0.5em", margin: "0 0.12em", opacity: 0.55 }} />}
          {part}
        </span>
      ))}
    </span>
  );
}
