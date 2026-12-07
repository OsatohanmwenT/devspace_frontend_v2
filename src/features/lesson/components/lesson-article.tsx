import type { ArticleContent } from "~/types/lesson";
import { LessonBlocks } from "./blocks/lesson-blocks";

// A reading screen: the step's title and lede, then its blocks in order.
export function LessonArticle({ article, lessonTitle, assetPath }: { article: ArticleContent; lessonTitle: string; assetPath?: string }) {
  return (
    <article className="h-full overflow-auto bg-[#fafaf8] dark:bg-[#1f1f1f]" aria-labelledby="lesson-article-title">
      <div className="mx-auto max-w-[760px] px-7 pt-[clamp(24px,4vw,48px)] pb-10 max-tab:px-5 max-tab:pt-6 max-tab:pb-9">
        <p className="m-0 mb-3 text-xs font-semibold tracking-[0.12em] text-[#2563eb] uppercase dark:text-[#88bdf2]">{article.eyebrow ?? lessonTitle}</p>
        <h1 id="lesson-article-title" className="m-0 mb-3 text-[27px] leading-[1.16] font-semibold text-neutral-800 max-tab:text-[25px] dark:text-night-ink">
          {article.title}
        </h1>
        {article.intro && <p className="m-0 text-base leading-[1.55] text-[#777] dark:text-[#b2b2b6]">{article.intro}</p>}
        <LessonBlocks blocks={article.blocks ?? []} assetPath={assetPath} />
      </div>
    </article>
  );
}
