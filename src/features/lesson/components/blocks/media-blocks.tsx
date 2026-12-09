import { useState } from "react";
import type { Block, MediaGroupBlock } from "~/types/lesson-blocks";
import { imageSrc } from "../../api/lesson-assets";
import { BODY, HEADING, NOTE } from "./styles";

const clipLength = (start = 0, end?: number) => {
  if (end === undefined) return null;
  const seconds = end - start;
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

// One or more YouTube clips, trimmed to the part that matters, with the text
// that leads into and out of them. Each clip can be read as a summary instead.
export function MediaGroup({ block }: { block: MediaGroupBlock }) {
  const [reading, setReading] = useState(false);
  const canRead = block.segments.every((segment) => segment.summary);

  return (
    <section className="grid gap-3" aria-label={block.group_title}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={HEADING}>{block.group_title}</h2>
        {canRead && (
          <div className="flex rounded-lg bg-[#f0f0ee] p-0.5 text-[13px] font-semibold dark:bg-white/[0.06]" role="group" aria-label="Show clips as">
            {["Watch", "Read"].map((mode) => {
              const active = (mode === "Read") === reading;
              return (
                <button
                  key={mode}
                  type="button"
                  className={`focus-ring rounded-md px-3 py-1 ${active ? "bg-white text-neutral-800 shadow-sm dark:bg-night-card dark:text-night-ink" : "text-ink-soft dark:text-night-soft"}`}
                  aria-pressed={active}
                  onClick={() => setReading(mode === "Read")}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        )}
      </div>
      {block.bridge?.before && <p className={BODY}>{block.bridge.before}</p>}
      {block.segments.map((segment) => (
        <figure key={segment.segment_id} className="m-0 grid gap-2">
          {reading ? (
            <p className={`${BODY} rounded-xl border border-[#e1e1e1] bg-white px-4 py-3 dark:border-night-line dark:bg-night-card`}>{segment.summary}</p>
          ) : (
            <iframe
              className="aspect-video w-full rounded-xl border-0 bg-black"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(segment.video_id)}?rel=0&start=${segment.start_seconds ?? 0}${segment.end_seconds ? `&end=${segment.end_seconds}` : ""}`}
              title={segment.label}
              loading="lazy"
              allow="encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
          <figcaption className={NOTE}>{[segment.label, clipLength(segment.start_seconds, segment.end_seconds)].filter(Boolean).join(" · ")}</figcaption>
        </figure>
      ))}
      {block.bridge?.after && <p className={BODY}>{block.bridge.after}</p>}
    </section>
  );
}

export function AnnotatedImage({ block, assetPath }: { block: Extract<Block, { type: "annotated_image" }>; assetPath?: string }) {
  if (!assetPath) return null;
  return (
    <figure className="m-0 grid gap-2">
      {/* The caption says what the picture shows, so the image itself needs no alt text. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- served by the backend proxy, not optimisable */}
      <img src={imageSrc(assetPath, block.asset_id)} alt="" className="w-full rounded-xl border border-[#e1e1e1] bg-white dark:border-night-line" />
      <figcaption className={NOTE}>{block.alt_text}</figcaption>
    </figure>
  );
}

// Code with the lines that have a note shaded, and the notes listed under it.
export function CodeWalkthrough({ block }: { block: Extract<Block, { type: "code_walkthrough" }> }) {
  const notes = block.annotations ?? [];
  const noted = (line: number) => notes.some((note) => line >= note.start_line && line <= note.end_line);

  return (
    <figure className="m-0 grid gap-2">
      <pre className="m-0 overflow-auto rounded-xl border border-[#36363c] bg-night py-3 text-sm leading-[1.7] text-night-ink" aria-label={`${block.language} code`}>
        <code className="grid min-w-fit">
          {block.code.split("\n").map((text, index) => (
            <span key={index} className={`grid grid-cols-[2.75rem_1fr] pr-4 ${noted(index + 1) ? "bg-white/[0.07]" : ""}`}>
              <span className="pr-3 text-right text-[#6b6b70] select-none">{index + 1}</span>
              <span>{text || " "}</span>
            </span>
          ))}
        </code>
      </pre>
      {notes.length > 0 && (
        <figcaption className="grid gap-1.5">
          {notes.map((note) => (
            <span key={`${note.start_line}-${note.end_line}`} className={`${NOTE} flex items-start gap-2`}>
              <code className="flex-none rounded bg-[#f0f0ee] px-1.5 py-px font-mono text-xs text-neutral-700 dark:bg-white/[0.06] dark:text-[#d4d4d6]">
                {note.start_line === note.end_line ? `Line ${note.start_line}` : `Lines ${note.start_line}–${note.end_line}`}
              </code>
              {note.text}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
