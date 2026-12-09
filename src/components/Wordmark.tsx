import { Brace } from "./Brace";

interface Props {
  location?: string;
  size?: "sm" | "lg";
  left?: string;
  right?: string;
}

/** DevFest lockup: braces, wordmark and location pill, as in the DF26 campaign art. */
export function Wordmark({ location = "GDG Caracas", size = "lg", left = "#fed7d7", right = "#ff73b0" }: Props) {
  const lg = size === "lg";
  return (
    <span className={`inline-flex items-stretch ${lg ? "gap-2 sm:gap-3" : "gap-1"}`}>
      <Brace side="left" fill={left} className={lg ? "w-[clamp(2rem,6vw,4.25rem)]" : "w-4"} />
      <span className="flex flex-col items-center justify-center">
        <span
          className={`font-bold leading-[0.9] tracking-[-0.035em] ${
            lg ? "text-[clamp(3.6rem,13vw,8.75rem)]" : "text-[1.55rem]"
          }`}
        >
          DevFest
        </span>
        <span
          className={`pill w-full justify-center whitespace-nowrap ${
            lg ? "mt-2 text-[clamp(0.95rem,2.4vw,1.5rem)] sm:mt-3" : "mt-0.5 !border-[1.5px] !px-2 !py-0 text-[0.6rem]"
          }`}
        >
          {location}
        </span>
      </span>
      <Brace side="right" fill={right} className={lg ? "w-[clamp(2rem,6vw,4.25rem)]" : "w-4"} />
    </span>
  );
}
