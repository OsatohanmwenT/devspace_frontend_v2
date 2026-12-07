import { assetUrl } from "~/config/assets";
import type { ExplorePath } from "../api/paths-api";
import cardArt from "../data/path-card-art.json";

// `scene` is the card's illustration: a crop of a shared sheet, as
// [sheet, x, y, width, height] in fractions of the sheet.
type CardArt = { badge: string; stickers: { name: string; title: string }[]; scene: [string, number, number, number, number] };

const darkNames = new Set(cardArt.darkStickers);
const paths = cardArt.paths as unknown as Record<string, CardArt | undefined>;

export const pathKindLabel = (path: ExplorePath) => (path.type === "career" ? "Career path" : "Skill path");

const sticker = (name: string, dark = false) => assetUrl(`path-stickers/${dark ? "dark/" : ""}${name}.svg`);

// A sticker is drawn in dark ink, so in dark mode it swaps to its light-ink
// twin (when it has one). The hidden one never loads.
function Sticker({ name, title, className }: { name: string; title?: string; className: string }) {
  /* eslint-disable @next/next/no-img-element -- small local path stickers */
  return darkNames.has(name) ? (
    <>
      <img className={`${className} dark:hidden`} src={sticker(name)} alt="" title={title} draggable={false} loading="lazy" />
      <img className={`${className} hidden dark:block`} src={sticker(name, true)} alt="" title={title} draggable={false} loading="lazy" />
    </>
  ) : (
    <img className={className} src={sticker(name)} alt="" title={title} draggable={false} />
  );
  /* eslint-enable @next/next/no-img-element */
}

// One illustration cut out of its sheet. The sheet is scaled up so the crop fills
// the frame, then shifted so the crop lines up with it.
function Scene({ scene }: { scene: CardArt["scene"] }) {
  const [sheet, x, y, width, height] = scene;
  return (
    <span className="relative block aspect-[2.15] overflow-hidden" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- local path illustration sheet */}
      <img
        className="pointer-events-none absolute max-w-none"
        src={assetUrl(`path-scenes/${sheet}.webp`)}
        alt=""
        draggable={false}
        style={{ width: `${100 / width}%`, height: `${100 / height}%`, left: `${(-100 * x) / width}%`, top: `${(-100 * y) / height}%` }}
      />
    </span>
  );
}

// The compact path card: the tools you will use, the path's emblem in the
// corner, what it is and what you will learn, and its level and size at the foot.
// A featured card (Recommended) swaps the corner emblem for the path's illustration on top.
export function ExplorePathCard({ path, featured, onSelect }: { path: ExplorePath; featured: boolean; onSelect: () => void }) {
  const art = paths[path.id];
  const [level, size] = path.meta.split(" · ");

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-[#dbd4c8] bg-[#fffdf8] transition-[border-color,transform] focus-within:border-[#4169e1] hover:-translate-y-0.5 hover:border-[#4169e1] dark:border-night-line dark:bg-night-card">
      <button
        type="button"
        data-cuelume-press="pulse"
        data-cuelume-release="release"
        className="focus-ring flex h-full w-full flex-col text-left"
        onClick={onSelect}
        aria-label={`Open ${path.title} path`}
      >
        {featured && art && <Scene scene={art.scene} />}
        <div className="relative flex w-full min-w-0 flex-1 flex-col p-5">
          {art && !featured && (
            <span className="absolute top-5 right-5 grid size-12 place-items-center" aria-hidden="true">
              <Sticker name={art.badge} className="size-full object-contain" />
            </span>
          )}
          <span className={`flex flex-wrap items-center gap-2 ${featured ? "" : "pr-14"}`}>
            {art?.stickers.map(({ name, title }) => (
              <Sticker key={name} name={name} title={title} className="size-6 object-contain" />
            ))}
          </span>
          <h3 className={`m-0 mt-3 text-[18px] leading-[1.25] font-medium text-neutral-800 dark:text-night-ink ${featured ? "" : "pr-12"}`}>{path.title}</h3>
          <p className="m-0 mt-2 line-clamp-2 max-w-[62ch] text-[13.5px] leading-[1.5] text-ink-soft dark:text-night-soft">{path.description}</p>
          <span className="mt-auto flex w-full items-center justify-between gap-3 pt-4 text-xs leading-normal">
            <span className="font-semibold text-neutral-800 dark:text-night-ink">{level}</span>
            <span className="text-ink-soft dark:text-night-soft">{size}</span>
          </span>
        </div>
      </button>
    </article>
  );
}
