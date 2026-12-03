/** SVG map of both jaws. position: 1 = central incisor ... 8 = wisdom tooth, counted from the midline. */
export type Tooth = { jaw: "upper" | "lower"; side: -1 | 1; position: number };

const widths = [24, 21, 22, 23, 23, 31, 29, 27];
const heights = [27, 25, 29, 29, 29, 32, 31, 29];
const angles = [7, 20, 32, 44, 55, 66, 77, 87]; // degrees away from the midline

export default function ToothArch({ fill, onSelect, upperLabel, lowerLabel, title }: {
  fill: (t: Tooth) => string; onSelect?: (t: Tooth) => void; upperLabel: string; lowerLabel: string; title: string;
}) {
  const teeth: Tooth[] = (["upper", "lower"] as const).flatMap((jaw) =>
    ([-1, 1] as const).flatMap((side) => angles.map((_, i) => ({ jaw, side, position: i + 1 }))),
  );
  return (
    <svg viewBox="0 0 400 480" className="mx-auto w-full max-w-sm" role="img" aria-label={title}>
      {teeth.map((t) => {
        const i = t.position - 1;
        const a = (angles[i] * Math.PI) / 180;
        const x = +(200 + t.side * 150 * Math.sin(a)).toFixed(2);
        const y = +(t.jaw === "upper" ? 225 - 190 * Math.cos(a) : 255 + 190 * Math.cos(a)).toFixed(2);
        const turn = (t.jaw === "upper" ? 1 : -1) * t.side * angles[i];
        return (
          <g key={`${t.jaw}${t.side}${t.position}`} transform={`translate(${x} ${y}) rotate(${turn})`}>
            <rect x={-widths[i] / 2} y={-heights[i] / 2} width={widths[i]} height={heights[i]} rx={t.position < 4 ? 8 : 10}
              fill={fill(t)} stroke="#9bb5b0" strokeWidth="1.5" onClick={onSelect ? () => onSelect(t) : undefined}
              className={`tooth ${onSelect ? "cursor-pointer hover:brightness-95" : ""}`} />
          </g>
        );
      })}
      <text x="200" y="130" textAnchor="middle" fill="#5d7378" fontSize="16">{upperLabel}</text>
      <text x="200" y="360" textAnchor="middle" fill="#5d7378" fontSize="16">{lowerLabel}</text>
    </svg>
  );
}
