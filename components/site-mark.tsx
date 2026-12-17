// My logo, the M of the browser tab's icon, in the top bar's own colours so it shows on them.
export function SiteMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-10 shrink-0">
      <rect width="32" height="32" rx="7" fill="var(--on-brand)" />
      <path
        d="M9 23V9.5l7 8.5 7-8.5V23"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
