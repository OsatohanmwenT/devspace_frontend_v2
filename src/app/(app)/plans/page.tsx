import Link from "next/link";

export default function PlansPage() {
  return (
    <main className="mx-auto max-w-xl px-5 py-16 text-neutral-800 dark:text-night-ink">
      <div className="rounded-3xl border border-violet-300 bg-violet-50 p-8 dark:border-[#514775] dark:bg-[#27233b]">
        <h1 className="mt-2 text-3xl font-semibold">Devspace Pro</h1>
        <p className="mt-4 leading-6">You can explore every region and start any lesson for free.</p>
        <p className="mt-5 text-sm font-medium">Upgrades are coming soon.</p>
        <Link href="/paths" className="focus-ring mt-6 flex min-h-11 items-center justify-center rounded-xl bg-[#ffcf43] font-semibold text-[#282032]">Explore paths</Link>
      </div>
    </main>
  );
}
