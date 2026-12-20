export function Pending({ children = "Por confirmar" }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/60 bg-butter/60 px-2.5 py-0.5 font-mono text-xs text-ink">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
      {children}
    </span>
  );
}
