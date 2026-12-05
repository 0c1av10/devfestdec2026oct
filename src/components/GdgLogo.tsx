/* eslint-disable @next/next/no-img-element */
export function GdgLogo({ withText = true, className = "" }: { withText?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img src="/brand/gdg-logo.svg" alt={withText ? "" : "Google Developer Groups"} width={64} height={40} className="h-9 w-auto" />
      {withText ? (
        <span className="text-[0.95rem] leading-[1.1]">
          Google
          <br />
          Developer
          <br />
          Groups
        </span>
      ) : null}
    </span>
  );
}
