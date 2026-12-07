// A loading circle. It appears only after a short wait, so quick loads never flash it.
export function Spinner({ className = "size-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`animate-spinner text-ink-soft dark:text-night-soft ${className}`} fill="none" role="status" aria-label="Loading">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
      <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// A whole page that is still loading: the circle in the middle of whatever
// space the page has, with or without the site header above it.
export function PageLoader() {
  return (
    <main aria-busy="true" className="grid flex-1 place-items-center">
      <Spinner />
    </main>
  );
}
