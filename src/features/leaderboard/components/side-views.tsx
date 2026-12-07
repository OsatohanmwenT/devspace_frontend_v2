"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Avatar } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { CoinIcon } from "~/components/ui/game-icon";
import { BackLink } from "~/components/ui/nav-link";
import { isApiError } from "~/lib/api/api-error";
import { useToast } from "~/providers/toast-provider";
import { chooseRival, getHeadToHead, HEAD_TO_HEAD_KEY, type HeadToHeadData } from "../api/leaderboard-api";
import { HeadToHeadArena } from "./head-to-head-arena";

const CARD = "grid gap-5 rounded-3xl bg-white p-6 shadow-[0_1px_3px_rgba(20,20,20,0.06)] max-tab:p-4 dark:bg-[#1a1a1c] dark:shadow-none";

// The matchup changes only when someone earns coins, so it is read again every minute.
const REFRESH_MS = 60 * 1000;

function Matchup({ data }: { data: HeadToHeadData & { match: NonNullable<HeadToHeadData["match"]> } }) {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const { rival, userCoins, rivalCoins } = data.match;
  const difference = Math.abs(userCoins - rivalCoins);
  const total = userCoins + rivalCoins;
  const userShare = total === 0 ? 50 : Math.round((userCoins / total) * 100);
  const firstName = rival.name.split(" ")[0];
  const statusTone = userCoins === rivalCoins
    ? "text-[#3d77eb] dark:text-[#89baff]"
    : userCoins > rivalCoins
      ? "text-[#065f6b] dark:text-[#04adc0]"
      : "text-[#b3272d] dark:text-[#ff676d]";
  const status = userCoins === rivalCoins ? `Level at ${rivalCoins} — the next coin takes it.` : userCoins > rivalCoins ? `You lead ${firstName} by ${difference}` : `${difference} behind ${firstName}`;

  return (
    <section className={CARD} aria-label="This week's matchup">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-semibold tracking-[.08em] text-ink-soft uppercase dark:text-night-soft">This week’s matchup</span>
        <span className="rounded-full bg-[#f0f0ee] px-2.5 py-1 text-xs font-medium text-ink-soft dark:bg-[#262626] dark:text-night-soft">{data.timeLeft}</span>
      </div>

      <HeadToHeadArena userRole="" userCoins={userCoins} rival={rival} rivalCoins={rivalCoins} />

      <div className="grid gap-2">
        <div className="relative h-2.5 overflow-hidden rounded-full bg-[#f3a5a8] dark:bg-[#ff676d]/70" aria-hidden="true">
          <motion.span className="absolute inset-y-0 left-0 rounded-full bg-[#4d8dff]" initial={false} animate={{ width: `${userShare}%` }} transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }} />
          <span className="absolute -inset-y-0.5 left-1/2 w-px bg-neutral-800/30 dark:bg-[#f4f4f2]/40" />
        </div>
        <p className={`flex items-center gap-1 text-sm font-semibold ${statusTone}`} aria-live="polite">
          {status} {userCoins !== rivalCoins && <CoinIcon />}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button className="min-h-10 text-sm" onClick={() => router.push("/paths")}>{userCoins < rivalCoins ? "Close the gap" : "Earn more coins"}</Button>
        <span className="text-[13px] text-ink-soft dark:text-night-soft">You picked {firstName} — locked in until the weekly reset.</span>
      </div>
      <p className="border-t border-[#ebe9e4] pt-4 text-xs text-ink-soft dark:border-[#2e2e30] dark:text-night-soft">Most verified coins earned this week wins. Win 3 pts · Draw 1 · Loss 0. Rivalry only — never changes your official coins or rank.</p>
    </section>
  );
}

// Nobody is drawn for you: a rival is picked from the league, once a week.
function RivalPicker({ data, picking, onPick }: { data: HeadToHeadData; picking: boolean; onPick: (id: string) => void }) {
  return (
    <section className={CARD} aria-label="Choose your rival">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-semibold tracking-[.08em] text-ink-soft uppercase dark:text-night-soft">Choose your rival</span>
        <span className="rounded-full bg-[#f0f0ee] px-2.5 py-1 text-xs font-medium text-ink-soft dark:bg-[#262626] dark:text-night-soft">{data.timeLeft}</span>
      </div>
      <p className="text-[13px] text-ink-soft dark:text-night-soft">One pick per week from your league. It locks in until the weekly reset.</p>
      {data.candidates.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-neutral-300 px-4 py-6 text-center text-sm text-ink-soft dark:border-night-line dark:text-night-soft">
          No one else in your league is free to challenge yet. Check back as it fills up.
        </p>
      ) : (
        <ul className="grid gap-2">
          {data.candidates.slice(0, 6).map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                disabled={picking}
                className="focus-ring flex w-full items-center gap-3 rounded-2xl border border-[#eeeeeb] bg-white px-4 py-3 text-left text-sm font-semibold text-neutral-800 hover:border-neutral-300 disabled:opacity-60 dark:border-night-line dark:bg-[#1a1a1c] dark:text-night-ink dark:hover:border-[#5a5a60]"
                onClick={() => onPick(entry.id)}
              >
                <Avatar seed={entry.id} />
                <span className="min-w-0 flex-1 truncate">{entry.name}</span>
                <span className="flex flex-none items-center gap-1 text-xs font-medium text-ink-soft dark:text-night-soft">
                  {entry.score.toLocaleString()} <CoinIcon />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Record({ record }: { record: HeadToHeadData["record"] }) {
  return (
    <section className="grid gap-4 rounded-3xl bg-white p-5 shadow-[0_1px_3px_rgba(20,20,20,0.06)] dark:bg-[#1a1a1c] dark:shadow-none" aria-label="This season's head-to-head record">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-0.5">
          <span className="text-[11px] font-semibold tracking-[.08em] text-ink-soft uppercase dark:text-night-soft">This season</span>
          <strong className="text-2xl font-semibold text-neutral-800 tabular-nums dark:text-night-ink">{record.points} pts</strong>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
          <span className="rounded-full bg-[#e3f6f8] px-2.5 py-1 text-[#065f6b] dark:bg-[#04adc0]/15 dark:text-[#04adc0]">{record.wins}W</span>
          <span className="rounded-full bg-[#eeeeeb] px-2.5 py-1 text-ink-soft dark:bg-[#2a2a2e] dark:text-night-soft">{record.draws}D</span>
          <span className="rounded-full bg-[#fdecec] px-2.5 py-1 text-[#b3272d] dark:bg-[#ff676d]/15 dark:text-[#ff676d]">{record.losses}L</span>
        </div>
      </div>
      {record.wins + record.draws + record.losses === 0 && (
        <p className="text-[13px] text-ink-soft dark:text-night-soft">No matches settled this season yet — your first result lands at the weekly reset.</p>
      )}
    </section>
  );
}

export function HeadToHeadView({ onBack }: { onBack: () => void }) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const h2h = useQuery({ queryKey: HEAD_TO_HEAD_KEY, queryFn: getHeadToHead, refetchInterval: REFRESH_MS });
  const pick = useMutation({
    mutationFn: (rivalId: string) => chooseRival(rivalId, h2h.data!.weekStart),
    onSuccess: (data) => queryClient.setQueryData(HEAD_TO_HEAD_KEY, data),
    // The week may have turned, or the rival been taken: show what is true now.
    onError: (error) => {
      toast(isApiError(error) ? error.message : "Couldn’t save your pick. Try again.");
      void queryClient.invalidateQueries({ queryKey: HEAD_TO_HEAD_KEY });
    },
  });
  const data = h2h.data;

  return (
    <main className="mx-auto grid w-[min(100%,904px)] gap-6 px-[22px] pt-8 pb-16 max-[900px]:px-[18px] max-tab:pt-6" aria-label="Head-to-head" aria-busy={!data}>
      <div className="justify-self-start"><BackLink onClick={onBack}>Back to your league</BackLink></div>
      {!data ? (
        h2h.isError && (
          <div className="grid justify-items-center gap-4 py-16 text-center">
            <p className="m-0 text-ink-soft dark:text-night-soft">We couldn’t load this week’s matchup.</p>
            <Button onClick={() => h2h.refetch()}>Try again</Button>
          </div>
        )
      ) : (
        <>
          {data.match ? <Matchup data={{ ...data, match: data.match }} /> : <RivalPicker data={data} picking={pick.isPending} onPick={pick.mutate} />}
          <Record record={data.record} />
        </>
      )}
    </main>
  );
}
