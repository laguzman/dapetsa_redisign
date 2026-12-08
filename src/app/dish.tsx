// A petri dish whose colony grows from the centre outwards (golden-angle spiral).
// `count` is a real number on Home and Cultivos; on the timelines it only shows progress.
// Colonies stay inside the plate while spread * sqrt(count) is under 45.
export function Dish({
  count,
  planned = false,
  spread = 5,
  dot = 2,
}: {
  count: number;
  planned?: boolean;
  spread?: number;
  dot?: number;
}) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className="size-full">
      <circle cx="50" cy="50" r="49" className="fill-bg stroke-ink/30" />
      <circle cx="50" cy="50" r="45" className="fill-none stroke-line" />
      {Array.from({ length: count }, (_, i) => {
        const radius = spread * Math.sqrt(i);
        const angle = i * 2.39996;
        return (
          <circle
            key={i}
            // Rounded so server and browser print the same markup.
            cx={(50 + radius * Math.cos(angle)).toFixed(2)}
            cy={(50 + radius * Math.sin(angle)).toFixed(2)}
            r={(dot * (1 + (i % 3) * 0.35)).toFixed(2)}
            className={planned ? "fill-none stroke-accent" : i % 7 === 3 ? "fill-ink" : "fill-accent"}
          />
        );
      })}
    </svg>
  );
}
