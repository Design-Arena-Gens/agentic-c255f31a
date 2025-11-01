export function Spinner({ size = 24 }: { size?: number }) {
  return (
    <span
      className="inline-block animate-spin rounded-full border-2 border-slate-400/40 border-t-cyan-400"
      style={{ width: size, height: size }}
    />
  );
}
