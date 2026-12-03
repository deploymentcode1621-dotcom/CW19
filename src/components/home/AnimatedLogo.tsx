/* The original logo, split into colour layers so each part can animate in. */
const layers = [
  ["frame", "logo-frame"],
  ["gold", "logo-gold"],
  ["navy", "logo-navy"],
  ["sky", "logo-sky"],
  ["text", "logo-text"],
] as const;

export default function AnimatedLogo({ alt }: { alt: string }) {
  return (
    <div className="logo-stage relative w-full" style={{ aspectRatio: "1442 / 652" }} role="img" aria-label={alt}>
      <div className="logo-halo" aria-hidden="true" />
      {layers.map(([file, cls]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={file} src={`/logo/${file}.png`} alt="" width={1442} height={652} className={`absolute inset-0 h-full w-full ${cls}`} />
      ))}
      <div className="logo-shine" aria-hidden="true" />
    </div>
  );
}
