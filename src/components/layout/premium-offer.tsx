import Link from "next/link";

export function PremiumOffer() {
  return (
    <div className="rounded-3xl border border-violet-300 bg-violet-50 p-6 text-neutral-800 dark:border-[#514775] dark:bg-[#27233b] dark:text-night-ink">
      <svg aria-hidden="true" viewBox="0 0 96 48" className="mb-3 w-24 text-violet-600 drop-shadow-[0_0_8px_#a78bfa66] dark:text-violet-300" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
        <path d="M55 18a18 18 0 1 1 0 12H29v9h-9v-9H9V18Z" />
        <circle cx="74" cy="24" r="6" />
      </svg>
      <h2 className="text-xl font-semibold">Ready for Region 2?</h2>
      <p className="mt-2 text-sm leading-6">You finished Region 1. Unlock the rest of this path with Devspace Pro.</p>
      <Link href="/plans" className="focus-ring mt-5 flex min-h-11 items-center justify-center rounded-xl bg-[#ffcf43] px-4 text-sm font-semibold text-[#282032] shadow-[0_3px_0_#b98718] hover:bg-[#ffda68]">
        Explore Devspace Pro
      </Link>
    </div>
  );
}
