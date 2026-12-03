// Doppler wavefronts: rings whose edges bunch up on one side, like the logo.
export default function Rings({ live = false, className = "" }: { live?: boolean; className?: string }) {
  const rings = Array.from({ length: 11 }, (_, i) => {
    const r = 34 + i * 46;
    return { r, cx: 620 - 0.6 * r, i };
  });
  return (
    <svg className={`rings${live ? " live" : ""} ${className}`} viewBox="-200 -170 1050 1050" aria-hidden="true" focusable="false">
      {rings.map(({ r, cx, i }) => (
        <circle key={i} cx={cx} cy={350} r={r} style={live ? { animationDelay: `${(i * 0.5 - 5.5).toFixed(1)}s` } : undefined} />
      ))}
    </svg>
  );
}
