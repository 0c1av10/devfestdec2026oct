import { brief } from "@/lib/text";

export function Bio({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const short = brief(text, 160);
  if (short === text.replace(/\s+/g, " ").trim())
    return <p className={className}>{short}</p>;
  return (
    <details className={`group/bio ${className}`}>
      <summary className="cursor-pointer list-none">
        <span className="group-open/bio:hidden">{short} </span>
        <span className="text-link underline underline-offset-2 group-open/bio:hidden">
          Ver más
        </span>
        <span className="hidden text-link underline underline-offset-2 group-open/bio:inline">
          Ver menos
        </span>
      </summary>
      <p className="whitespace-pre-line">{text}</p>
    </details>
  );
}
