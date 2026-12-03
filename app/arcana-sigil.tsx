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
