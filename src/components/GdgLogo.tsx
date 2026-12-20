/* eslint-disable @next/next/no-img-element */
export function GdgLogo({
  withText = true,
  inline = false,
  chapter,
  className = "",
}: {
  withText?: boolean;
  inline?: boolean;
  chapter?: string;
  className?: string;
}) {
  if (inline) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <img src="/brand/gdg-logo.svg" alt="" width={64} height={40} className="h-8 w-auto sm:h-10" />
        <span className="leading-tight">
          <span className="block text-base font-medium sm:text-lg">Google Developer Groups</span>
          {chapter ? <span className="block text-sm text-link sm:text-base">{chapter}</span> : null}
        </span>
      </span>
    );
  }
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
