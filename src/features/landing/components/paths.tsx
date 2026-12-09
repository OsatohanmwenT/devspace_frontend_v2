import { APP_URL } from "~/config/landing";
import type { CSSProperties } from "react";

/* Paths, pinned: the section holds while you scroll. First the path walks up through the card, then the other two features take their turn. Behaviour: behaviors.ts (tour). */

export default function Paths() {
  return (
    <div className="pa-track relative [height:340vh] motion-reduce:[height:auto]">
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
      " aria-labelledby="pa-paths" style={{ "--step": "6500ms" } as CSSProperties}>
        <div className="">
          <span className="
            inline-flex items-center [gap:9px] [font-size:16px] [font-weight:600]
            [&_em]:[padding:3px_9px] [&_em]:[border-radius:999px] [&_em]:[background:var(--lime)]
            [&_em]:[font-size:12px] [&_em]:[font-style:normal] [&_em]:[font-weight:700]
          ">
            <svg className="
              [vertical-align:baseline] [display:inline] [width:26px] [height:26px]
              [image-rendering:pixelated]
            " viewBox="0 0 18 17" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="5" y="0" width="8" height="1" fill="#f7f6f3" />
              <rect x="3" y="1" width="3" height="1" fill="#f7f6f3" />
              <rect x="6" y="1" width="6" height="1" fill="#10004a" />
              <rect x="12" y="1" width="3" height="1" fill="#f7f6f3" />
              <rect x="2" y="2" width="2" height="1" fill="#f7f6f3" />
              <rect x="4" y="2" width="2" height="1" fill="#10004a" />
              <rect x="6" y="2" width="6" height="1" fill="#ffffff" />
              <rect x="12" y="2" width="2" height="1" fill="#10004a" />
              <rect x="14" y="2" width="2" height="1" fill="#f7f6f3" />
              <rect x="1" y="3" width="2" height="1" fill="#f7f6f3" />
              <rect x="3" y="3" width="1" height="1" fill="#10004a" />
              <rect x="4" y="3" width="2" height="1" fill="#ffffff" />
              <rect x="6" y="3" width="6" height="1" fill="#d6e4fb" />
              <rect x="12" y="3" width="2" height="1" fill="#ffffff" />
              <rect x="14" y="3" width="1" height="1" fill="#10004a" />
              <rect x="15" y="3" width="2" height="1" fill="#f7f6f3" />
              <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
              <rect x="2" y="4" width="1" height="1" fill="#10004a" />
              <rect x="3" y="4" width="1" height="1" fill="#ffffff" />
              <rect x="4" y="4" width="8" height="1" fill="#d6e4fb" />
              <rect x="12" y="4" width="2" height="1" fill="#ff7b00" />
              <rect x="14" y="4" width="1" height="1" fill="#ffffff" />
              <rect x="15" y="4" width="1" height="1" fill="#10004a" />
              <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
              <rect x="0" y="5" width="2" height="1" fill="#f7f6f3" />
              <rect x="2" y="5" width="1" height="1" fill="#10004a" />
              <rect x="3" y="5" width="1" height="1" fill="#ffffff" />
              <rect x="4" y="5" width="7" height="1" fill="#d6e4fb" />
              <rect x="11" y="5" width="3" height="1" fill="#ff7b00" />
              <rect x="14" y="5" width="1" height="1" fill="#d6e4fb" />
              <rect x="15" y="5" width="1" height="1" fill="#10004a" />
              <rect x="16" y="5" width="2" height="1" fill="#f7f6f3" />
              <rect x="0" y="6" width="1" height="1" fill="#f7f6f3" />
              <rect x="1" y="6" width="1" height="1" fill="#10004a" />
              <rect x="2" y="6" width="1" height="1" fill="#ffffff" />
              <rect x="3" y="6" width="7" height="1" fill="#d6e4fb" />
              <rect x="10" y="6" width="3" height="1" fill="#ff7b00" />
              <rect x="13" y="6" width="3" height="1" fill="#d6e4fb" />
              <rect x="16" y="6" width="1" height="1" fill="#10004a" />
              <rect x="17" y="6" width="1" height="1" fill="#f7f6f3" />
              <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
              <rect x="1" y="7" width="1" height="1" fill="#10004a" />
              <rect x="2" y="7" width="1" height="1" fill="#ffffff" />
              <rect x="3" y="7" width="6" height="1" fill="#d6e4fb" />
              <rect x="9" y="7" width="1" height="1" fill="#ffffff" />
              <rect x="10" y="7" width="2" height="1" fill="#ff7b00" />
              <rect x="12" y="7" width="4" height="1" fill="#d6e4fb" />
              <rect x="16" y="7" width="1" height="1" fill="#10004a" />
              <rect x="17" y="7" width="1" height="1" fill="#f7f6f3" />
              <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
              <rect x="1" y="8" width="1" height="1" fill="#10004a" />
              <rect x="2" y="8" width="1" height="1" fill="#ffffff" />
              <rect x="3" y="8" width="5" height="1" fill="#d6e4fb" />
              <rect x="8" y="8" width="1" height="1" fill="#10004a" />
              <rect x="9" y="8" width="2" height="1" fill="#ffffff" />
              <rect x="11" y="8" width="5" height="1" fill="#d6e4fb" />
              <rect x="16" y="8" width="1" height="1" fill="#10004a" />
              <rect x="17" y="8" width="1" height="1" fill="#f7f6f3" />
              <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
              <rect x="1" y="9" width="1" height="1" fill="#10004a" />
              <rect x="2" y="9" width="1" height="1" fill="#ffffff" />
              <rect x="3" y="9" width="4" height="1" fill="#d6e4fb" />
              <rect x="7" y="9" width="2" height="1" fill="#10004a" />
              <rect x="9" y="9" width="1" height="1" fill="#ffffff" />
              <rect x="10" y="9" width="6" height="1" fill="#d6e4fb" />
              <rect x="16" y="9" width="1" height="1" fill="#10004a" />
              <rect x="17" y="9" width="1" height="1" fill="#f7f6f3" />
              <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
              <rect x="1" y="10" width="1" height="1" fill="#10004a" />
              <rect x="2" y="10" width="1" height="1" fill="#ffffff" />
              <rect x="3" y="10" width="3" height="1" fill="#d6e4fb" />
              <rect x="6" y="10" width="3" height="1" fill="#10004a" />
              <rect x="9" y="10" width="7" height="1" fill="#d6e4fb" />
              <rect x="16" y="10" width="1" height="1" fill="#10004a" />
              <rect x="17" y="10" width="1" height="1" fill="#f7f6f3" />
              <rect x="0" y="11" width="2" height="1" fill="#f7f6f3" />
              <rect x="2" y="11" width="1" height="1" fill="#10004a" />
              <rect x="3" y="11" width="1" height="1" fill="#ffffff" />
              <rect x="4" y="11" width="1" height="1" fill="#d6e4fb" />
              <rect x="5" y="11" width="3" height="1" fill="#10004a" />
              <rect x="8" y="11" width="6" height="1" fill="#d6e4fb" />
              <rect x="14" y="11" width="1" height="1" fill="#ffffff" />
              <rect x="15" y="11" width="1" height="1" fill="#10004a" />
              <rect x="16" y="11" width="2" height="1" fill="#f7f6f3" />
              <rect x="1" y="12" width="1" height="1" fill="#f7f6f3" />
              <rect x="2" y="12" width="1" height="1" fill="#10004a" />
              <rect x="3" y="12" width="1" height="1" fill="#ffffff" />
              <rect x="4" y="12" width="1" height="1" fill="#d6e4fb" />
              <rect x="5" y="12" width="2" height="1" fill="#10004a" />
              <rect x="7" y="12" width="7" height="1" fill="#d6e4fb" />
              <rect x="14" y="12" width="1" height="1" fill="#ffffff" />
              <rect x="15" y="12" width="1" height="1" fill="#10004a" />
              <rect x="16" y="12" width="1" height="1" fill="#f7f6f3" />
              <rect x="1" y="13" width="2" height="1" fill="#f7f6f3" />
              <rect x="3" y="13" width="1" height="1" fill="#10004a" />
              <rect x="4" y="13" width="2" height="1" fill="#ffffff" />
              <rect x="6" y="13" width="6" height="1" fill="#d6e4fb" />
              <rect x="12" y="13" width="2" height="1" fill="#ffffff" />
              <rect x="14" y="13" width="1" height="1" fill="#10004a" />
              <rect x="15" y="13" width="2" height="1" fill="#f7f6f3" />
              <rect x="2" y="14" width="2" height="1" fill="#f7f6f3" />
              <rect x="4" y="14" width="2" height="1" fill="#10004a" />
              <rect x="6" y="14" width="6" height="1" fill="#ffffff" />
              <rect x="12" y="14" width="2" height="1" fill="#10004a" />
              <rect x="14" y="14" width="2" height="1" fill="#f7f6f3" />
              <rect x="3" y="15" width="3" height="1" fill="#f7f6f3" />
              <rect x="6" y="15" width="6" height="1" fill="#10004a" />
              <rect x="12" y="15" width="3" height="1" fill="#f7f6f3" />
              <rect x="5" y="16" width="8" height="1" fill="#f7f6f3" />
            </svg>
            Paths
          </span>
          <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]" id="pa-paths">A path built around where you’re going</h2>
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
                " viewBox="0 0 18 17" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="5" y="0" width="8" height="1" fill="#f7f6f3" />
                  <rect x="3" y="1" width="3" height="1" fill="#f7f6f3" />
                  <rect x="6" y="1" width="6" height="1" fill="#10004a" />
                  <rect x="12" y="1" width="3" height="1" fill="#f7f6f3" />
                  <rect x="2" y="2" width="2" height="1" fill="#f7f6f3" />
                  <rect x="4" y="2" width="2" height="1" fill="#10004a" />
                  <rect x="6" y="2" width="6" height="1" fill="#ffffff" />
                  <rect x="12" y="2" width="2" height="1" fill="#10004a" />
                  <rect x="14" y="2" width="2" height="1" fill="#f7f6f3" />
                  <rect x="1" y="3" width="2" height="1" fill="#f7f6f3" />
                  <rect x="3" y="3" width="1" height="1" fill="#10004a" />
                  <rect x="4" y="3" width="2" height="1" fill="#ffffff" />
                  <rect x="6" y="3" width="6" height="1" fill="#d6e4fb" />
                  <rect x="12" y="3" width="2" height="1" fill="#ffffff" />
                  <rect x="14" y="3" width="1" height="1" fill="#10004a" />
                  <rect x="15" y="3" width="2" height="1" fill="#f7f6f3" />
                  <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
                  <rect x="2" y="4" width="1" height="1" fill="#10004a" />
                  <rect x="3" y="4" width="1" height="1" fill="#ffffff" />
                  <rect x="4" y="4" width="8" height="1" fill="#d6e4fb" />
                  <rect x="12" y="4" width="2" height="1" fill="#ff7b00" />
                  <rect x="14" y="4" width="1" height="1" fill="#ffffff" />
                  <rect x="15" y="4" width="1" height="1" fill="#10004a" />
                  <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="5" width="2" height="1" fill="#f7f6f3" />
                  <rect x="2" y="5" width="1" height="1" fill="#10004a" />
                  <rect x="3" y="5" width="1" height="1" fill="#ffffff" />
                  <rect x="4" y="5" width="7" height="1" fill="#d6e4fb" />
                  <rect x="11" y="5" width="3" height="1" fill="#ff7b00" />
                  <rect x="14" y="5" width="1" height="1" fill="#d6e4fb" />
                  <rect x="15" y="5" width="1" height="1" fill="#10004a" />
                  <rect x="16" y="5" width="2" height="1" fill="#f7f6f3" />
                  <rect x="0" y="6" width="1" height="1" fill="#f7f6f3" />
                  <rect x="1" y="6" width="1" height="1" fill="#10004a" />
                  <rect x="2" y="6" width="1" height="1" fill="#ffffff" />
                  <rect x="3" y="6" width="7" height="1" fill="#d6e4fb" />
                  <rect x="10" y="6" width="3" height="1" fill="#ff7b00" />
                  <rect x="13" y="6" width="3" height="1" fill="#d6e4fb" />
                  <rect x="16" y="6" width="1" height="1" fill="#10004a" />
                  <rect x="17" y="6" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
                  <rect x="1" y="7" width="1" height="1" fill="#10004a" />
                  <rect x="2" y="7" width="1" height="1" fill="#ffffff" />
                  <rect x="3" y="7" width="6" height="1" fill="#d6e4fb" />
                  <rect x="9" y="7" width="1" height="1" fill="#ffffff" />
                  <rect x="10" y="7" width="2" height="1" fill="#ff7b00" />
                  <rect x="12" y="7" width="4" height="1" fill="#d6e4fb" />
                  <rect x="16" y="7" width="1" height="1" fill="#10004a" />
                  <rect x="17" y="7" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
                  <rect x="1" y="8" width="1" height="1" fill="#10004a" />
                  <rect x="2" y="8" width="1" height="1" fill="#ffffff" />
                  <rect x="3" y="8" width="5" height="1" fill="#d6e4fb" />
                  <rect x="8" y="8" width="1" height="1" fill="#10004a" />
                  <rect x="9" y="8" width="2" height="1" fill="#ffffff" />
                  <rect x="11" y="8" width="5" height="1" fill="#d6e4fb" />
                  <rect x="16" y="8" width="1" height="1" fill="#10004a" />
                  <rect x="17" y="8" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
                  <rect x="1" y="9" width="1" height="1" fill="#10004a" />
                  <rect x="2" y="9" width="1" height="1" fill="#ffffff" />
                  <rect x="3" y="9" width="4" height="1" fill="#d6e4fb" />
                  <rect x="7" y="9" width="2" height="1" fill="#10004a" />
                  <rect x="9" y="9" width="1" height="1" fill="#ffffff" />
                  <rect x="10" y="9" width="6" height="1" fill="#d6e4fb" />
                  <rect x="16" y="9" width="1" height="1" fill="#10004a" />
                  <rect x="17" y="9" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
                  <rect x="1" y="10" width="1" height="1" fill="#10004a" />
                  <rect x="2" y="10" width="1" height="1" fill="#ffffff" />
                  <rect x="3" y="10" width="3" height="1" fill="#d6e4fb" />
                  <rect x="6" y="10" width="3" height="1" fill="#10004a" />
                  <rect x="9" y="10" width="7" height="1" fill="#d6e4fb" />
                  <rect x="16" y="10" width="1" height="1" fill="#10004a" />
                  <rect x="17" y="10" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="11" width="2" height="1" fill="#f7f6f3" />
                  <rect x="2" y="11" width="1" height="1" fill="#10004a" />
                  <rect x="3" y="11" width="1" height="1" fill="#ffffff" />
                  <rect x="4" y="11" width="1" height="1" fill="#d6e4fb" />
                  <rect x="5" y="11" width="3" height="1" fill="#10004a" />
                  <rect x="8" y="11" width="6" height="1" fill="#d6e4fb" />
                  <rect x="14" y="11" width="1" height="1" fill="#ffffff" />
                  <rect x="15" y="11" width="1" height="1" fill="#10004a" />
                  <rect x="16" y="11" width="2" height="1" fill="#f7f6f3" />
                  <rect x="1" y="12" width="1" height="1" fill="#f7f6f3" />
                  <rect x="2" y="12" width="1" height="1" fill="#10004a" />
                  <rect x="3" y="12" width="1" height="1" fill="#ffffff" />
                  <rect x="4" y="12" width="1" height="1" fill="#d6e4fb" />
                  <rect x="5" y="12" width="2" height="1" fill="#10004a" />
                  <rect x="7" y="12" width="7" height="1" fill="#d6e4fb" />
                  <rect x="14" y="12" width="1" height="1" fill="#ffffff" />
                  <rect x="15" y="12" width="1" height="1" fill="#10004a" />
                  <rect x="16" y="12" width="1" height="1" fill="#f7f6f3" />
                  <rect x="1" y="13" width="2" height="1" fill="#f7f6f3" />
                  <rect x="3" y="13" width="1" height="1" fill="#10004a" />
                  <rect x="4" y="13" width="2" height="1" fill="#ffffff" />
                  <rect x="6" y="13" width="6" height="1" fill="#d6e4fb" />
                  <rect x="12" y="13" width="2" height="1" fill="#ffffff" />
                  <rect x="14" y="13" width="1" height="1" fill="#10004a" />
                  <rect x="15" y="13" width="2" height="1" fill="#f7f6f3" />
                  <rect x="2" y="14" width="2" height="1" fill="#f7f6f3" />
                  <rect x="4" y="14" width="2" height="1" fill="#10004a" />
                  <rect x="6" y="14" width="6" height="1" fill="#ffffff" />
                  <rect x="12" y="14" width="2" height="1" fill="#10004a" />
                  <rect x="14" y="14" width="2" height="1" fill="#f7f6f3" />
                  <rect x="3" y="15" width="3" height="1" fill="#f7f6f3" />
                  <rect x="6" y="15" width="6" height="1" fill="#10004a" />
                  <rect x="12" y="15" width="3" height="1" fill="#f7f6f3" />
                  <rect x="5" y="16" width="8" height="1" fill="#f7f6f3" />
                </svg>
                A path for your goal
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
                    Tell Devy what you want to do. Pick an area and a role, and get the skills you need in the order you need them.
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
                  <rect x="8" y="0" width="3" height="1" fill="#f7f6f3" />
                  <rect x="8" y="1" width="1" height="1" fill="#f7f6f3" />
                  <rect x="9" y="1" width="1" height="1" fill="#10004a" />
                  <rect x="10" y="1" width="3" height="1" fill="#f7f6f3" />
                  <rect x="8" y="2" width="1" height="1" fill="#f7f6f3" />
                  <rect x="9" y="2" width="1" height="1" fill="#10004a" />
                  <rect x="10" y="2" width="2" height="1" fill="#d9fa3e" />
                  <rect x="12" y="2" width="3" height="1" fill="#f7f6f3" />
                  <rect x="8" y="3" width="1" height="1" fill="#f7f6f3" />
                  <rect x="9" y="3" width="1" height="1" fill="#10004a" />
                  <rect x="10" y="3" width="4" height="1" fill="#d9fa3e" />
                  <rect x="14" y="3" width="1" height="1" fill="#f7f6f3" />
                  <rect x="8" y="4" width="1" height="1" fill="#f7f6f3" />
                  <rect x="9" y="4" width="1" height="1" fill="#10004a" />
                  <rect x="10" y="4" width="2" height="1" fill="#d9fa3e" />
                  <rect x="12" y="4" width="3" height="1" fill="#f7f6f3" />
                  <rect x="7" y="5" width="2" height="1" fill="#f7f6f3" />
                  <rect x="9" y="5" width="1" height="1" fill="#10004a" />
                  <rect x="10" y="5" width="3" height="1" fill="#f7f6f3" />
                  <rect x="6" y="6" width="2" height="1" fill="#f7f6f3" />
                  <rect x="8" y="6" width="1" height="1" fill="#10004a" />
                  <rect x="9" y="6" width="1" height="1" fill="#ffffff" />
                  <rect x="10" y="6" width="1" height="1" fill="#10004a" />
                  <rect x="11" y="6" width="2" height="1" fill="#f7f6f3" />
                  <rect x="5" y="7" width="2" height="1" fill="#f7f6f3" />
                  <rect x="7" y="7" width="1" height="1" fill="#10004a" />
                  <rect x="8" y="7" width="3" height="1" fill="#ffffff" />
                  <rect x="11" y="7" width="1" height="1" fill="#10004a" />
                  <rect x="12" y="7" width="2" height="1" fill="#f7f6f3" />
                  <rect x="4" y="8" width="2" height="1" fill="#f7f6f3" />
                  <rect x="6" y="8" width="1" height="1" fill="#10004a" />
                  <rect x="7" y="8" width="2" height="1" fill="#ffffff" />
                  <rect x="9" y="8" width="1" height="1" fill="#b9b3f0" />
                  <rect x="10" y="8" width="2" height="1" fill="#ffffff" />
                  <rect x="12" y="8" width="1" height="1" fill="#10004a" />
                  <rect x="13" y="8" width="2" height="1" fill="#f7f6f3" />
                  <rect x="3" y="9" width="2" height="1" fill="#f7f6f3" />
                  <rect x="5" y="9" width="1" height="1" fill="#10004a" />
                  <rect x="6" y="9" width="1" height="1" fill="#b9b3f0" />
                  <rect x="7" y="9" width="1" height="1" fill="#ffffff" />
                  <rect x="8" y="9" width="3" height="1" fill="#b9b3f0" />
                  <rect x="11" y="9" width="1" height="1" fill="#ffffff" />
                  <rect x="12" y="9" width="1" height="1" fill="#b9b3f0" />
                  <rect x="13" y="9" width="1" height="1" fill="#10004a" />
                  <rect x="14" y="9" width="2" height="1" fill="#f7f6f3" />
                  <rect x="2" y="10" width="2" height="1" fill="#f7f6f3" />
                  <rect x="4" y="10" width="1" height="1" fill="#10004a" />
                  <rect x="5" y="10" width="9" height="1" fill="#b9b3f0" />
                  <rect x="14" y="10" width="1" height="1" fill="#10004a" />
                  <rect x="15" y="10" width="2" height="1" fill="#f7f6f3" />
                  <rect x="1" y="11" width="2" height="1" fill="#f7f6f3" />
                  <rect x="3" y="11" width="1" height="1" fill="#10004a" />
                  <rect x="4" y="11" width="11" height="1" fill="#b9b3f0" />
                  <rect x="15" y="11" width="1" height="1" fill="#10004a" />
                  <rect x="16" y="11" width="2" height="1" fill="#f7f6f3" />
                  <rect x="0" y="12" width="2" height="1" fill="#f7f6f3" />
                  <rect x="2" y="12" width="1" height="1" fill="#10004a" />
                  <rect x="3" y="12" width="13" height="1" fill="#b9b3f0" />
                  <rect x="16" y="12" width="1" height="1" fill="#10004a" />
                  <rect x="17" y="12" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="13" width="1" height="1" fill="#f7f6f3" />
                  <rect x="1" y="13" width="16" height="1" fill="#10004a" />
                  <rect x="17" y="13" width="1" height="1" fill="#f7f6f3" />
                  <rect x="0" y="14" width="18" height="1" fill="#f7f6f3" />
                </svg>
                Starts at your level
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
                    Complete beginner or already building? Your path begins where you are, not at lesson one.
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
                35 career and skill paths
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
                    Frontend, Data, Product, Design, DevOps, Video editing and more. Switch paths or build your own any time.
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
          [box-shadow:0_6px_0_var(--ink)] isolate [background:var(--blue)]
          max-[901px]:[.pa-track_>_.pa_&]:[flex:1_1_auto]
          max-[901px]:[.pa-track_>_.pa_&]:[height:auto]
          max-[901px]:[.pa-track_>_.pa_&]:[min-height:280px] [.pa.is-flip_&]:[order:-1]
          before:[content:''] before:absolute before:[inset:0] before:z-[-1]
          before:[background:radial-gradient(circle_at_1px_1px,_rgb(255_255_255_/_0.18)_1px,_transparent_1.5px)_0_0_/_14px_14px]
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
          " viewBox="0 0 18 17" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="5" y="0" width="8" height="1" fill="#f7f6f3" />
            <rect x="3" y="1" width="3" height="1" fill="#f7f6f3" />
            <rect x="6" y="1" width="6" height="1" fill="#10004a" />
            <rect x="12" y="1" width="3" height="1" fill="#f7f6f3" />
            <rect x="2" y="2" width="2" height="1" fill="#f7f6f3" />
            <rect x="4" y="2" width="2" height="1" fill="#10004a" />
            <rect x="6" y="2" width="6" height="1" fill="#ffffff" />
            <rect x="12" y="2" width="2" height="1" fill="#10004a" />
            <rect x="14" y="2" width="2" height="1" fill="#f7f6f3" />
            <rect x="1" y="3" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="3" width="1" height="1" fill="#10004a" />
            <rect x="4" y="3" width="2" height="1" fill="#ffffff" />
            <rect x="6" y="3" width="6" height="1" fill="#d6e4fb" />
            <rect x="12" y="3" width="2" height="1" fill="#ffffff" />
            <rect x="14" y="3" width="1" height="1" fill="#10004a" />
            <rect x="15" y="3" width="2" height="1" fill="#f7f6f3" />
            <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="4" width="1" height="1" fill="#10004a" />
            <rect x="3" y="4" width="1" height="1" fill="#ffffff" />
            <rect x="4" y="4" width="8" height="1" fill="#d6e4fb" />
            <rect x="12" y="4" width="2" height="1" fill="#ff7b00" />
            <rect x="14" y="4" width="1" height="1" fill="#ffffff" />
            <rect x="15" y="4" width="1" height="1" fill="#10004a" />
            <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="5" width="2" height="1" fill="#f7f6f3" />
            <rect x="2" y="5" width="1" height="1" fill="#10004a" />
            <rect x="3" y="5" width="1" height="1" fill="#ffffff" />
            <rect x="4" y="5" width="7" height="1" fill="#d6e4fb" />
            <rect x="11" y="5" width="3" height="1" fill="#ff7b00" />
            <rect x="14" y="5" width="1" height="1" fill="#d6e4fb" />
            <rect x="15" y="5" width="1" height="1" fill="#10004a" />
            <rect x="16" y="5" width="2" height="1" fill="#f7f6f3" />
            <rect x="0" y="6" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="6" width="1" height="1" fill="#10004a" />
            <rect x="2" y="6" width="1" height="1" fill="#ffffff" />
            <rect x="3" y="6" width="7" height="1" fill="#d6e4fb" />
            <rect x="10" y="6" width="3" height="1" fill="#ff7b00" />
            <rect x="13" y="6" width="3" height="1" fill="#d6e4fb" />
            <rect x="16" y="6" width="1" height="1" fill="#10004a" />
            <rect x="17" y="6" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="7" width="1" height="1" fill="#10004a" />
            <rect x="2" y="7" width="1" height="1" fill="#ffffff" />
            <rect x="3" y="7" width="6" height="1" fill="#d6e4fb" />
            <rect x="9" y="7" width="1" height="1" fill="#ffffff" />
            <rect x="10" y="7" width="2" height="1" fill="#ff7b00" />
            <rect x="12" y="7" width="4" height="1" fill="#d6e4fb" />
            <rect x="16" y="7" width="1" height="1" fill="#10004a" />
            <rect x="17" y="7" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="8" width="1" height="1" fill="#10004a" />
            <rect x="2" y="8" width="1" height="1" fill="#ffffff" />
            <rect x="3" y="8" width="5" height="1" fill="#d6e4fb" />
            <rect x="8" y="8" width="1" height="1" fill="#10004a" />
            <rect x="9" y="8" width="2" height="1" fill="#ffffff" />
            <rect x="11" y="8" width="5" height="1" fill="#d6e4fb" />
            <rect x="16" y="8" width="1" height="1" fill="#10004a" />
            <rect x="17" y="8" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="9" width="1" height="1" fill="#10004a" />
            <rect x="2" y="9" width="1" height="1" fill="#ffffff" />
            <rect x="3" y="9" width="4" height="1" fill="#d6e4fb" />
            <rect x="7" y="9" width="2" height="1" fill="#10004a" />
            <rect x="9" y="9" width="1" height="1" fill="#ffffff" />
            <rect x="10" y="9" width="6" height="1" fill="#d6e4fb" />
            <rect x="16" y="9" width="1" height="1" fill="#10004a" />
            <rect x="17" y="9" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="10" width="1" height="1" fill="#10004a" />
            <rect x="2" y="10" width="1" height="1" fill="#ffffff" />
            <rect x="3" y="10" width="3" height="1" fill="#d6e4fb" />
            <rect x="6" y="10" width="3" height="1" fill="#10004a" />
            <rect x="9" y="10" width="7" height="1" fill="#d6e4fb" />
            <rect x="16" y="10" width="1" height="1" fill="#10004a" />
            <rect x="17" y="10" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="11" width="2" height="1" fill="#f7f6f3" />
            <rect x="2" y="11" width="1" height="1" fill="#10004a" />
            <rect x="3" y="11" width="1" height="1" fill="#ffffff" />
            <rect x="4" y="11" width="1" height="1" fill="#d6e4fb" />
            <rect x="5" y="11" width="3" height="1" fill="#10004a" />
            <rect x="8" y="11" width="6" height="1" fill="#d6e4fb" />
            <rect x="14" y="11" width="1" height="1" fill="#ffffff" />
            <rect x="15" y="11" width="1" height="1" fill="#10004a" />
            <rect x="16" y="11" width="2" height="1" fill="#f7f6f3" />
            <rect x="1" y="12" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="12" width="1" height="1" fill="#10004a" />
            <rect x="3" y="12" width="1" height="1" fill="#ffffff" />
            <rect x="4" y="12" width="1" height="1" fill="#d6e4fb" />
            <rect x="5" y="12" width="2" height="1" fill="#10004a" />
            <rect x="7" y="12" width="7" height="1" fill="#d6e4fb" />
            <rect x="14" y="12" width="1" height="1" fill="#ffffff" />
            <rect x="15" y="12" width="1" height="1" fill="#10004a" />
            <rect x="16" y="12" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="13" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="13" width="1" height="1" fill="#10004a" />
            <rect x="4" y="13" width="2" height="1" fill="#ffffff" />
            <rect x="6" y="13" width="6" height="1" fill="#d6e4fb" />
            <rect x="12" y="13" width="2" height="1" fill="#ffffff" />
            <rect x="14" y="13" width="1" height="1" fill="#10004a" />
            <rect x="15" y="13" width="2" height="1" fill="#f7f6f3" />
            <rect x="2" y="14" width="2" height="1" fill="#f7f6f3" />
            <rect x="4" y="14" width="2" height="1" fill="#10004a" />
            <rect x="6" y="14" width="6" height="1" fill="#ffffff" />
            <rect x="12" y="14" width="2" height="1" fill="#10004a" />
            <rect x="14" y="14" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="15" width="3" height="1" fill="#f7f6f3" />
            <rect x="6" y="15" width="6" height="1" fill="#10004a" />
            <rect x="12" y="15" width="3" height="1" fill="#f7f6f3" />
            <rect x="5" y="16" width="8" height="1" fill="#f7f6f3" />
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
            <rect x="8" y="0" width="3" height="1" fill="#f7f6f3" />
            <rect x="8" y="1" width="1" height="1" fill="#f7f6f3" />
            <rect x="9" y="1" width="1" height="1" fill="#10004a" />
            <rect x="10" y="1" width="3" height="1" fill="#f7f6f3" />
            <rect x="8" y="2" width="1" height="1" fill="#f7f6f3" />
            <rect x="9" y="2" width="1" height="1" fill="#10004a" />
            <rect x="10" y="2" width="2" height="1" fill="#d9fa3e" />
            <rect x="12" y="2" width="3" height="1" fill="#f7f6f3" />
            <rect x="8" y="3" width="1" height="1" fill="#f7f6f3" />
            <rect x="9" y="3" width="1" height="1" fill="#10004a" />
            <rect x="10" y="3" width="4" height="1" fill="#d9fa3e" />
            <rect x="14" y="3" width="1" height="1" fill="#f7f6f3" />
            <rect x="8" y="4" width="1" height="1" fill="#f7f6f3" />
            <rect x="9" y="4" width="1" height="1" fill="#10004a" />
            <rect x="10" y="4" width="2" height="1" fill="#d9fa3e" />
            <rect x="12" y="4" width="3" height="1" fill="#f7f6f3" />
            <rect x="7" y="5" width="2" height="1" fill="#f7f6f3" />
            <rect x="9" y="5" width="1" height="1" fill="#10004a" />
            <rect x="10" y="5" width="3" height="1" fill="#f7f6f3" />
            <rect x="6" y="6" width="2" height="1" fill="#f7f6f3" />
            <rect x="8" y="6" width="1" height="1" fill="#10004a" />
            <rect x="9" y="6" width="1" height="1" fill="#ffffff" />
            <rect x="10" y="6" width="1" height="1" fill="#10004a" />
            <rect x="11" y="6" width="2" height="1" fill="#f7f6f3" />
            <rect x="5" y="7" width="2" height="1" fill="#f7f6f3" />
            <rect x="7" y="7" width="1" height="1" fill="#10004a" />
            <rect x="8" y="7" width="3" height="1" fill="#ffffff" />
            <rect x="11" y="7" width="1" height="1" fill="#10004a" />
            <rect x="12" y="7" width="2" height="1" fill="#f7f6f3" />
            <rect x="4" y="8" width="2" height="1" fill="#f7f6f3" />
            <rect x="6" y="8" width="1" height="1" fill="#10004a" />
            <rect x="7" y="8" width="2" height="1" fill="#ffffff" />
            <rect x="9" y="8" width="1" height="1" fill="#b9b3f0" />
            <rect x="10" y="8" width="2" height="1" fill="#ffffff" />
            <rect x="12" y="8" width="1" height="1" fill="#10004a" />
            <rect x="13" y="8" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="9" width="2" height="1" fill="#f7f6f3" />
            <rect x="5" y="9" width="1" height="1" fill="#10004a" />
            <rect x="6" y="9" width="1" height="1" fill="#b9b3f0" />
            <rect x="7" y="9" width="1" height="1" fill="#ffffff" />
            <rect x="8" y="9" width="3" height="1" fill="#b9b3f0" />
            <rect x="11" y="9" width="1" height="1" fill="#ffffff" />
            <rect x="12" y="9" width="1" height="1" fill="#b9b3f0" />
            <rect x="13" y="9" width="1" height="1" fill="#10004a" />
            <rect x="14" y="9" width="2" height="1" fill="#f7f6f3" />
            <rect x="2" y="10" width="2" height="1" fill="#f7f6f3" />
            <rect x="4" y="10" width="1" height="1" fill="#10004a" />
            <rect x="5" y="10" width="9" height="1" fill="#b9b3f0" />
            <rect x="14" y="10" width="1" height="1" fill="#10004a" />
            <rect x="15" y="10" width="2" height="1" fill="#f7f6f3" />
            <rect x="1" y="11" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="11" width="1" height="1" fill="#10004a" />
            <rect x="4" y="11" width="11" height="1" fill="#b9b3f0" />
            <rect x="15" y="11" width="1" height="1" fill="#10004a" />
            <rect x="16" y="11" width="2" height="1" fill="#f7f6f3" />
            <rect x="0" y="12" width="2" height="1" fill="#f7f6f3" />
            <rect x="2" y="12" width="1" height="1" fill="#10004a" />
            <rect x="3" y="12" width="13" height="1" fill="#b9b3f0" />
            <rect x="16" y="12" width="1" height="1" fill="#10004a" />
            <rect x="17" y="12" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="13" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="13" width="16" height="1" fill="#10004a" />
            <rect x="17" y="13" width="1" height="1" fill="#f7f6f3" />
            <rect x="0" y="14" width="18" height="1" fill="#f7f6f3" />
          </svg>
          <div className="
            pa-ui is-on absolute [top:11%] [left:50%] [width:min(84%,_480px)] [translate:-50%_0]
            [opacity:0] pointer-events-none [&.is-on]:[opacity:1]
            [&.is-on]:[animation:ld-pa-in_0.7s_var(--ease)_both] max-[901px]:[width:min(90%,_440px)]
            max-[901px]:[top:8%]
          ">
            <div className="
              pc-road pc-walk [--app-ink:#262626] [--app-muted:#686968]
              [--app:var(--font-rubik),var(--font-inter),system-ui,sans-serif] overflow-hidden relative
              grid [gap:12px] [min-height:560px] [align-content:start] [padding:22px]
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
              <div className="
                pw-view absolute [inset:0] overflow-hidden
                [-webkit-mask-image:linear-gradient(transparent_0,#000_12%,#000_80%,transparent_98%)]
                [mask-image:linear-gradient(transparent_0,#000_12%,#000_80%,transparent_98%)]
              ">
                <div className="
                  rw-col absolute [left:50%] [top:0] [margin-left:-220px]
                  [transform:translate3d(0,var(--ty,0px),0)_scale(var(--rs,1))] [transform-origin:50%_0]
                  [will-change:transform] [.pa-track_&]:[margin-left:-235px]
                " style={{ width: "440px", height: "1852px" }}>
                  <svg className="
                    [vertical-align:baseline] [display:inline] absolute [inset:0] overflow-visible
                    [&_path]:[fill:none] [&_path]:[stroke:color-mix(in_srgb,var(--ink)_24%,transparent)]
                    [&_path]:[stroke-width:2.5px] [&_path]:[stroke-dasharray:1_11]
                    [&_path]:[stroke-linecap:round] [&_path.is-locked]:[opacity:.45]
                  " viewBox="0 0 440 1852" width="440" height="1852" aria-hidden="true">
                    <path d="M150,150 C150,206.0 220,206.0 220,262 C220,318.0 270,318.0 270,374" className="" />
                    <path d="M150,636 C150,702.0 220,702.0 220,768 C220,843.0 270,843.0 270,918 C270,974.0 220,974.0 220,1030 C220,1086.0 150,1086.0 150,1142" className="" />
                    <path d="M150,1404 C150,1460.0 220,1460.0 220,1516 C220,1572.0 270,1572.0 270,1628 C270,1684.0 220,1684.0 220,1740" className="is-locked" />
                  </svg>
                  <div className="
                    absolute [left:30px] [right:30px] grid [grid-template-columns:1fr_auto] items-center
                    [gap:2px_12px] [padding:13px_16px_15px] [border:1.5px_solid_var(--ink)]
                    [border-radius:14px] [background:#fff] [color:#1a1a1a] [&_b]:[font-size:15px]
                    [&_b]:[font-weight:600] [&_span]:[grid-row:2] [&_span]:[font-size:12px]
                    [&_span]:[color:#686968] [&_i]:[grid-column:2] [&_i]:[grid-row:1/3] [&_i]:[width:64px]
                    [&_i]:[height:6px] [&_i]:[border-radius:99px] [&_i]:[background:#ecebe6] [&_i]:relative
                    [&_i]:overflow-hidden [&_i::after]:[content:''] [&_i::after]:absolute
                    [&_i::after]:[inset:0_auto_0_0] [&_i::after]:[width:var(--w)]
                    [&_i::after]:[border-radius:inherit] [&_i::after]:[background:#22c55e]
                  " style={{ top: "0px" }}>
                    <b>1. Orientation</b>
                    <span>4/4 lessons</span>
                    <i style={{ "--w": "100%" } as CSSProperties} />
                  </div>
                  <div className="rw-stop absolute [&.is-locked]:[opacity:.62]" style={{ left: "109px", top: "105px", width: "82px", "--k": "0" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#67658d" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#9db5d7" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#c5c3eb" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#9db5d7" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#172552">
                        <path d="M64 57V30" stroke="#172552" strokeWidth="5" strokeLinecap="round" />
                        <path d="M67 31h24l-7 8 7 8H67V31Z" />
                      </g>
                      <path d="m54 87 7 7 15-16" stroke="#172552" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Completed</em>
                      <strong>How this path works</strong>
                    </span>
                  </div>
                  <div className="rw-stop absolute [&.is-locked]:[opacity:.62]" style={{ left: "179px", top: "217px", width: "82px", "--k": "1" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#67658d" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#9db5d7" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#c5c3eb" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#9db5d7" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#172552">
                        <path d="M64 57V30" stroke="#172552" strokeWidth="5" strokeLinecap="round" />
                        <path d="M67 31h24l-7 8 7 8H67V31Z" />
                      </g>
                      <path d="m54 87 7 7 15-16" stroke="#172552" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Completed</em>
                      <strong>The machine learning workflow</strong>
                    </span>
                  </div>
                  <div className="rw-stop absolute [&.is-locked]:[opacity:.62]" style={{ left: "229px", top: "329px", width: "82px", "--k": "2" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#67658d" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#9db5d7" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#c5c3eb" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#9db5d7" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#172552">
                        <path d="M64 57V30" stroke="#172552" strokeWidth="5" strokeLinecap="round" />
                        <path d="M67 31h24l-7 8 7 8H67V31Z" />
                      </g>
                      <path d="m54 87 7 7 15-16" stroke="#172552" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Completed · Checkpoint</em>
                      <strong>Orientation check</strong>
                    </span>
                  </div>
                  <div className="
                    absolute [left:30px] [right:30px] grid [grid-template-columns:1fr_auto] items-center
                    [gap:2px_12px] [padding:13px_16px_15px] [border:1.5px_solid_var(--ink)]
                    [border-radius:14px] [background:#fff] [color:#1a1a1a] [&_b]:[font-size:15px]
                    [&_b]:[font-weight:600] [&_span]:[grid-row:2] [&_span]:[font-size:12px]
                    [&_span]:[color:#686968] [&_i]:[grid-column:2] [&_i]:[grid-row:1/3] [&_i]:[width:64px]
                    [&_i]:[height:6px] [&_i]:[border-radius:99px] [&_i]:[background:#ecebe6] [&_i]:relative
                    [&_i]:overflow-hidden [&_i::after]:[content:''] [&_i::after]:absolute
                    [&_i::after]:[inset:0_auto_0_0] [&_i::after]:[width:var(--w)]
                    [&_i::after]:[border-radius:inherit] [&_i::after]:[background:#22c55e]
                  " style={{ top: "486px" }}>
                    <b>2. Python Foundations</b>
                    <span>1/5 lessons</span>
                    <i style={{ "--w": "20%" } as CSSProperties} />
                  </div>
                  <div className="rw-stop absolute [&.is-locked]:[opacity:.62]" style={{ left: "109px", top: "591px", width: "82px", "--k": "3" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#67658d" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#9db5d7" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#c5c3eb" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#9db5d7" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#172552">
                        <path d="M64 57V30" stroke="#172552" strokeWidth="5" strokeLinecap="round" />
                        <path d="M67 31h24l-7 8 7 8H67V31Z" />
                      </g>
                      <path d="m54 87 7 7 15-16" stroke="#172552" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Completed</em>
                      <strong>Your first program</strong>
                    </span>
                  </div>
                  <div className="rw-stop is-current absolute [&.is-locked]:[opacity:.62]" style={{ left: "152px", top: "693px", width: "136px", "--k": "4" } as CSSProperties}>
                    <span className="relative block [width:100%] [aspect-ratio:648/680]">
                      <span className="
                        absolute [top:68%] [left:50%] [width:46%] [aspect-ratio:1] [translate:-50%_-50%]
                        [border-radius:50%] [background:#4169e138] [filter:blur(10px)]
                        [animation:ld-jx-beacon_2.6s_ease-in-out_infinite]
                        [.cx-climb_&]:[background:rgb(96_165_250_/_.35)]
                      " />
                      <img className="
                        rw-devy-anim [max-width:none] [vertical-align:baseline] absolute [left:21.6%] [top:5.9%]
                        [width:55.6%] [height:77.9%] block
                      " src="/landing/df6fd74461a57462f20f3b1687295058.webp" data-intro="/landing/df6fd74461a57462f20f3b1687295058.webp" data-idle="/landing/db191b3314883af123b0df813ee98a5c.webp" alt="" />
                    </span>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "148px" }}>
                      <em>Current lesson</em>
                      <strong>Writing Programs</strong>
                    </span>
                  </div>
                  <div className="rw-stop is-open absolute [&.is-locked]:[opacity:.62]" style={{ left: "229px", top: "873px", width: "82px", "--k": "5" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#35363b" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#62636a" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#c9c9cd" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#ececef" cx="64" cy="88" rx="21" ry="11" />
                      <ellipse className="
                        [.pc-road_&]:[animation:ld-jx-pulse_3.4s_ease-in-out_infinite]
                        motion-reduce:[.pc-road_&]:[animation:none]!
                      " cx="64" cy="89" rx="31" ry="17" fill="none" stroke="#c9c9cd" strokeWidth="1.5" />
                      <circle cx="64" cy="88" r="4" fill="#9db5d7" />
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Available</em>
                      <strong>Using Variables</strong>
                    </span>
                  </div>
                  <div className="rw-stop is-open absolute [&.is-locked]:[opacity:.62]" style={{ left: "179px", top: "985px", width: "82px", "--k": "6" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#35363b" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#62636a" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#c9c9cd" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#ececef" cx="64" cy="88" rx="21" ry="11" />
                      <ellipse className="
                        [.pc-road_&]:[animation:ld-jx-pulse_3.4s_ease-in-out_infinite]
                        motion-reduce:[.pc-road_&]:[animation:none]!
                      " cx="64" cy="89" rx="31" ry="17" fill="none" stroke="#c9c9cd" strokeWidth="1.5" />
                      <g fill="#9db5d7">
                        <path d="M64 57V30" stroke="#9db5d7" strokeWidth="5" strokeLinecap="round" />
                        <path d="M67 31h24l-7 8 7 8H67V31Z" />
                      </g>
                      <circle cx="64" cy="88" r="4" fill="#9db5d7" />
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Available · Checkpoint</em>
                      <strong>Input and Output</strong>
                    </span>
                  </div>
                  <div className="rw-stop is-open absolute [&.is-locked]:[opacity:.62]" style={{ left: "109px", top: "1097px", width: "82px", "--k": "7" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#35363b" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#62636a" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#c9c9cd" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#ececef" cx="64" cy="88" rx="21" ry="11" />
                      <ellipse className="
                        [.pc-road_&]:[animation:ld-jx-pulse_3.4s_ease-in-out_infinite]
                        motion-reduce:[.pc-road_&]:[animation:none]!
                      " cx="64" cy="89" rx="31" ry="17" fill="none" stroke="#c9c9cd" strokeWidth="1.5" />
                      <circle cx="64" cy="88" r="4" fill="#9db5d7" />
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Available</em>
                      <strong>Program Flow</strong>
                    </span>
                  </div>
                  <div className="
                    absolute [left:30px] [right:30px] grid [grid-template-columns:1fr_auto] items-center
                    [gap:2px_12px] [padding:13px_16px_15px] [border:1.5px_solid_var(--ink)]
                    [border-radius:14px] [background:#fff] [color:#1a1a1a] [&_b]:[font-size:15px]
                    [&_b]:[font-weight:600] [&_span]:[grid-row:2] [&_span]:[font-size:12px]
                    [&_span]:[color:#686968] [&_i]:[grid-column:2] [&_i]:[grid-row:1/3] [&_i]:[width:64px]
                    [&_i]:[height:6px] [&_i]:[border-radius:99px] [&_i]:[background:#ecebe6] [&_i]:relative
                    [&_i]:overflow-hidden [&_i::after]:[content:''] [&_i::after]:absolute
                    [&_i::after]:[inset:0_auto_0_0] [&_i::after]:[width:var(--w)]
                    [&_i::after]:[border-radius:inherit] [&_i::after]:[background:#22c55e]
                  " style={{ top: "1254px" }}>
                    <b>3. Working with Data</b>
                    <span>0/4 lessons</span>
                    <i style={{ "--w": "0%" } as CSSProperties} />
                  </div>
                  <div className="rw-stop is-locked absolute [&.is-locked]:[opacity:.62]" style={{ left: "109px", top: "1359px", width: "82px", "--k": "8" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#292a2e" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#4c4d52" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#74757b" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#a4a5aa" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#4b4c51">
                        <rect x="55" y="82" width="18" height="15" rx="3" />
                        <path d="M59 82v-4a5 5 0 0 1 10 0v4" stroke="#4b4c51" strokeWidth="4" />
                      </g>
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Locked</em>
                      <strong>Working with data types</strong>
                    </span>
                  </div>
                  <div className="rw-stop is-locked absolute [&.is-locked]:[opacity:.62]" style={{ left: "179px", top: "1471px", width: "82px", "--k": "9" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#292a2e" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#4c4d52" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#74757b" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#a4a5aa" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#4b4c51">
                        <rect x="55" y="82" width="18" height="15" rx="3" />
                        <path d="M59 82v-4a5 5 0 0 1 10 0v4" stroke="#4b4c51" strokeWidth="4" />
                      </g>
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Locked</em>
                      <strong>Lists and loops</strong>
                    </span>
                  </div>
                  <div className="rw-stop is-locked absolute [&.is-locked]:[opacity:.62]" style={{ left: "229px", top: "1583px", width: "82px", "--k": "10" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#292a2e" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#4c4d52" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#74757b" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#a4a5aa" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#4b4c51">
                        <rect x="55" y="82" width="18" height="15" rx="3" />
                        <path d="M59 82v-4a5 5 0 0 1 10 0v4" stroke="#4b4c51" strokeWidth="4" />
                      </g>
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Locked</em>
                      <strong>Reading files</strong>
                    </span>
                  </div>
                  <div className="rw-stop is-locked absolute [&.is-locked]:[opacity:.62]" style={{ left: "179px", top: "1695px", width: "82px", "--k": "11" } as CSSProperties}>
                    <svg className="
                      [vertical-align:baseline] block [width:100%] [height:auto]
                      [.rw-stop.is-open_&]:[animation:ld-jx-pulse-tile_3.4s_ease-in-out_infinite]
                    " viewBox="0 0 128 134" fill="none" aria-hidden="true">
                      <ellipse cx="64" cy="116" rx="45" ry="12" fill="#10004a" opacity=".16" />
                      <path fill="#292a2e" d="M22 90c0-13 19-24 42-24s42 11 42 24v21c0 13-19 23-42 23s-42-10-42-23V90Z" />
                      <ellipse fill="#4c4d52" cx="64" cy="90" rx="42" ry="24" />
                      <ellipse fill="#74757b" cx="64" cy="89" rx="31" ry="17" />
                      <ellipse fill="#a4a5aa" cx="64" cy="88" rx="21" ry="11" />
                      <g fill="#4b4c51">
                        <rect x="55" y="82" width="18" height="15" rx="3" />
                        <path d="M59 82v-4a5 5 0 0 1 10 0v4" stroke="#4b4c51" strokeWidth="4" />
                      </g>
                    </svg>
                    <span className="
                      absolute [top:44%] [translate:0_-50%] grid [gap:3px] [width:max-content] [max-width:12em]
                      [&_em]:[font-style:normal] [&_em]:[font-size:10px] [&_em]:[font-weight:700]
                      [&_em]:[letter-spacing:.08em] [&_em]:uppercase [&_em]:[color:#686968]
                      [&_strong]:[font-size:14.5px] [&_strong]:[font-weight:500] [&_strong]:[line-height:1.25]
                      [&_strong]:[color:#262626] [.rw-stop.is-current_&]:[top:66%]
                      [.rw-stop.is-current_&_em]:[color:#4169e1] [.rw-stop.is-current_&_strong]:[font-size:16px]
                      [.rw-stop.is-current_&_strong]:[font-weight:600]
                      [.rw-stop.is-locked_&_strong]:[color:#686968]
                    " style={{ left: "94px" }}>
                      <em>Locked · Checkpoint</em>
                      <strong>Data basics check</strong>
                    </span>
                  </div>
                </div>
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
              <div className="
                flex items-center [gap:12px] [&_img]:[width:38px] [&_b]:[font-size:18px] [&_small]:block
                [&_small]:[color:#8a8a88] [&_small]:[font-size:12px]
              ">
                <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/863c84d80557067ae1df07ca3eb79f85.svg" />
                <b>Where are you starting from?</b>
              </div>
              <p className="[margin:0] [color:#5b5b5b] [line-height:1.5]">Be honest. It only affects where we begin, not what you can reach.</p>
              <div className="grid [gap:8px]">
                <span className="
                  flex justify-between [padding:12px_14px] [border:1px_solid_#e5e5e5] [border-radius:11px]
                  [background:#f6f6f5] [font-weight:500]
                  [.pa-ui.is-on_&.is-pick]:[animation:ld-pc-pick_0.01s_linear_1.25s_both]
                  [&_i]:[color:#1a7f45] [&_i]:[font-style:normal] [&_i]:[font-weight:700] [&_i]:[opacity:0]
                  [.pa-ui.is-on_&.is-right]:[animation:ld-pc-right_0.01s_linear_1.25s_both]
                  [.pa-ui.is-on_&.is-right_i]:[animation:ld-pc-show_0.2s_ease_1.25s_both]
                  motion-reduce:[&_i]:[opacity:1]
                ">Complete beginner</span>
                <span className="
                  flex justify-between [padding:12px_14px] [border:1px_solid_#e5e5e5] [border-radius:11px]
                  [background:#f6f6f5] [font-weight:500]
                  [.pa-ui.is-on_&.is-pick]:[animation:ld-pc-pick_0.01s_linear_1.25s_both]
                  [&_i]:[color:#1a7f45] [&_i]:[font-style:normal] [&_i]:[font-weight:700] [&_i]:[opacity:0]
                  [.pa-ui.is-on_&.is-right]:[animation:ld-pc-right_0.01s_linear_1.25s_both]
                  [.pa-ui.is-on_&.is-right_i]:[animation:ld-pc-show_0.2s_ease_1.25s_both]
                  motion-reduce:[&_i]:[opacity:1]
                ">I’ve watched tutorials</span>
                <span className="
                  is-pick flex justify-between [padding:12px_14px] [border:1px_solid_#e5e5e5]
                  [border-radius:11px] [background:#f6f6f5] [font-weight:500]
                  [.pa-ui.is-on_&.is-pick]:[animation:ld-pc-pick_0.01s_linear_1.25s_both]
                  [&_i]:[color:#1a7f45] [&_i]:[font-style:normal] [&_i]:[font-weight:700] [&_i]:[opacity:0]
                  [.pa-ui.is-on_&.is-right]:[animation:ld-pc-right_0.01s_linear_1.25s_both]
                  [.pa-ui.is-on_&.is-right_i]:[animation:ld-pc-show_0.2s_ease_1.25s_both]
                  motion-reduce:[&_i]:[opacity:1]
                ">I’ve built small projects</span>
                <span className="
                  flex justify-between [padding:12px_14px] [border:1px_solid_#e5e5e5] [border-radius:11px]
                  [background:#f6f6f5] [font-weight:500]
                  [.pa-ui.is-on_&.is-pick]:[animation:ld-pc-pick_0.01s_linear_1.25s_both]
                  [&_i]:[color:#1a7f45] [&_i]:[font-style:normal] [&_i]:[font-weight:700] [&_i]:[opacity:0]
                  [.pa-ui.is-on_&.is-right]:[animation:ld-pc-right_0.01s_linear_1.25s_both]
                  [.pa-ui.is-on_&.is-right_i]:[animation:ld-pc-show_0.2s_ease_1.25s_both]
                  motion-reduce:[&_i]:[opacity:1]
                ">I’ve worked with clients or teams</span>
              </div>
              <div className="
                flex items-center [gap:12px] [padding:14px] [border:1px_solid_#b5e2c6]
                [border-radius:14px] [background:#e9f7ef] [&_img]:[width:40px] [&_span]:grid
                [&_span]:[gap:3px] [&_span]:[color:#4b4b4b] [&_span]:[font-size:14px]
                [&_span]:[line-height:1.45] [&_b]:[color:#1a1a1a] [&_b]:[font-size:15px]
                [.pa-ui.is-on_&]:[animation:ld-pc-rise_0.5s_var(--ease)_1.7s_both]
              ">
                <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/528d115361b93e3f6467791e78142d82.svg" />
                <span>
                  <b>We’ll start at your level.</b>
                  Skipping the basics you already know.
                </span>
              </div>
              <svg className="
                [vertical-align:baseline] [display:inline] absolute [left:var(--x)] [top:var(--y)] z-[2]
                [width:26px] [height:26px] [opacity:0] pointer-events-none
                [.pa-ui.is-on_&]:[animation:ld-pc-cursor_1.2s_cubic-bezier(0.5,_0,_0.2,_1)_var(--d)_both]
              " viewBox="0 0 24 24" aria-hidden="true" style={{ "--x": "46%", "--y": "43%", "--d": "0.5s" } as CSSProperties}>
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
              overflow-hidden relative grid [gap:12px] [min-height:560px] [align-content:start]
              [padding:22px] [border:2px_solid_var(--ink)] [border-radius:20px] [background:#fff]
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
              <div className="flex items-center justify-between">
                <b className="[font-size:19px] [font-weight:700] [line-height:1.25]">Find your path</b>
                <span className="
                  [padding:4px_10px] [border-radius:999px] [background:#eef2ff] [color:#2f4bc9]
                  [font-size:12px] [font-weight:600] [&.is-amber]:[background:#fff4d6]
                  [&.is-amber]:[color:#a06b00] [&.is-green]:[background:#e8f6ee]
                  [&.is-green]:[color:#1a7f45]
                ">35 paths</span>
              </div>
              <div className="
                flex [gap:4px] overflow-hidden whitespace-nowrap
                [-webkit-mask-image:linear-gradient(90deg,#000_82%,transparent)]
                [mask-image:linear-gradient(90deg,#000_82%,transparent)] [&_span]:[flex:none]
                [&_span]:[padding:6px_10px] [&_span]:[border-radius:7px] [&_span]:[font-size:12px]
                [&_span]:[font-weight:600] [&_span]:[color:#1d1640] [&_.is-on]:[background:var(--ink)]
                [&_.is-on]:[color:#fff]
              ">
                <span className="is-on">All paths</span>
                <span>Development</span>
                <span>{"Data & AI"}</span>
                <span>{"Cloud & Security"}</span>
                <span>{"Design & Product"}</span>
                <span>{"Business & Marketing"}</span>
                <span>{"Content & Media"}</span>
              </div>
              <div className="
                [height:440px] overflow-hidden [margin:2px_-4px_0] [padding:4px_4px_0]
                [-webkit-mask-image:linear-gradient(transparent_0,#000_7%,#000_74%,transparent_96%)]
                [mask-image:linear-gradient(transparent_0,#000_7%,#000_74%,transparent_96%)]
                motion-reduce:overflow-auto
              ">
                <div className="
                  flex flex-col [.pa-ui.is-on_&]:[animation:ld-cp-roll_48s_linear_infinite]
                  motion-reduce:[.pa-ui.is-on_&]:[animation:none]
                ">
                  <div className="cp-set grid [gap:10px] [padding-bottom:10px]">
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(232, 225, 252)", "--label": "rgb(76, 50, 131)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/88e879ec9f76d0d7c7cf0d48cf7584ae.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ebd64a7c270e648130882cff8a2fae13.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/c5d8daa32c49df7e6c80604994e95754.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">Development</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Frontend Developer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Build the screens people see and use.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/fe3e06fb2194e0a706e22cf8b237aa5c.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 225, 202)", "--label": "rgb(138, 65, 41)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/cce1581c372849d64456ab06275fc9a7.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e2ddd091d81c39fde2c095c7eac51b7f.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/83a3c04df6588024cbc7df199eff9835.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Data & AI"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Data Analyst</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Clean data and turn it into clear answers.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/d6349740420dbdc81d5a68627704691f.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 222, 241)", "--label": "rgb(131, 45, 99)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/f5b261319f9107e450baf12891fb713e.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/f8a2ed3101bab5fe273457c1708e91d1.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ce7ff7422cf9530b9984505023aa4604.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Design & Product"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">UI/UX Designer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Design and test how people move through a product.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/744d4ca4ed9947f7634878cead18b190.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(223, 234, 201)", "--label": "rgb(62, 98, 43)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/0bf67485ea1bd56b9f5c152439b693af.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/564b902f15b8b4de103bee4a419a8c97.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/0ae00c8fe371bbdf8e4b236f0b58c433.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Cloud & Security"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Cybersecurity Specialist</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Protect systems and investigate suspicious activity.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/bb2004d094c95e41fb1cc7396d583d7a.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 225, 202)", "--label": "rgb(138, 65, 41)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/cab89a50b04099ed8562c1424dca6c41.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e1c0c5aeec3aa3c7f59e8bd36e6727de.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/8ead993e99cc974011e4ff79ae2f75b2.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Data & AI"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">AI Application Developer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Put language models to work inside an app.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e14be192198ba587427c1b5671f94eff.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(216, 236, 238)", "--label": "rgb(36, 89, 98)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/b32eaa218e9d69f1a3f0571ea20e7c90.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/512e0143bd78469aee9498f85588b076.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/4cd48bb34771553e7409945b38060a4d.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Content & Media"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Video Editor</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Turn footage and audio into a finished story.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/90608bbdc71602009efc690454616f45.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 222, 241)", "--label": "rgb(131, 45, 99)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/2079ad25078fd6db8349a1ca2d8e8cfd.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/04a769e2db8cc3906020ca292607e6bf.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/27102e69b1184c81236a408de4da78a1.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Design & Product"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Product Manager</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Decide what to build and how to measure it.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/f6cdb9a37f6e37ec56731c229bf6779a.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(223, 234, 201)", "--label": "rgb(62, 98, 43)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ae6b9eb06b678c7f8d2abf07cd5193d5.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/3260f4b7f82c5b0dc7fa8957c7baed44.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/1d88a99f21a75a99b0547754aede6a39.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Cloud & Security"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Cloud Engineer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Deploy and manage infrastructure in the cloud.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/a21c26e159cf3e930f6e662312e3842a.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(255, 238, 183)", "--label": "rgb(119, 85, 22)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e0cfdb758a09b2549a59633b2aeedd8e.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/25150143126de9f7cf8cb2b6ae5eb0e0.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/adad1e663d91bcf9ab568b239a10a968.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Business & Marketing"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Digital Marketing</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Plan campaigns and track how people convert.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/b69c450871c87b5479112d8c19f63447.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 225, 202)", "--label": "rgb(138, 65, 41)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/88265677b20e15916881558f04ff9291.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/cab89a50b04099ed8562c1424dca6c41.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/9d9d4fbecda3cfd8354f8d5affd4a533.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Data & AI"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Machine Learning Engineer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Train models and evaluate their predictions.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/0a443451a514967bad1fabaeabd1e04d.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(232, 225, 252)", "--label": "rgb(76, 50, 131)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/544170f98cacc68ba48d6274c19ed296.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/dfcc9e0d408e5a9e3283d12ed1f44072.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/1d80dabc3f066f2e19395919a886c7e6.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">Development</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Mobile Developer (iOS)</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Build apps for Apple devices with Swift.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/965febe6291682bb268bdd5b414932a7.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(216, 236, 238)", "--label": "rgb(36, 89, 98)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ab6fa52586aca2d3717980ebccd247aa.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/1f59e6237f05faea5184be3ec7545bff.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/79a80fdd0c5558713a47d9bc207fe6e5.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Content & Media"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Content Creator</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Create and publish stories for an audience.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/7b1f71bc47ac5fb6751df2bb4fd07234.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                  </div>
                  <div className="cp-set grid [gap:10px] [padding-bottom:10px]" aria-hidden="true">
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(232, 225, 252)", "--label": "rgb(76, 50, 131)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/88e879ec9f76d0d7c7cf0d48cf7584ae.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ebd64a7c270e648130882cff8a2fae13.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/c5d8daa32c49df7e6c80604994e95754.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">Development</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Frontend Developer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Build the screens people see and use.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/fe3e06fb2194e0a706e22cf8b237aa5c.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 225, 202)", "--label": "rgb(138, 65, 41)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/cce1581c372849d64456ab06275fc9a7.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e2ddd091d81c39fde2c095c7eac51b7f.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/83a3c04df6588024cbc7df199eff9835.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Data & AI"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Data Analyst</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Clean data and turn it into clear answers.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/d6349740420dbdc81d5a68627704691f.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 222, 241)", "--label": "rgb(131, 45, 99)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/f5b261319f9107e450baf12891fb713e.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/f8a2ed3101bab5fe273457c1708e91d1.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ce7ff7422cf9530b9984505023aa4604.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Design & Product"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">UI/UX Designer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Design and test how people move through a product.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/744d4ca4ed9947f7634878cead18b190.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(223, 234, 201)", "--label": "rgb(62, 98, 43)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/0bf67485ea1bd56b9f5c152439b693af.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/564b902f15b8b4de103bee4a419a8c97.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/0ae00c8fe371bbdf8e4b236f0b58c433.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Cloud & Security"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Cybersecurity Specialist</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Protect systems and investigate suspicious activity.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/bb2004d094c95e41fb1cc7396d583d7a.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 225, 202)", "--label": "rgb(138, 65, 41)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/cab89a50b04099ed8562c1424dca6c41.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e1c0c5aeec3aa3c7f59e8bd36e6727de.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/8ead993e99cc974011e4ff79ae2f75b2.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Data & AI"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">AI Application Developer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Put language models to work inside an app.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e14be192198ba587427c1b5671f94eff.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(216, 236, 238)", "--label": "rgb(36, 89, 98)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/b32eaa218e9d69f1a3f0571ea20e7c90.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/512e0143bd78469aee9498f85588b076.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/4cd48bb34771553e7409945b38060a4d.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Content & Media"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Video Editor</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Turn footage and audio into a finished story.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/90608bbdc71602009efc690454616f45.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 222, 241)", "--label": "rgb(131, 45, 99)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/2079ad25078fd6db8349a1ca2d8e8cfd.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/04a769e2db8cc3906020ca292607e6bf.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/27102e69b1184c81236a408de4da78a1.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Design & Product"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Product Manager</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Decide what to build and how to measure it.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/f6cdb9a37f6e37ec56731c229bf6779a.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(223, 234, 201)", "--label": "rgb(62, 98, 43)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ae6b9eb06b678c7f8d2abf07cd5193d5.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/3260f4b7f82c5b0dc7fa8957c7baed44.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/1d88a99f21a75a99b0547754aede6a39.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Cloud & Security"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Cloud Engineer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Deploy and manage infrastructure in the cloud.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/a21c26e159cf3e930f6e662312e3842a.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(255, 238, 183)", "--label": "rgb(119, 85, 22)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/e0cfdb758a09b2549a59633b2aeedd8e.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/25150143126de9f7cf8cb2b6ae5eb0e0.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/adad1e663d91bcf9ab568b239a10a968.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Business & Marketing"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Digital Marketing</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Plan campaigns and track how people convert.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/b69c450871c87b5479112d8c19f63447.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(248, 225, 202)", "--label": "rgb(138, 65, 41)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/88265677b20e15916881558f04ff9291.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/cab89a50b04099ed8562c1424dca6c41.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/9d9d4fbecda3cfd8354f8d5affd4a533.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Data & AI"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Machine Learning Engineer</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Train models and evaluate their predictions.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/0a443451a514967bad1fabaeabd1e04d.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(232, 225, 252)", "--label": "rgb(76, 50, 131)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/544170f98cacc68ba48d6274c19ed296.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/dfcc9e0d408e5a9e3283d12ed1f44072.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/1d80dabc3f066f2e19395919a886c7e6.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">Development</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Mobile Developer (iOS)</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Build apps for Apple devices with Swift.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/965febe6291682bb268bdd5b414932a7.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                    <span className="
                      cp-card relative grid [gap:4px] [align-content:start] [min-height:112px]
                      [padding:12px_84px_14px_14px] [border:1.5px_solid_var(--ink)] [border-radius:14px]
                      [background:#fffdf8] [color:#1d1640]
                    " style={{ "--tint": "rgb(216, 236, 238)", "--label": "rgb(36, 89, 98)" } as CSSProperties}>
                      <span className="
                        flex [gap:5px] [height:20px] items-center [&_img]:[width:18px] [&_img]:[height:18px]
                        [&_img]:[image-rendering:pixelated] [&_img]:object-contain [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/ab6fa52586aca2d3717980ebccd247aa.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/1f59e6237f05faea5184be3ec7545bff.svg" alt="" />
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/79a80fdd0c5558713a47d9bc207fe6e5.svg" alt="" />
                      </span>
                      <span className="[font-size:10.5px] [font-weight:800] [line-height:13px] [color:var(--label)]">{"Content & Media"}</span>
                      <b className="[font-size:18px] [font-weight:700] [line-height:1.12] [letter-spacing:-.03em]">Content Creator</b>
                      <span className="[font-size:12.5px] [line-height:1.4] [color:#5b5670]">Create and publish stories for an audience.</span>
                      <span className="
                        absolute [top:12px] [right:14px] [width:54px] [height:54px] grid [place-items:center]
                        [background:var(--tint)] [border:1.5px_solid_var(--ink)] [border-radius:12px]
                        [&_img]:[width:41px] [&_img]:[height:41px] [&_img]:object-contain
                        [&_img]:[image-rendering:pixelated] [&_img]:block
                      ">
                        <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/7b1f71bc47ac5fb6751df2bb4fd07234.svg" alt="" />
                      </span>
                      <i className="
                        absolute [right:12px] [bottom:10px] grid [place-items:center] [width:24px] [height:24px]
                        [border:1.5px_solid_var(--ink)] [border-radius:50%] [font-style:normal] [font-size:15px]
                        [line-height:1] [.cp-set_.cp-card:first-child_&]:[background:var(--lime)]
                      ">+</i>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
