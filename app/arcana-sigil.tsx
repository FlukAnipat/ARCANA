/** Vector emblem instead of a Unicode glyph that iOS can render as a colored emoji. */
export function ArcanaSigil({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1.3" opacity=".72" />
      <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth=".8" opacity=".48" />
      <path d="M50 5v20M50 75v20M5 50h20M75 50h20M18.2 18.2l14.1 14.1m35.4 35.4 14.1 14.1m0-63.6L67.7 32.3m-35.4 35.4L18.2 81.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 28 56 44 72 50 56 56 50 72 44 56 28 50 44 44Z" fill="currentColor" />
      <circle cx="50" cy="50" r="4" fill="#271913" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`ui-icon ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BackIcon() {
  return <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M20 12H4m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function DownIcon() {
  return <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M12 4v16m0 0 6-6m-6 6-6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function TurnIcon() {
  return <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M20 9a8 8 0 1 0 1 6M20 4v5h-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function CloseIcon() {
  return <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>;
}

export function SparkleIcon({ className = "", outline = false }: { className?: string; outline?: boolean }) {
  return (
    <svg className={`ui-icon ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 2 14.4 9.6 22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z"
        fill={outline ? "none" : "currentColor"} stroke="currentColor" strokeWidth={outline ? 1.3 : 0.6} strokeLinejoin="round" />
    </svg>
  );
}
