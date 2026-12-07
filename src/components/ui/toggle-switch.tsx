// An on/off switch. The label is for screen readers; surrounding copy says what it does.
export function ToggleSwitch({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      data-cuelume-toggle
      role="switch"
      aria-checked={checked}
      className={`focus-ring relative h-6 w-11 flex-none rounded-full transition-colors ${checked ? "bg-[#6699ec]" : "bg-[#d4d4d4] dark:bg-night-line"}`}
      onClick={() => onChange(!checked)}
    >
      <span className={`absolute top-1 left-1 size-4 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : "translate-x-0"}`} />
      <span className="sr-only">{label}</span>
    </button>
  );
}
