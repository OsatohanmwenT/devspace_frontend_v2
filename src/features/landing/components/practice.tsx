import { APP_URL } from "~/config/landing";
import type { CSSProperties } from "react";

/* Practice: a real lesson, tasks that check themselves, XP and quests. */

export default function Practice() {
  return (
    <section className="
      pa grid [grid-template-columns:minmax(0,_1fr)_minmax(0,_1.08fr)] items-center
      [gap:clamp(40px,_6vw,_100px)] [max-width:1240px] [margin:0_auto]
      [padding:clamp(56px,_9vh,_100px)_0] [.pa-track_>_&]:sticky [.pa-track_>_&]:[top:0]
      [.pa-track_>_&]:[height:100vh] [.pa-track_>_&]:box-border
      [.pa-track_>_&]:[padding-block:clamp(20px,4vh,48px)] max-[901px]:[.pa-track_>_&]:flex
      max-[901px]:[.pa-track_>_&]:flex-col max-[901px]:[.pa-track_>_&]:items-stretch
      max-[901px]:[.pa-track_>_&]:[gap:16px]
      max-[901px]:[.pa-track_>_&]:[padding-block:14px_18px]
      max-[901px]:[.pa-track_>_&_h2]:[margin-top:8px]
      max-[901px]:[.pa-track_>_&_h2]:[font-size:clamp(26px,7.4vw,34px)]
      motion-reduce:[.pa-track_>_&]:relative motion-reduce:[.pa-track_>_&]:[height:auto]
      motion-reduce:[.pa-track_>_&]:[padding-block:clamp(56px,9vh,100px)]!
      [&_h2]:[max-width:12em] [&_h2]:[margin:16px_0_0] [&_h2]:[font-family:var(--display)]
      [&_h2]:[font-size:clamp(36px,_3.9vw,_64px)] [&_h2]:[font-weight:400]
      [&_h2]:[line-height:1] [&_h2]:uppercase max-[901px]:[grid-template-columns:1fr]
      max-[901px]:[gap:28px] max-[901px]:[padding:48px_0]
    " aria-labelledby="pa-practice" style={{ "--step": "6500ms" } as CSSProperties}>
      <div className="">
        <span className="
          inline-flex items-center [gap:9px] [font-size:16px] [font-weight:600]
          [&_em]:[padding:3px_9px] [&_em]:[border-radius:999px] [&_em]:[background:var(--lime)]
          [&_em]:[font-size:12px] [&_em]:[font-style:normal] [&_em]:[font-weight:700]
        ">
          <svg className="
            [vertical-align:baseline] [display:inline] [width:26px] [height:26px]
            [image-rendering:pixelated]
          " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="0" width="14" height="1" fill="#f7f6f3" />
            <rect x="2" y="1" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="1" width="12" height="1" fill="#10004a" />
            <rect x="15" y="1" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="2" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="2" width="1" height="1" fill="#10004a" />
            <rect x="4" y="2" width="10" height="1" fill="#1f3473" />
            <rect x="14" y="2" width="1" height="1" fill="#10004a" />
            <rect x="15" y="2" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="3" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="3" width="1" height="1" fill="#10004a" />
            <rect x="4" y="3" width="1" height="1" fill="#1f3473" />
            <rect x="5" y="3" width="2" height="1" fill="#d9fa3e" />
            <rect x="7" y="3" width="7" height="1" fill="#1f3473" />
            <rect x="14" y="3" width="1" height="1" fill="#10004a" />
            <rect x="15" y="3" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="4" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="4" width="1" height="1" fill="#10004a" />
            <rect x="4" y="4" width="3" height="1" fill="#1f3473" />
            <rect x="7" y="4" width="4" height="1" fill="#ffffff" />
            <rect x="11" y="4" width="3" height="1" fill="#1f3473" />
            <rect x="14" y="4" width="1" height="1" fill="#10004a" />
            <rect x="15" y="4" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="5" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="5" width="1" height="1" fill="#10004a" />
            <rect x="4" y="5" width="1" height="1" fill="#1f3473" />
            <rect x="5" y="5" width="2" height="1" fill="#d9fa3e" />
            <rect x="7" y="5" width="7" height="1" fill="#1f3473" />
            <rect x="14" y="5" width="1" height="1" fill="#10004a" />
            <rect x="15" y="5" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="6" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="6" width="1" height="1" fill="#10004a" />
            <rect x="4" y="6" width="3" height="1" fill="#1f3473" />
            <rect x="7" y="6" width="3" height="1" fill="#ffffff" />
            <rect x="10" y="6" width="4" height="1" fill="#1f3473" />
            <rect x="14" y="6" width="1" height="1" fill="#10004a" />
            <rect x="15" y="6" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="7" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="7" width="1" height="1" fill="#10004a" />
            <rect x="4" y="7" width="1" height="1" fill="#1f3473" />
            <rect x="5" y="7" width="4" height="1" fill="#d9fa3e" />
            <rect x="9" y="7" width="5" height="1" fill="#1f3473" />
            <rect x="14" y="7" width="1" height="1" fill="#10004a" />
            <rect x="15" y="7" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="8" width="1" height="1" fill="#f7f6f3" />
            <rect x="3" y="8" width="1" height="1" fill="#10004a" />
            <rect x="4" y="8" width="10" height="1" fill="#1f3473" />
            <rect x="14" y="8" width="1" height="1" fill="#10004a" />
            <rect x="15" y="8" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="9" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="9" width="12" height="1" fill="#10004a" />
            <rect x="15" y="9" width="2" height="1" fill="#f7f6f3" />
            <rect x="0" y="10" width="2" height="1" fill="#f7f6f3" />
            <rect x="2" y="10" width="1" height="1" fill="#10004a" />
            <rect x="3" y="10" width="12" height="1" fill="#aab3d6" />
            <rect x="15" y="10" width="1" height="1" fill="#10004a" />
            <rect x="16" y="10" width="2" height="1" fill="#f7f6f3" />
            <rect x="0" y="11" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="11" width="1" height="1" fill="#10004a" />
            <rect x="2" y="11" width="2" height="1" fill="#aab3d6" />
            <rect x="4" y="11" width="1" height="1" fill="#10004a" />
            <rect x="5" y="11" width="1" height="1" fill="#aab3d6" />
            <rect x="6" y="11" width="1" height="1" fill="#10004a" />
            <rect x="7" y="11" width="1" height="1" fill="#aab3d6" />
            <rect x="8" y="11" width="1" height="1" fill="#10004a" />
            <rect x="9" y="11" width="1" height="1" fill="#aab3d6" />
            <rect x="10" y="11" width="1" height="1" fill="#10004a" />
            <rect x="11" y="11" width="1" height="1" fill="#aab3d6" />
            <rect x="12" y="11" width="1" height="1" fill="#10004a" />
            <rect x="13" y="11" width="3" height="1" fill="#aab3d6" />
            <rect x="16" y="11" width="1" height="1" fill="#10004a" />
            <rect x="17" y="11" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="12" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="12" width="1" height="1" fill="#10004a" />
            <rect x="2" y="12" width="5" height="1" fill="#aab3d6" />
            <rect x="7" y="12" width="4" height="1" fill="#10004a" />
            <rect x="11" y="12" width="5" height="1" fill="#aab3d6" />
            <rect x="16" y="12" width="1" height="1" fill="#10004a" />
            <rect x="17" y="12" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="13" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="13" width="16" height="1" fill="#10004a" />
            <rect x="17" y="13" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="14" width="18" height="1" fill="#f7f6f3" />
          </svg>
          Practice
        </span>
        <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]" id="pa-practice">Build real things from day one</h2>
        <ul className="
          pa-feats [margin:clamp(28px,_4.5vh,_48px)_0_0] [padding:0] [list-style:none]
          max-[901px]:[.pa-track_>_.pa_&]:[margin-top:12px]
          max-[901px]:[.pa-track_>_.pa_&_button]:[padding:12px_0] [&_li]:relative
          [&_li]:[border-top:1.5px_solid_color-mix(in_srgb,_var(--ink)_12%,_transparent)]
          [&_li:last-child]:[border-bottom:1.5px_solid_color-mix(in_srgb,_var(--ink)_12%,_transparent)]
          [&_button]:flex [&_button]:items-center [&_button]:[gap:14px] [&_button]:[width:100%]
          [&_button]:[padding:20px_0] [&_button]:[border:0] [&_button]:[background:none]
          [&_button]:[color:var(--ink)] [&_button]:[font-size:clamp(17px,_1.4vw,_20px)]
          [&_button]:[font-weight:600] [&_button]:text-left [&_button]:cursor-pointer
          [&_button]:[opacity:0.5] [&_button]:[transition:opacity_0.25s_ease]
          [&_button:hover]:[opacity:1] [&_.is-open_button]:[opacity:1]
          motion-reduce:[&_button]:[transition:none]
        ">
          <li className="is-open">
            <button type="button" aria-expanded="true">
              <svg className="
                [vertical-align:baseline] [display:inline] [width:26px] [height:26px] [flex:none]
                [image-rendering:pixelated]
              " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="2" y="0" width="14" height="1" fill="#f7f6f3" />
                <rect x="2" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="1" width="12" height="1" fill="#10004a" />
                <rect x="15" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="2" width="1" height="1" fill="#10004a" />
                <rect x="4" y="2" width="10" height="1" fill="#1f3473" />
                <rect x="14" y="2" width="1" height="1" fill="#10004a" />
                <rect x="15" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="3" width="1" height="1" fill="#10004a" />
                <rect x="4" y="3" width="1" height="1" fill="#1f3473" />
                <rect x="5" y="3" width="2" height="1" fill="#d9fa3e" />
                <rect x="7" y="3" width="7" height="1" fill="#1f3473" />
                <rect x="14" y="3" width="1" height="1" fill="#10004a" />
                <rect x="15" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="4" width="1" height="1" fill="#10004a" />
                <rect x="4" y="4" width="3" height="1" fill="#1f3473" />
                <rect x="7" y="4" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="4" width="3" height="1" fill="#1f3473" />
                <rect x="14" y="4" width="1" height="1" fill="#10004a" />
                <rect x="15" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="5" width="1" height="1" fill="#10004a" />
                <rect x="4" y="5" width="1" height="1" fill="#1f3473" />
                <rect x="5" y="5" width="2" height="1" fill="#d9fa3e" />
                <rect x="7" y="5" width="7" height="1" fill="#1f3473" />
                <rect x="14" y="5" width="1" height="1" fill="#10004a" />
                <rect x="15" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="6" width="1" height="1" fill="#10004a" />
                <rect x="4" y="6" width="3" height="1" fill="#1f3473" />
                <rect x="7" y="6" width="3" height="1" fill="#ffffff" />
                <rect x="10" y="6" width="4" height="1" fill="#1f3473" />
                <rect x="14" y="6" width="1" height="1" fill="#10004a" />
                <rect x="15" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="7" width="1" height="1" fill="#10004a" />
                <rect x="4" y="7" width="1" height="1" fill="#1f3473" />
                <rect x="5" y="7" width="4" height="1" fill="#d9fa3e" />
                <rect x="9" y="7" width="5" height="1" fill="#1f3473" />
                <rect x="14" y="7" width="1" height="1" fill="#10004a" />
                <rect x="15" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="8" width="1" height="1" fill="#10004a" />
                <rect x="4" y="8" width="10" height="1" fill="#1f3473" />
                <rect x="14" y="8" width="1" height="1" fill="#10004a" />
                <rect x="15" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="9" width="12" height="1" fill="#10004a" />
                <rect x="15" y="9" width="2" height="1" fill="#f7f6f3" />
                <rect x="0" y="10" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="10" width="1" height="1" fill="#10004a" />
                <rect x="3" y="10" width="12" height="1" fill="#aab3d6" />
                <rect x="15" y="10" width="1" height="1" fill="#10004a" />
                <rect x="16" y="10" width="2" height="1" fill="#f7f6f3" />
                <rect x="0" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="11" width="1" height="1" fill="#10004a" />
                <rect x="2" y="11" width="2" height="1" fill="#aab3d6" />
                <rect x="4" y="11" width="1" height="1" fill="#10004a" />
                <rect x="5" y="11" width="1" height="1" fill="#aab3d6" />
                <rect x="6" y="11" width="1" height="1" fill="#10004a" />
                <rect x="7" y="11" width="1" height="1" fill="#aab3d6" />
                <rect x="8" y="11" width="1" height="1" fill="#10004a" />
                <rect x="9" y="11" width="1" height="1" fill="#aab3d6" />
                <rect x="10" y="11" width="1" height="1" fill="#10004a" />
                <rect x="11" y="11" width="1" height="1" fill="#aab3d6" />
                <rect x="12" y="11" width="1" height="1" fill="#10004a" />
                <rect x="13" y="11" width="3" height="1" fill="#aab3d6" />
                <rect x="16" y="11" width="1" height="1" fill="#10004a" />
                <rect x="17" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="12" width="1" height="1" fill="#10004a" />
                <rect x="2" y="12" width="5" height="1" fill="#aab3d6" />
                <rect x="7" y="12" width="4" height="1" fill="#10004a" />
                <rect x="11" y="12" width="5" height="1" fill="#aab3d6" />
                <rect x="16" y="12" width="1" height="1" fill="#10004a" />
                <rect x="17" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="13" width="16" height="1" fill="#10004a" />
                <rect x="17" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="14" width="18" height="1" fill="#f7f6f3" />
              </svg>
              Code in your browser
            </button>
            <div className="
              grid [grid-template-rows:0fr] [transition:grid-template-rows_0.5s_var(--ease)]
              max-[901px]:[.pa-track_>_.pa_&_p]:[margin-bottom:14px] [&_>_div]:flex [&_>_div]:items-end
              [&_>_div]:[gap:24px] [&_>_div]:[min-height:0] [&_>_div]:overflow-hidden
              [.is-open_&]:[grid-template-rows:1fr] [&_p]:[flex:1] [&_p]:[margin:-6px_0_22px_40px]
              [&_p]:[font-size:16px] [&_p]:[line-height:1.55] [&_p]:[opacity:0.75]
              motion-reduce:[transition:none] [&_p]:[font-family:var(--body)]
            ">
              <div>
                <p className="[margin:1em_0]">
                  Write and run real code in the live editor. Nothing to install, nothing to set up.
                </p>
                <a className="
                  grid [place-items:center] [flex:none] [width:44px] [height:34px] [margin-bottom:24px]
                  [border:1.5px_solid_var(--ink)] [border-radius:999px] [background:#fff]
                  [box-shadow:0_3px_0_var(--ink)]
                  [transition:background-color_0.15s_ease,_translate_0.12s_ease,_box-shadow_0.12s_ease]
                  max-[901px]:[.pa-track_>_.pa_&]:[margin-bottom:14px] hover:[background:var(--lime)]
                  hover:[translate:0_1px] hover:[box-shadow:0_2px_0_var(--ink)] active:[translate:0_3px]
                  active:[box-shadow:0_0_0_var(--ink)] [&_svg]:[width:13px]
                " href={APP_URL} aria-label="Create your path">
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
            <i className="
              absolute [left:0] [bottom:-2px] [width:100%] [height:3px] [border-radius:99px]
              [background:var(--lime)] [box-shadow:0_0_0_1px_var(--ink)] [transform-origin:left]
              [scale:0_1] [.pa.is-scrub_&]:[animation:none]! [.pa.is-scrub_&]:[scale:var(--tp,0)_1]
              [.pa.is-live_.is-open_&]:[animation:ld-pa-timer_var(--step)_linear_both]
            " aria-hidden="true" />
          </li>
          <li>
            <button type="button" aria-expanded="false">
              <svg className="
                [vertical-align:baseline] [display:inline] [width:26px] [height:26px] [flex:none]
                [image-rendering:pixelated]
              " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="3" y="0" width="12" height="1" fill="#f7f6f3" />
                <rect x="1" y="1" width="3" height="1" fill="#f7f6f3" />
                <rect x="4" y="1" width="10" height="1" fill="#10004a" />
                <rect x="14" y="1" width="3" height="1" fill="#f7f6f3" />
                <rect x="0" y="2" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="2" width="3" height="1" fill="#10004a" />
                <rect x="5" y="2" width="8" height="1" fill="#ffd23f" />
                <rect x="13" y="2" width="3" height="1" fill="#10004a" />
                <rect x="16" y="2" width="2" height="1" fill="#f7f6f3" />
                <rect x="0" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="3" width="1" height="1" fill="#10004a" />
                <rect x="2" y="3" width="2" height="1" fill="#ffd23f" />
                <rect x="4" y="3" width="1" height="1" fill="#10004a" />
                <rect x="5" y="3" width="1" height="1" fill="#ffd23f" />
                <rect x="6" y="3" width="1" height="1" fill="#ffffff" />
                <rect x="7" y="3" width="6" height="1" fill="#ffd23f" />
                <rect x="13" y="3" width="1" height="1" fill="#10004a" />
                <rect x="14" y="3" width="2" height="1" fill="#ffd23f" />
                <rect x="16" y="3" width="1" height="1" fill="#10004a" />
                <rect x="17" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="1" height="1" fill="#10004a" />
                <rect x="2" y="4" width="1" height="1" fill="#ffd23f" />
                <rect x="3" y="4" width="2" height="1" fill="#10004a" />
                <rect x="5" y="4" width="1" height="1" fill="#ffd23f" />
                <rect x="6" y="4" width="1" height="1" fill="#ffffff" />
                <rect x="7" y="4" width="6" height="1" fill="#ffd23f" />
                <rect x="13" y="4" width="2" height="1" fill="#10004a" />
                <rect x="15" y="4" width="1" height="1" fill="#ffd23f" />
                <rect x="16" y="4" width="1" height="1" fill="#10004a" />
                <rect x="17" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="1" height="1" fill="#10004a" />
                <rect x="2" y="5" width="2" height="1" fill="#ffd23f" />
                <rect x="4" y="5" width="1" height="1" fill="#10004a" />
                <rect x="5" y="5" width="8" height="1" fill="#ffd23f" />
                <rect x="13" y="5" width="1" height="1" fill="#10004a" />
                <rect x="14" y="5" width="2" height="1" fill="#ffd23f" />
                <rect x="16" y="5" width="1" height="1" fill="#10004a" />
                <rect x="17" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="6" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="6" width="3" height="1" fill="#10004a" />
                <rect x="5" y="6" width="8" height="1" fill="#ffd23f" />
                <rect x="13" y="6" width="3" height="1" fill="#10004a" />
                <rect x="16" y="6" width="2" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="4" height="1" fill="#f7f6f3" />
                <rect x="5" y="7" width="1" height="1" fill="#10004a" />
                <rect x="6" y="7" width="6" height="1" fill="#ffd23f" />
                <rect x="12" y="7" width="1" height="1" fill="#10004a" />
                <rect x="13" y="7" width="4" height="1" fill="#f7f6f3" />
                <rect x="4" y="8" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="8" width="1" height="1" fill="#10004a" />
                <rect x="7" y="8" width="4" height="1" fill="#ffd23f" />
                <rect x="11" y="8" width="1" height="1" fill="#10004a" />
                <rect x="12" y="8" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="9" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="9" width="1" height="1" fill="#10004a" />
                <rect x="8" y="9" width="2" height="1" fill="#ffd23f" />
                <rect x="10" y="9" width="1" height="1" fill="#10004a" />
                <rect x="11" y="9" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="10" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="10" width="1" height="1" fill="#10004a" />
                <rect x="8" y="10" width="2" height="1" fill="#ffd23f" />
                <rect x="10" y="10" width="1" height="1" fill="#10004a" />
                <rect x="11" y="10" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="11" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="11" width="2" height="1" fill="#10004a" />
                <rect x="8" y="11" width="2" height="1" fill="#ffd23f" />
                <rect x="10" y="11" width="2" height="1" fill="#10004a" />
                <rect x="12" y="11" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="12" width="1" height="1" fill="#10004a" />
                <rect x="6" y="12" width="6" height="1" fill="#ffd23f" />
                <rect x="12" y="12" width="1" height="1" fill="#10004a" />
                <rect x="13" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="13" width="8" height="1" fill="#10004a" />
                <rect x="13" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="14" width="10" height="1" fill="#f7f6f3" />
              </svg>
              Tasks that check themselves
            </button>
            <div className="
              grid [grid-template-rows:0fr] [transition:grid-template-rows_0.5s_var(--ease)]
              max-[901px]:[.pa-track_>_.pa_&_p]:[margin-bottom:14px] [&_>_div]:flex [&_>_div]:items-end
              [&_>_div]:[gap:24px] [&_>_div]:[min-height:0] [&_>_div]:overflow-hidden
              [.is-open_&]:[grid-template-rows:1fr] [&_p]:[flex:1] [&_p]:[margin:-6px_0_22px_40px]
              [&_p]:[font-size:16px] [&_p]:[line-height:1.55] [&_p]:[opacity:0.75]
              motion-reduce:[transition:none] [&_p]:[font-family:var(--body)]
            ">
              <div>
                <p className="[margin:1em_0]">
                  Every exercise tells you what to build and ticks off each task the moment your code does it.
                </p>
                <a className="
                  grid [place-items:center] [flex:none] [width:44px] [height:34px] [margin-bottom:24px]
                  [border:1.5px_solid_var(--ink)] [border-radius:999px] [background:#fff]
                  [box-shadow:0_3px_0_var(--ink)]
                  [transition:background-color_0.15s_ease,_translate_0.12s_ease,_box-shadow_0.12s_ease]
                  max-[901px]:[.pa-track_>_.pa_&]:[margin-bottom:14px] hover:[background:var(--lime)]
                  hover:[translate:0_1px] hover:[box-shadow:0_2px_0_var(--ink)] active:[translate:0_3px]
                  active:[box-shadow:0_0_0_var(--ink)] [&_svg]:[width:13px]
                " href={APP_URL} aria-label="Create your path">
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
            <i className="
              absolute [left:0] [bottom:-2px] [width:100%] [height:3px] [border-radius:99px]
              [background:var(--lime)] [box-shadow:0_0_0_1px_var(--ink)] [transform-origin:left]
              [scale:0_1] [.pa.is-scrub_&]:[animation:none]! [.pa.is-scrub_&]:[scale:var(--tp,0)_1]
              [.pa.is-live_.is-open_&]:[animation:ld-pa-timer_var(--step)_linear_both]
            " aria-hidden="true" />
          </li>
          <li>
            <button type="button" aria-expanded="false">
              <svg className="
                [vertical-align:baseline] [display:inline] [width:26px] [height:26px] [flex:none]
                [image-rendering:pixelated]
              " viewBox="0 0 18 16" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="7" y="0" width="4" height="1" fill="#f7f6f3" />
                <rect x="6" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="8" y="1" width="2" height="1" fill="#10004a" />
                <rect x="10" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="2" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="2" width="1" height="1" fill="#10004a" />
                <rect x="8" y="2" width="2" height="1" fill="#ff3b30" />
                <rect x="10" y="2" width="1" height="1" fill="#10004a" />
                <rect x="11" y="2" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="6" y="3" width="1" height="1" fill="#10004a" />
                <rect x="7" y="3" width="4" height="1" fill="#ff3b30" />
                <rect x="11" y="3" width="1" height="1" fill="#10004a" />
                <rect x="12" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="6" y="4" width="1" height="1" fill="#10004a" />
                <rect x="7" y="4" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="4" width="1" height="1" fill="#10004a" />
                <rect x="12" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="6" y="5" width="1" height="1" fill="#10004a" />
                <rect x="7" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="5" width="2" height="1" fill="#253bdf" />
                <rect x="10" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="11" y="5" width="1" height="1" fill="#10004a" />
                <rect x="12" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="6" y="6" width="1" height="1" fill="#10004a" />
                <rect x="7" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="6" width="2" height="1" fill="#253bdf" />
                <rect x="10" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="11" y="6" width="1" height="1" fill="#10004a" />
                <rect x="12" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="7" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="7" width="1" height="1" fill="#10004a" />
                <rect x="7" y="7" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="7" width="1" height="1" fill="#10004a" />
                <rect x="12" y="7" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="8" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="8" width="2" height="1" fill="#10004a" />
                <rect x="7" y="8" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="8" width="2" height="1" fill="#10004a" />
                <rect x="13" y="8" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="9" width="1" height="1" fill="#10004a" />
                <rect x="5" y="9" width="1" height="1" fill="#ff3b30" />
                <rect x="6" y="9" width="1" height="1" fill="#10004a" />
                <rect x="7" y="9" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="9" width="1" height="1" fill="#10004a" />
                <rect x="12" y="9" width="1" height="1" fill="#ff3b30" />
                <rect x="13" y="9" width="1" height="1" fill="#10004a" />
                <rect x="14" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="10" width="1" height="1" fill="#10004a" />
                <rect x="5" y="10" width="1" height="1" fill="#ff3b30" />
                <rect x="6" y="10" width="1" height="1" fill="#10004a" />
                <rect x="7" y="10" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="10" width="1" height="1" fill="#10004a" />
                <rect x="12" y="10" width="1" height="1" fill="#ff3b30" />
                <rect x="13" y="10" width="1" height="1" fill="#10004a" />
                <rect x="14" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="11" width="10" height="1" fill="#10004a" />
                <rect x="14" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="12" width="3" height="1" fill="#f7f6f3" />
                <rect x="6" y="12" width="1" height="1" fill="#10004a" />
                <rect x="7" y="12" width="1" height="1" fill="#ff7b00" />
                <rect x="8" y="12" width="2" height="1" fill="#ffd23f" />
                <rect x="10" y="12" width="1" height="1" fill="#ff7b00" />
                <rect x="11" y="12" width="1" height="1" fill="#10004a" />
                <rect x="12" y="12" width="3" height="1" fill="#f7f6f3" />
                <rect x="5" y="13" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="13" width="1" height="1" fill="#10004a" />
                <rect x="8" y="13" width="2" height="1" fill="#ffd23f" />
                <rect x="10" y="13" width="1" height="1" fill="#10004a" />
                <rect x="11" y="13" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="8" y="14" width="2" height="1" fill="#ff7b00" />
                <rect x="10" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="15" width="4" height="1" fill="#f7f6f3" />
              </svg>
              XP, quests and streaks
            </button>
            <div className="
              grid [grid-template-rows:0fr] [transition:grid-template-rows_0.5s_var(--ease)]
              max-[901px]:[.pa-track_>_.pa_&_p]:[margin-bottom:14px] [&_>_div]:flex [&_>_div]:items-end
              [&_>_div]:[gap:24px] [&_>_div]:[min-height:0] [&_>_div]:overflow-hidden
              [.is-open_&]:[grid-template-rows:1fr] [&_p]:[flex:1] [&_p]:[margin:-6px_0_22px_40px]
              [&_p]:[font-size:16px] [&_p]:[line-height:1.55] [&_p]:[opacity:0.75]
              motion-reduce:[transition:none] [&_p]:[font-family:var(--body)]
            ">
              <div>
                <p className="[margin:1em_0]">
                  Earn XP for every lesson, finish daily quests and keep your streak going.
                </p>
                <a className="
                  grid [place-items:center] [flex:none] [width:44px] [height:34px] [margin-bottom:24px]
                  [border:1.5px_solid_var(--ink)] [border-radius:999px] [background:#fff]
                  [box-shadow:0_3px_0_var(--ink)]
                  [transition:background-color_0.15s_ease,_translate_0.12s_ease,_box-shadow_0.12s_ease]
                  max-[901px]:[.pa-track_>_.pa_&]:[margin-bottom:14px] hover:[background:var(--lime)]
                  hover:[translate:0_1px] hover:[box-shadow:0_2px_0_var(--ink)] active:[translate:0_3px]
                  active:[box-shadow:0_0_0_var(--ink)] [&_svg]:[width:13px]
                " href={APP_URL} aria-label="Create your path">
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
            <i className="
              absolute [left:0] [bottom:-2px] [width:100%] [height:3px] [border-radius:99px]
              [background:var(--lime)] [box-shadow:0_0_0_1px_var(--ink)] [transform-origin:left]
              [scale:0_1] [.pa.is-scrub_&]:[animation:none]! [.pa.is-scrub_&]:[scale:var(--tp,0)_1]
              [.pa.is-live_.is-open_&]:[animation:ld-pa-timer_var(--step)_linear_both]
            " aria-hidden="true" />
          </li>
        </ul>
      </div>
      <div className="
        pa-panel relative [height:clamp(500px,_66vh,_620px)] overflow-hidden
        [border:2px_solid_var(--ink)] [border-radius:clamp(24px,_2.6vw,_38px)]
        [box-shadow:0_6px_0_var(--ink)] isolate [background:var(--lime)]
        max-[901px]:[.pa-track_>_.pa_&]:[flex:1_1_auto]
        max-[901px]:[.pa-track_>_.pa_&]:[height:auto]
        max-[901px]:[.pa-track_>_.pa_&]:[min-height:280px] [.pa.is-flip_&]:[order:-1]
        before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,_rgb(16_0_74_/_0.16)_1px,_transparent_1.5px)_0_0_/_14px_14px]
        max-[901px]:[.pa.is-flip_&]:[order:0] max-[901px]:[height:460px]
      " aria-hidden="true">
        <svg className="
          is-a [vertical-align:baseline] [display:inline] absolute z-[3]
          [width:clamp(62px,_6vw,_92px)] [height:auto] [image-rendering:pixelated]
          [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_0.35))]
          [animation:ld-v6-float_6s_ease-in-out_infinite_alternate] [.pa-track_&.is-b]:[right:1.5%]
          [.pa-track_&.is-b]:[left:auto] [.pa-track_&.is-b]:[top:auto]
          [.pa-track_&.is-b]:[bottom:9%] [.pa-track_&.is-b]:[rotate:6deg]
          max-[901px]:[.pa-track_&.is-b]:hidden [&.is-a]:[top:1.5%] [&.is-a]:[left:1%]
          [&.is-a]:[rotate:-10deg] [&.is-b]:[top:42%] [&.is-b]:[right:2%] [&.is-b]:[rotate:8deg]
          [&.is-b]:[animation-delay:-3s]
        " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="0" width="14" height="1" fill="#f7f6f3" />
          <rect x="2" y="1" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="1" width="12" height="1" fill="#10004a" />
          <rect x="15" y="1" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="2" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="2" width="1" height="1" fill="#10004a" />
          <rect x="4" y="2" width="10" height="1" fill="#1f3473" />
          <rect x="14" y="2" width="1" height="1" fill="#10004a" />
          <rect x="15" y="2" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="3" width="1" height="1" fill="#10004a" />
          <rect x="4" y="3" width="1" height="1" fill="#1f3473" />
          <rect x="5" y="3" width="2" height="1" fill="#d9fa3e" />
          <rect x="7" y="3" width="7" height="1" fill="#1f3473" />
          <rect x="14" y="3" width="1" height="1" fill="#10004a" />
          <rect x="15" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="4" width="1" height="1" fill="#10004a" />
          <rect x="4" y="4" width="3" height="1" fill="#1f3473" />
          <rect x="7" y="4" width="4" height="1" fill="#ffffff" />
          <rect x="11" y="4" width="3" height="1" fill="#1f3473" />
          <rect x="14" y="4" width="1" height="1" fill="#10004a" />
          <rect x="15" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="5" width="1" height="1" fill="#10004a" />
          <rect x="4" y="5" width="1" height="1" fill="#1f3473" />
          <rect x="5" y="5" width="2" height="1" fill="#d9fa3e" />
          <rect x="7" y="5" width="7" height="1" fill="#1f3473" />
          <rect x="14" y="5" width="1" height="1" fill="#10004a" />
          <rect x="15" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="6" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="6" width="1" height="1" fill="#10004a" />
          <rect x="4" y="6" width="3" height="1" fill="#1f3473" />
          <rect x="7" y="6" width="3" height="1" fill="#ffffff" />
          <rect x="10" y="6" width="4" height="1" fill="#1f3473" />
          <rect x="14" y="6" width="1" height="1" fill="#10004a" />
          <rect x="15" y="6" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="7" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="7" width="1" height="1" fill="#10004a" />
          <rect x="4" y="7" width="1" height="1" fill="#1f3473" />
          <rect x="5" y="7" width="4" height="1" fill="#d9fa3e" />
          <rect x="9" y="7" width="5" height="1" fill="#1f3473" />
          <rect x="14" y="7" width="1" height="1" fill="#10004a" />
          <rect x="15" y="7" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="8" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="8" width="1" height="1" fill="#10004a" />
          <rect x="4" y="8" width="10" height="1" fill="#1f3473" />
          <rect x="14" y="8" width="1" height="1" fill="#10004a" />
          <rect x="15" y="8" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="9" width="2" height="1" fill="#f7f6f3" />
          <rect x="3" y="9" width="12" height="1" fill="#10004a" />
          <rect x="15" y="9" width="2" height="1" fill="#f7f6f3" />
          <rect x="0" y="10" width="2" height="1" fill="#f7f6f3" />
          <rect x="2" y="10" width="1" height="1" fill="#10004a" />
          <rect x="3" y="10" width="12" height="1" fill="#aab3d6" />
          <rect x="15" y="10" width="1" height="1" fill="#10004a" />
          <rect x="16" y="10" width="2" height="1" fill="#f7f6f3" />
          <rect x="0" y="11" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="11" width="1" height="1" fill="#10004a" />
          <rect x="2" y="11" width="2" height="1" fill="#aab3d6" />
          <rect x="4" y="11" width="1" height="1" fill="#10004a" />
          <rect x="5" y="11" width="1" height="1" fill="#aab3d6" />
          <rect x="6" y="11" width="1" height="1" fill="#10004a" />
          <rect x="7" y="11" width="1" height="1" fill="#aab3d6" />
          <rect x="8" y="11" width="1" height="1" fill="#10004a" />
          <rect x="9" y="11" width="1" height="1" fill="#aab3d6" />
          <rect x="10" y="11" width="1" height="1" fill="#10004a" />
          <rect x="11" y="11" width="1" height="1" fill="#aab3d6" />
          <rect x="12" y="11" width="1" height="1" fill="#10004a" />
          <rect x="13" y="11" width="3" height="1" fill="#aab3d6" />
          <rect x="16" y="11" width="1" height="1" fill="#10004a" />
          <rect x="17" y="11" width="1" height="1" fill="#f7f6f3" />
          <rect x="0" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="12" width="1" height="1" fill="#10004a" />
          <rect x="2" y="12" width="5" height="1" fill="#aab3d6" />
          <rect x="7" y="12" width="4" height="1" fill="#10004a" />
          <rect x="11" y="12" width="5" height="1" fill="#aab3d6" />
          <rect x="16" y="12" width="1" height="1" fill="#10004a" />
          <rect x="17" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="0" y="13" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="13" width="16" height="1" fill="#10004a" />
          <rect x="17" y="13" width="1" height="1" fill="#f7f6f3" />
          <rect x="0" y="14" width="18" height="1" fill="#f7f6f3" />
        </svg>
        <svg className="
          is-b [vertical-align:baseline] [display:inline] absolute z-[3]
          [width:clamp(62px,_6vw,_92px)] [height:auto] [image-rendering:pixelated]
          [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_0.35))]
          [animation:ld-v6-float_6s_ease-in-out_infinite_alternate] [.pa-track_&.is-b]:[right:1.5%]
          [.pa-track_&.is-b]:[left:auto] [.pa-track_&.is-b]:[top:auto]
          [.pa-track_&.is-b]:[bottom:9%] [.pa-track_&.is-b]:[rotate:6deg]
          max-[901px]:[.pa-track_&.is-b]:hidden [&.is-a]:[top:1.5%] [&.is-a]:[left:1%]
          [&.is-a]:[rotate:-10deg] [&.is-b]:[top:42%] [&.is-b]:[right:2%] [&.is-b]:[rotate:8deg]
          [&.is-b]:[animation-delay:-3s]
        " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="0" width="12" height="1" fill="#f7f6f3" />
          <rect x="1" y="1" width="3" height="1" fill="#f7f6f3" />
          <rect x="4" y="1" width="10" height="1" fill="#10004a" />
          <rect x="14" y="1" width="3" height="1" fill="#f7f6f3" />
          <rect x="0" y="2" width="2" height="1" fill="#f7f6f3" />
          <rect x="2" y="2" width="3" height="1" fill="#10004a" />
          <rect x="5" y="2" width="8" height="1" fill="#ffd23f" />
          <rect x="13" y="2" width="3" height="1" fill="#10004a" />
          <rect x="16" y="2" width="2" height="1" fill="#f7f6f3" />
          <rect x="0" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="3" width="1" height="1" fill="#10004a" />
          <rect x="2" y="3" width="2" height="1" fill="#ffd23f" />
          <rect x="4" y="3" width="1" height="1" fill="#10004a" />
          <rect x="5" y="3" width="1" height="1" fill="#ffd23f" />
          <rect x="6" y="3" width="1" height="1" fill="#ffffff" />
          <rect x="7" y="3" width="6" height="1" fill="#ffd23f" />
          <rect x="13" y="3" width="1" height="1" fill="#10004a" />
          <rect x="14" y="3" width="2" height="1" fill="#ffd23f" />
          <rect x="16" y="3" width="1" height="1" fill="#10004a" />
          <rect x="17" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="0" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="4" width="1" height="1" fill="#10004a" />
          <rect x="2" y="4" width="1" height="1" fill="#ffd23f" />
          <rect x="3" y="4" width="2" height="1" fill="#10004a" />
          <rect x="5" y="4" width="1" height="1" fill="#ffd23f" />
          <rect x="6" y="4" width="1" height="1" fill="#ffffff" />
          <rect x="7" y="4" width="6" height="1" fill="#ffd23f" />
          <rect x="13" y="4" width="2" height="1" fill="#10004a" />
          <rect x="15" y="4" width="1" height="1" fill="#ffd23f" />
          <rect x="16" y="4" width="1" height="1" fill="#10004a" />
          <rect x="17" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="0" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="5" width="1" height="1" fill="#10004a" />
          <rect x="2" y="5" width="2" height="1" fill="#ffd23f" />
          <rect x="4" y="5" width="1" height="1" fill="#10004a" />
          <rect x="5" y="5" width="8" height="1" fill="#ffd23f" />
          <rect x="13" y="5" width="1" height="1" fill="#10004a" />
          <rect x="14" y="5" width="2" height="1" fill="#ffd23f" />
          <rect x="16" y="5" width="1" height="1" fill="#10004a" />
          <rect x="17" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="0" y="6" width="2" height="1" fill="#f7f6f3" />
          <rect x="2" y="6" width="3" height="1" fill="#10004a" />
          <rect x="5" y="6" width="8" height="1" fill="#ffd23f" />
          <rect x="13" y="6" width="3" height="1" fill="#10004a" />
          <rect x="16" y="6" width="2" height="1" fill="#f7f6f3" />
          <rect x="1" y="7" width="4" height="1" fill="#f7f6f3" />
          <rect x="5" y="7" width="1" height="1" fill="#10004a" />
          <rect x="6" y="7" width="6" height="1" fill="#ffd23f" />
          <rect x="12" y="7" width="1" height="1" fill="#10004a" />
          <rect x="13" y="7" width="4" height="1" fill="#f7f6f3" />
          <rect x="4" y="8" width="2" height="1" fill="#f7f6f3" />
          <rect x="6" y="8" width="1" height="1" fill="#10004a" />
          <rect x="7" y="8" width="4" height="1" fill="#ffd23f" />
          <rect x="11" y="8" width="1" height="1" fill="#10004a" />
          <rect x="12" y="8" width="2" height="1" fill="#f7f6f3" />
          <rect x="5" y="9" width="2" height="1" fill="#f7f6f3" />
          <rect x="7" y="9" width="1" height="1" fill="#10004a" />
          <rect x="8" y="9" width="2" height="1" fill="#ffd23f" />
          <rect x="10" y="9" width="1" height="1" fill="#10004a" />
          <rect x="11" y="9" width="2" height="1" fill="#f7f6f3" />
          <rect x="5" y="10" width="2" height="1" fill="#f7f6f3" />
          <rect x="7" y="10" width="1" height="1" fill="#10004a" />
          <rect x="8" y="10" width="2" height="1" fill="#ffd23f" />
          <rect x="10" y="10" width="1" height="1" fill="#10004a" />
          <rect x="11" y="10" width="2" height="1" fill="#f7f6f3" />
          <rect x="4" y="11" width="2" height="1" fill="#f7f6f3" />
          <rect x="6" y="11" width="2" height="1" fill="#10004a" />
          <rect x="8" y="11" width="2" height="1" fill="#ffd23f" />
          <rect x="10" y="11" width="2" height="1" fill="#10004a" />
          <rect x="12" y="11" width="2" height="1" fill="#f7f6f3" />
          <rect x="4" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="5" y="12" width="1" height="1" fill="#10004a" />
          <rect x="6" y="12" width="6" height="1" fill="#ffd23f" />
          <rect x="12" y="12" width="1" height="1" fill="#10004a" />
          <rect x="13" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="4" y="13" width="1" height="1" fill="#f7f6f3" />
          <rect x="5" y="13" width="8" height="1" fill="#10004a" />
          <rect x="13" y="13" width="1" height="1" fill="#f7f6f3" />
          <rect x="4" y="14" width="10" height="1" fill="#f7f6f3" />
        </svg>
        <div className="
          pa-ui is-on absolute [top:11%] [left:50%] [width:min(84%,_480px)] [translate:-50%_0]
          [opacity:0] pointer-events-none [&.is-on]:[opacity:1]
          [&.is-on]:[animation:ld-pa-in_0.7s_var(--ease)_both] max-[901px]:[width:min(90%,_440px)]
          max-[901px]:[top:8%]
        ">
          <div className="
            pc-editor relative grid [min-height:560px] [align-content:start]
            [border:2px_solid_var(--ink)] [border-radius:20px] [background:#fff]
            [box-shadow:0_6px_0_var(--ink)] [color:#1a1a1a]
            [font-family:var(--font-rubik),_system-ui,_sans-serif] [font-size:15px] text-left [gap:0]
            [padding:0] overflow-hidden [&.pc-walk]:[height:var(--ch,520px)]
            [&.pc-walk]:[min-height:0] [&.pc-walk]:[padding:0] [&.pc-walk]:[background:#f7f6f3]
            [&.pc-walk]:overflow-hidden [&_*]:[font-family:inherit]
            [&_code]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_pre]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_kbd]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_p_code]:[padding:1px_5px] [&_p_code]:[border:1px_solid_#e3e3e1]
            [&_p_code]:[border-radius:5px] [&_p_code]:[background:#f6f6f4] [&_p_code]:[color:#2f4bc9]
            [&_p_code]:[font-size:0.88em] [&_span_code]:[padding:1px_5px]
            [&_span_code]:[border:1px_solid_#e3e3e1] [&_span_code]:[border-radius:5px]
            [&_span_code]:[background:#f6f6f4] [&_span_code]:[color:#2f4bc9]
            [&_span_code]:[font-size:0.88em] [&_pre]:grid [&_pre]:[margin:0]
            [&_pre]:[padding:16px_18px] [&_pre]:[font-size:13.5px] [&_pre]:[line-height:1.85]
            [&_pre]:[white-space:pre] [&_pre]:overflow-hidden [&_code]:flex
            max-[901px]:[min-height:480px] max-[901px]:[padding:18px] max-[901px]:[font-size:14px]
          ">
            <div className="
              flex justify-between [padding:12px_18px] [border-bottom:1px_solid_#ededeb]
              [background:#fafaf8] [font-size:13px] [font-weight:600] [&_em]:[color:#8a8a88]
              [&_em]:[font-style:normal] [&_em]:[font-weight:500]
            ">
              <span>yearly_hours.py</span>
              <em>Python</em>
            </div>
            <pre>
              <code>
                <span className="[.pc-editor_&]:[width:26px] [.pc-editor_&]:[flex:none] [.pc-editor_&]:[color:#b5b5b3]">{"1"}</span>
                {"hours_per_week = "}
                <span className="[color:#1a7f45]">{"40"}</span>
              </code>
              <code>
                <span className="[.pc-editor_&]:[width:26px] [.pc-editor_&]:[flex:none] [.pc-editor_&]:[color:#b5b5b3]">{"2"}</span>
                {"weeks_per_year = "}
                <span className="[color:#1a7f45]">{"52"}</span>
              </code>
              <code>
                <span className="[.pc-editor_&]:[width:26px] [.pc-editor_&]:[flex:none] [.pc-editor_&]:[color:#b5b5b3]">{"3"}</span>
              </code>
              <code>
                <span className="[.pc-editor_&]:[width:26px] [.pc-editor_&]:[flex:none] [.pc-editor_&]:[color:#b5b5b3]">{"4"}</span>
                <span className="[color:#5f8a45] italic">{"# Calculate and print the yearly total"}</span>
              </code>
              <code>
                <span className="[.pc-editor_&]:[width:26px] [.pc-editor_&]:[flex:none] [.pc-editor_&]:[color:#b5b5b3]">{"5"}</span>
                <span className="
                  inline-block [width:0] overflow-hidden [vertical-align:bottom]
                  [.pa-ui.is-on_&]:[animation:ld-pc-type_1.1s_steps(46,_end)_0.5s_both]
                  [.pa-ui.is-on_&.is-2]:[animation:ld-pc-type_0.55s_steps(19,_end)_1.75s_both]
                  motion-reduce:[width:auto]
                ">{"yearly_total = hours_per_week * weeks_per_year"}</span>
              </code>
              <code>
                <span className="[.pc-editor_&]:[width:26px] [.pc-editor_&]:[flex:none] [.pc-editor_&]:[color:#b5b5b3]">{"6"}</span>
                <span className="
                  is-2 inline-block [width:0] overflow-hidden [vertical-align:bottom]
                  [.pa-ui.is-on_&]:[animation:ld-pc-type_1.1s_steps(46,_end)_0.5s_both]
                  [.pa-ui.is-on_&.is-2]:[animation:ld-pc-type_0.55s_steps(19,_end)_1.75s_both]
                  motion-reduce:[width:auto]
                ">
                  <span className="[color:#3b5bdb]">{"print"}</span>
                  {"(yearly_total)"}
                </span>
              </code>
            </pre>
            <div className="
              flex items-center [gap:10px] [padding:12px_18px] [border-top:1px_solid_#ededeb]
              [background:#fafaf8] [&_kbd]:[padding:3px_7px] [&_kbd]:[border-radius:6px]
              [&_kbd]:[background:#ececea] [&_kbd]:[font-size:11px]
            ">
              <span className="
                [padding:8px_14px] [border-radius:9px] [background:#22c55e] [color:#fff] [font-size:14px]
                [font-weight:600]
              ">▶ Run</span>
              <kbd>Ctrl Enter</kbd>
            </div>
            <div className="
              grid [gap:8px] [padding:14px_18px_22px] [&_span]:[font-size:13px]
              [&_span]:[font-weight:600] [&_code]:[font-size:15px] [&_code]:[opacity:0]
              [.pa-ui.is-on_&_code]:[animation:ld-pc-show_0.3s_ease_3.4s_both]
              motion-reduce:[&_code]:[opacity:1]
            ">
              <span>Output</span>
              <code>2080</code>
            </div>
            <svg className="
              [vertical-align:baseline] [display:inline] absolute [left:var(--x)] [top:var(--y)] z-[2]
              [width:26px] [height:26px] [opacity:0] pointer-events-none
              [.pa-ui.is-on_&]:[animation:ld-pc-cursor_1.2s_cubic-bezier(0.5,_0,_0.2,_1)_var(--d)_both]
            " viewBox="0 0 24 24" aria-hidden="true" style={{ "--x": "12%", "--y": "45%", "--d": "2.6s" } as CSSProperties}>
              <path d="M4 2.5l15 9.2-6.6 1.5 3.7 6.9-2.6 1.4-3.7-6.9L5 19.3z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="
          pa-ui absolute [top:11%] [left:50%] [width:min(84%,_480px)] [translate:-50%_0] [opacity:0]
          pointer-events-none [&.is-on]:[opacity:1]
          [&.is-on]:[animation:ld-pa-in_0.7s_var(--ease)_both] max-[901px]:[width:min(90%,_440px)]
          max-[901px]:[top:8%]
        ">
          <div className="
            relative grid [gap:12px] [min-height:560px] [align-content:start] [padding:22px]
            [border:2px_solid_var(--ink)] [border-radius:20px] [background:#fff]
            [box-shadow:0_6px_0_var(--ink)] [color:#1a1a1a]
            [font-family:var(--font-rubik),_system-ui,_sans-serif] [font-size:15px] text-left
            [&.pc-walk]:[height:var(--ch,520px)] [&.pc-walk]:[min-height:0] [&.pc-walk]:[padding:0]
            [&.pc-walk]:[background:#f7f6f3] [&.pc-walk]:overflow-hidden [&_*]:[font-family:inherit]
            [&_code]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_pre]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_kbd]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_p_code]:[padding:1px_5px] [&_p_code]:[border:1px_solid_#e3e3e1]
            [&_p_code]:[border-radius:5px] [&_p_code]:[background:#f6f6f4] [&_p_code]:[color:#2f4bc9]
            [&_p_code]:[font-size:0.88em] [&_span_code]:[padding:1px_5px]
            [&_span_code]:[border:1px_solid_#e3e3e1] [&_span_code]:[border-radius:5px]
            [&_span_code]:[background:#f6f6f4] [&_span_code]:[color:#2f4bc9]
            [&_span_code]:[font-size:0.88em] max-[901px]:[min-height:480px] max-[901px]:[padding:18px]
            max-[901px]:[font-size:14px]
          ">
            <span className="[color:#3b74f0] [font-size:12px] [font-weight:600] [letter-spacing:0.04em] uppercase">Your tasks</span>
            <b className="[font-size:19px] [font-weight:700] [line-height:1.25]">Build the yearly-hours program</b>
            <div className="
              pc-tasks grid [gap:7px] [margin:0] [padding:0] [list-style:none] [&_span]:flex
              [&_span]:[gap:12px] [&_span]:[padding:13px_14px] [&_span]:[border:1px_solid_#ececea]
              [&_span]:[border-radius:12px] [&_span]:[line-height:1.45] [&_i]:grid
              [&_i]:[place-items:center] [&_i]:[flex:none] [&_i]:[width:22px] [&_i]:[height:22px]
              [&_i]:[border:2px_solid_#d6d6d4] [&_i]:[border-radius:50%] [&_i]:[color:transparent]
              [&_i]:[font-size:12px] [&_i]:[font-style:normal] [&_i]:[font-weight:800]
              [.pa-ui.is-on_&_i]:[animation:ld-pc-tick_0.3s_ease_calc(0.8s_+_var(--i)_*_0.7s)_both]
              [.pa-ui.is-on_&_b]:[animation:ld-pc-green_0.3s_ease_calc(0.8s_+_var(--i)_*_0.7s)_both]
            ">
              <span style={{ "--i": "0" } as CSSProperties}>
                <i>✓</i>
                <b>Calculate the yearly total.</b>
                {" Multiply the two variables and save the result."}
              </span>
              <span style={{ "--i": "1" } as CSSProperties}>
                <i>✓</i>
                <b>Print the result.</b>
                {" Use print() with the variable you created."}
              </span>
            </div>
            <div className="
              flex items-center justify-between
              [.pa-ui.is-on_&]:[animation:ld-pc-rise_0.45s_var(--ease)_2.3s_both]
            ">
              <span className="
                is-green [padding:4px_10px] [border-radius:999px] [background:#eef2ff] [color:#2f4bc9]
                [font-size:12px] [font-weight:600] [&.is-amber]:[background:#fff4d6]
                [&.is-amber]:[color:#a06b00] [&.is-green]:[background:#e8f6ee]
                [&.is-green]:[color:#1a7f45]
              ">All tasks passed</span>
              <span className="
                [padding:10px_14px] [border-radius:11px] [background:#3b74f0] [box-shadow:0_3px_0_#2552c4]
                [color:#fff] [font-size:14px] [font-weight:600]
              ">Continue lesson →</span>
            </div>
            <div className="
              is-win flex items-center [gap:12px] [margin-top:4px] [&.is-win_img]:[width:58px]
              [&.is-win_img]:[height:auto] [&_img]:[width:42px] [&_span]:[padding:11px_14px]
              [&_span]:[border:1px_solid_#bfe6f0] [&_span]:[border-radius:14px]
              [&_span]:[background:#f1fbfd] [&_span]:[font-weight:500]
              [&.is-win_span]:[border-color:#b5e2c6] [&.is-win_span]:[background:#e9f7ef]
              [.pa-ui.is-on_&]:[animation:ld-pc-rise_0.45s_var(--ease)_1.8s_both]
              [.pa-ui.is-on_.pc-tasks_~_&]:[animation:ld-pc-rise_0.45s_var(--ease)_2.3s_both]
            ">
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/df12366e37b2922661f89dbdd9d7690f.webp" data-delay="2300" data-replay="/landing/df12366e37b2922661f89dbdd9d7690f.webp" />
              <span>That’s it. It runs and every task checks out. Nice work.</span>
            </div>
          </div>
        </div>
        <div className="
          pa-ui absolute [top:11%] [left:50%] [width:min(84%,_480px)] [translate:-50%_0] [opacity:0]
          pointer-events-none [&.is-on]:[opacity:1]
          [&.is-on]:[animation:ld-pa-in_0.7s_var(--ease)_both] max-[901px]:[width:min(90%,_440px)]
          max-[901px]:[top:8%]
        ">
          <div className="
            relative grid [gap:12px] [min-height:560px] [align-content:start] [padding:22px]
            [border:2px_solid_var(--ink)] [border-radius:20px] [background:#fff]
            [box-shadow:0_6px_0_var(--ink)] [color:#1a1a1a]
            [font-family:var(--font-rubik),_system-ui,_sans-serif] [font-size:15px] text-center
            [justify-items:center] [&.pc-walk]:[height:var(--ch,520px)] [&.pc-walk]:[min-height:0]
            [&.pc-walk]:[padding:0] [&.pc-walk]:[background:#f7f6f3] [&.pc-walk]:overflow-hidden
            [&_*]:[font-family:inherit]
            [&_code]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_pre]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_kbd]:[font-family:var(--font-jetbrains-mono),_ui-monospace,_monospace]
            [&_p_code]:[padding:1px_5px] [&_p_code]:[border:1px_solid_#e3e3e1]
            [&_p_code]:[border-radius:5px] [&_p_code]:[background:#f6f6f4] [&_p_code]:[color:#2f4bc9]
            [&_p_code]:[font-size:0.88em] [&_span_code]:[padding:1px_5px]
            [&_span_code]:[border:1px_solid_#e3e3e1] [&_span_code]:[border-radius:5px]
            [&_span_code]:[background:#f6f6f4] [&_span_code]:[color:#2f4bc9]
            [&_span_code]:[font-size:0.88em] max-[901px]:[min-height:480px] max-[901px]:[padding:18px]
            max-[901px]:[font-size:14px]
          ">
            <img className="
              [max-width:none] [vertical-align:baseline] [display:inline] [height:auto] [width:96px]
              [.pa-ui.is-on_&]:[animation:ld-pc-pop_0.6s_cubic-bezier(0.3,_1.4,_0.5,_1)_0.2s_both]
            " alt="" src="/landing/df12366e37b2922661f89dbdd9d7690f.webp" data-replay="/landing/df12366e37b2922661f89dbdd9d7690f.webp" />
            <span className="[color:#3b74f0] [font-size:12px] [font-weight:600] [letter-spacing:0.04em] uppercase">Lesson complete</span>
            <b className="[font-size:19px] [font-weight:700] [line-height:1.25]">You built something real with Python.</b>
            <div className="
              grid [grid-template-columns:repeat(3,_1fr)] [gap:10px] [width:100%] [margin-top:6px]
              [&_span]:grid [&_span]:[padding:0_3px_3px] [&_span]:[border-radius:14px]
              [&_span]:[background:rgb(var(--tone))] [&_em]:[padding:5px_0] [&_em]:[font-size:12px]
              [&_em]:[font-style:normal] [&_em]:[font-weight:700] [&_b]:[padding:12px_4px]
              [&_b]:[border-radius:11px] [&_b]:[background:#fff] [&_b]:[color:rgb(var(--tone))]
              [&_b]:[font-size:21px]
              [.pa-ui.is-on_&_span]:[animation:ld-pc-pop_0.5s_cubic-bezier(0.3,_1.4,_0.5,_1)_calc(0.6s_+_var(--i)_*_0.15s)_both]
            ">
              <span style={{ "--tone": "245 180 0", "--i": "0" } as CSSProperties}>
                <em>Total XP</em>
                <b>+25</b>
              </span>
              <span style={{ "--tone": "34 197 94", "--i": "1" } as CSSProperties}>
                <em>Perfect</em>
                <b>100%</b>
              </span>
              <span style={{ "--tone": "59 130 246", "--i": "2" } as CSSProperties}>
                <em>Speedy</em>
                <b>0:43</b>
              </span>
            </div>
            <div className="
              grid [gap:8px] [width:100%] text-left [&_>_span]:flex [&_>_span]:items-center
              [&_>_span]:[gap:12px] [&_>_span]:[padding:11px_13px] [&_>_span]:[border:1px_solid_#ededed]
              [&_>_span]:[border-radius:12px] [&_>_span]:[background:#fcfcfc] [&_img]:[width:28px]
              [&_>_span_>_span]:[flex:1] [&_>_span_>_span]:grid [&_>_span_>_span]:[gap:6px]
              [&_>_span_>_span]:[font-size:14px] [&_i]:[height:7px] [&_i]:overflow-hidden
              [&_i]:[border-radius:99px] [&_i]:[background:#ececec] [&_s]:block
              [&_s]:[width:calc(var(--w)_*_100%)] [&_s]:[height:100%] [&_s]:[border-radius:inherit]
              [&_s]:[background:#22c55e] [&_s]:[transform-origin:left]
              [.pa-ui.is-on_&_s]:[animation:ld-pc-fill_0.9s_var(--ease)_calc(1.4s_+_var(--i)_*_0.15s)_both]
              [&_em]:[color:#c28a00] [&_em]:[font-style:normal] [&_em]:[font-weight:600]
            ">
              <span style={{ "--w": "1", "--i": "0" } as CSSProperties}>
                <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/5845be3246fc26bea7578bc9151e2211.webp" />
                <span>
                  <b>Earn 50 XP</b>
                  <i>
                    <s />
                  </i>
                </span>
                <em>50/50</em>
              </span>
              <span style={{ "--w": "1", "--i": "1" } as CSSProperties}>
                <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/4110f3bd3ff18eaa0b657a0df9552186.webp" />
                <span>
                  <b>Finish a lesson</b>
                  <i>
                    <s />
                  </i>
                </span>
                <em>1/1</em>
              </span>
              <span style={{ "--w": "0", "--i": "2" } as CSSProperties}>
                <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/a6691cf0cc6432128a51854709ffb65c.webp" />
                <span>
                  <b>Warm up or practice</b>
                  <i>
                    <s />
                  </i>
                </span>
                <em>0/1</em>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
