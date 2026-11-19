import { useRouter } from "next/navigation";
import { Button } from "~/components/ui/button";
import { CoinIcon } from "~/components/ui/game-icon";
import { InfoTooltip } from "~/components/ui/info-tooltip";
import { TierMedal } from "~/components/ui/tier-medal";
import { useToast } from "~/providers/toast-provider";
import type { LeaderboardData } from "../api/leaderboard-api";
import { getZoneSummary, type ZoneSummary } from "../lib/zone-summary";
import { LeagueJoinPrompt } from "./locked-board";
import { LeagueLadder } from "./league-ladder";

export const COINS_TO_JOIN = 5;

const STAT = "grid gap-0.5 rounded-2xl bg-[#f6f5f1] px-4 py-3 dark:bg-[#232326]";
const STAT_LABEL = "text-[11px] font-semibold tracking-[.08em] text-ink-soft uppercase dark:text-night-soft";
const STAT_VALUE = "flex items-baseline gap-1.5 text-2xl font-semibold text-neutral-800 tabular-nums dark:text-night-ink";

// What the learner's place means for the end of the season, in one line.
function ZoneStatus({ summary, promoteCount }: { summary: ZoneSummary; promoteCount: number }) {
  if (summary.inPromotion) {
    return (
      <p className="flex flex-wrap items-center gap-1 text-sm font-medium text-[#065f6b] dark:text-[#04adc0]">
        You’re in the promotion zone
        {summary.promotionCushion > 0 && (
          <>
            , {summary.promotionCushion} <CoinIcon /> clear of #{promoteCount + 1}
          </>
        )}
      </p>
    );
  }
  if (summary.inDemotion) {
    return (
      <p className="flex flex-wrap items-center gap-1 text-sm font-medium text-[#b3272d] dark:text-[#ff676d]">
        You’re in the demotion zone: {summary.gapToSafety} <CoinIcon /> to climb out
      </p>
    );
  }
  if (summary.promotesAnyone) {
    return (
      <p className="flex flex-wrap items-center gap-1 text-sm font-medium text-neutral-800 dark:text-night-ink">
        {summary.gapToPromotion} <CoinIcon /> to reach the promotion zone
      </p>
    );
  }
  return <p className="text-sm font-medium text-neutral-800 dark:text-night-ink">This is the top league. Hold your place.</p>;
}

type LeagueHeaderProps = {
  data: LeaderboardData;
  joined: boolean;
};

// The card answers "where am I?" first: the league, the learner's rank and
// coins in it, and how far they are from moving up. Until they have joined it
// shows the one thing to do next instead.
export function LeagueHeader({ data, joined }: LeagueHeaderProps) {
  const router = useRouter();
  const toast = useToast();
  const { league } = data;
  const summary = getZoneSummary(data.standings, league);
  const you = summary?.user;

  const shareStanding = async () => {
    if (!you) return;
    try {
      await navigator.clipboard.writeText(`I'm #${you.rank} in ${league.name} on Devspace!`);
      toast("Standing copied");
    } catch {
      toast(`You’re #${you.rank} in ${league.name}`);
    }
  };

  return (
    <div className="mx-auto grid w-full max-w-[860px] gap-5 rounded-3xl bg-white p-6 shadow-[0_1px_3px_rgba(20,20,20,0.06)] max-tab:gap-4 max-tab:p-4 dark:bg-[#1a1a1c] dark:shadow-none">
      <div className="flex items-center gap-4 max-tab:gap-3">
        <span className="flex-none">
          <TierMedal color={league.color} state="current" size={64} />
        </span>
        <div className="grid min-w-0 flex-1 gap-0.5">
          <span className={STAT_LABEL}>Your league</span>
          <div className="flex items-center gap-2">
            <h1 className="m-0 truncate text-2xl leading-tight font-semibold text-neutral-800 max-tab:text-xl dark:text-night-ink">{league.name}</h1>
            <InfoTooltip label="How the leaderboard works">
              Everyone in your league is ranked by Season Devy Coins earned this season: verified lessons and practice count, repeats don&apos;t. Standings reset every season.{" "}
              {league.promoteCount > 0 ? `Finish in the top ${league.promoteCount} to move up a league.` : "This is the top league, so there’s nowhere higher to climb."}{" "}
              {league.demoteCount > 0 ? `Finish in the bottom ${league.demoteCount} and you’ll drop one.` : "You can’t drop below this league."}
            </InfoTooltip>
          </div>
        </div>
        {joined && (
          <Button variant="neutral" className="min-h-9 flex-none px-3.5 text-[13px] font-semibold" onClick={shareStanding}>
            Share
          </Button>
        )}
      </div>

      {joined && summary && you ? (
        <>
          <dl className="m-0 grid grid-cols-2 gap-3">
            <div className={STAT}>
              <dt className={STAT_LABEL}>Your rank</dt>
              <dd className={`m-0 ${STAT_VALUE}`}>
                #{you.rank}
                <span className="text-sm font-medium text-ink-soft dark:text-night-soft">of {data.standings.length}</span>
              </dd>
            </div>
            <div className={STAT}>
              <dt className={STAT_LABEL}>This season</dt>
              <dd className={`m-0 ${STAT_VALUE}`}>
                {you.score.toLocaleString()}
                <CoinIcon className="text-base" />
              </dd>
            </div>
          </dl>
          <ZoneStatus summary={summary} promoteCount={league.promoteCount} />
        </>
      ) : (
        <LeagueJoinPrompt coinsToJoin={COINS_TO_JOIN} actionLabel="Explore your path" onAction={() => router.push(`/paths/${data.pathId}`)} />
      )}

      <LeagueLadder tiers={data.ladder} currentIndex={data.leagueIndex} />
    </div>
  );
}
