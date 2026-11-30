/** A small daily trend: bars, so a zero day reads as a gap rather than a dip in a line. No interaction; pure SVG. */
export function Spark({ values, label, tone = "accent" }: { values: number[]; label: string; tone?: "accent" | "forest" | "down" }) {
  const max = Math.max(1, ...values);
  const w = 100;
  const h = 28;
  const step = w / Math.max(1, values.length);
  const fill = tone === "down" ? "var(--down)" : tone === "forest" ? "var(--forest)" : "var(--brand-accent)";
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label={label} className="h-7 w-full">
      {values.map((v, i) => {
        const bh = v > 0 ? Math.max(1.5, (v / max) * h) : 0.75;
        return <rect key={i} x={i * step + step * 0.12} y={h - bh} width={step * 0.76} height={bh} rx={0.6} fill={v > 0 ? fill : "var(--rule)"} />;
      })}
    </svg>
  );
}
