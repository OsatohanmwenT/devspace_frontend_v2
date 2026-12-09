import { CheckIcon } from "~/components/ui/icons";
import type { Block, PanelBlock } from "~/types/lesson-blocks";
import { NodeMap } from "./diagram-blocks";
import { AnnotatedImage, CodeWalkthrough, MediaGroup } from "./media-blocks";
import { BODY, HEADING, LABEL } from "./styles";
import { DataTable, Spreadsheet } from "./table-blocks";

const TONES = {
  plain: { box: "border-[#e1e1e1] bg-white dark:border-night-line dark:bg-night-card", label: "text-ink-soft dark:text-night-soft" },
  blue: { box: "border-[#d6e2fb] bg-[#f3f7fe] dark:border-[#2c3a57] dark:bg-[#1b2232]", label: "text-brand dark:text-[#88bdf2]" },
  amber: { box: "border-[#f0dfa8] bg-[#fdf6e3] dark:border-[#5c4a1a] dark:bg-[#2e2612]", label: "text-[#8a6a12] dark:text-[#f1cf6b]" },
};

// Prose that plays a part (a definition, an example, a common mistake) and
// callouts, each set apart in a labelled card.
const CARDS = {
  definition: { label: "Definition", tone: "plain" },
  example: { label: "Example", tone: "blue" },
  misconception: { label: "Common mix-up", tone: "amber" },
  info: { label: "Good to know", tone: "plain" },
  tip: { label: "Tip", tone: "blue" },
  warning: { label: "Watch out", tone: "amber" },
} as const;

function Card({ kind, text }: { kind: keyof typeof CARDS; text: string }) {
  const { label, tone } = CARDS[kind];
  return (
    <aside className={`grid gap-1 rounded-xl border px-4 py-3 ${TONES[tone].box}`}>
      <span className={`${LABEL} ${TONES[tone].label}`}>{label}</span>
      <p className="m-0 text-[15px] leading-[1.6] text-neutral-800 dark:text-night-ink">{text}</p>
    </aside>
  );
}

function Takeaways({ points }: { points: string[] }) {
  return (
    <section className="grid gap-2.5 rounded-xl border border-[#b6e3ca] bg-[#f0f9f4] px-4 py-3.5 dark:border-[#2b5540] dark:bg-[#16281f]">
      <h2 className={`m-0 ${LABEL} text-[#197a4b] dark:text-[#6ee7a8]`}>Key points</h2>
      <ul className="m-0 grid list-none gap-2 p-0">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[15px] leading-[1.55] text-neutral-800 dark:text-night-ink">
            <CheckIcon className="mt-0.5 size-5 flex-none text-[#197a4b] dark:text-[#6ee7a8]" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}

const Panel = ({ block, assetPath }: { block: PanelBlock; assetPath?: string }) => (block.type === "data_table" ? <DataTable block={block} assetPath={assetPath} /> : <NodeMap block={block} />);

// Two things shown next to each other, and what to take from the difference.
function Compare({ panels, note, assetPath }: { panels: [string, PanelBlock][]; note?: string; assetPath?: string }) {
  return (
    <div className="grid gap-3">
      <div className="grid gap-4 md:grid-cols-2">
        {panels.map(([label, panel]) => (
          <div key={label} className="grid min-w-0 content-start gap-2">
            <span className={`${LABEL} text-ink-soft dark:text-night-soft`}>{label}</span>
            <Panel block={panel} assetPath={assetPath} />
          </div>
        ))}
      </div>
      {note && (
        <p className="m-0 flex gap-2 text-[15px] leading-[1.55] font-medium text-neutral-800 dark:text-night-ink">
          <span className="text-[#6699ec]" aria-hidden="true">
            →
          </span>
          {note}
        </p>
      )}
    </div>
  );
}

function BlockView({ block, assetPath }: { block: Block; assetPath?: string }) {
  switch (block.type) {
    case "prose":
      return block.role === "definition" || block.role === "example" || block.role === "misconception" ? <Card kind={block.role} text={block.text} /> : <p className={BODY}>{block.text}</p>;
    case "callout":
      return <Card kind={block.tone} text={block.text} />;
    case "heading":
      return <h2 className={HEADING}>{block.text}</h2>;
    case "data_table":
      return <DataTable block={block} assetPath={assetPath} />;
    case "spreadsheet_grid":
      return <Spreadsheet block={block} assetPath={assetPath} />;
    case "diagram":
    case "process_flow":
      return <NodeMap block={block} />;
    case "side_by_side":
      return <Compare panels={[[block.left_label ?? "", block.left], [block.right_label ?? "", block.right]]} note={block.takeaway} assetPath={assetPath} />;
    case "before_after":
      return <Compare panels={[["Before", block.before], ["After", block.after]]} note={block.change_summary} assetPath={assetPath} />;
    case "media_group":
      return <MediaGroup block={block} />;
    case "annotated_image":
      return <AnnotatedImage block={block} assetPath={assetPath} />;
    case "code_walkthrough":
      return <CodeWalkthrough block={block} />;
    case "up_next":
      return (
        <aside className="grid gap-1.5 rounded-[14px] border border-[#e1e1e1] bg-[#f5f5f5] px-[18px] py-4 dark:border-night-line dark:bg-[#262626]">
          <span className="block text-xs font-bold tracking-[0.08em] text-[#6699ec] uppercase">Up next</span>
          <strong className="text-xl text-neutral-800 dark:text-night-ink">{block.title}</strong>
          {block.text && <p className="m-0 leading-[1.55] text-[#777] dark:text-[#b2b2b6]">{block.text}</p>}
        </aside>
      );
  }
}

// A step's blocks in order. Takeaways that follow one another become one list.
export function LessonBlocks({ blocks, assetPath }: { blocks: Block[]; assetPath?: string }) {
  const items: (Block | string[])[] = [];
  for (const block of blocks) {
    const last = items.at(-1);
    if (block.type !== "prose" || block.role !== "takeaway") items.push(block);
    else if (Array.isArray(last)) last.push(block.text);
    else items.push([block.text]);
  }

  return (
    <div className="mt-7 grid gap-6 max-tab:mt-6">
      {items.map((item, index) => (Array.isArray(item) ? <Takeaways key={index} points={item} /> : <BlockView key={index} block={item} assetPath={assetPath} />))}
    </div>
  );
}
