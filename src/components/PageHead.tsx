import { Brace } from "./Brace";

export function PageHead({ title, lead, titleClassName }: { title: string; lead?: string; titleClassName?: string }) {
  return (
    <div className="container-x flex items-start gap-3 pb-10 pt-14 sm:gap-4 sm:pt-20">
      <Brace side="left" fill="#cfe7cb" className="mt-1 h-14 w-auto shrink-0 sm:h-[4.75rem]" />
      <div className="rise">
        <h1 className={`font-bold tracking-[-0.03em] ${titleClassName ?? "text-5xl sm:text-7xl"}`}>{title}</h1>
        {lead ? <p className="mt-3 max-w-2xl text-lg text-muted">{lead}</p> : null}
      </div>
    </div>
  );
}
