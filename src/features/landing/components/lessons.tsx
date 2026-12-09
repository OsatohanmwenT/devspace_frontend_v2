import { APP_URL } from "~/config/landing";
import type { CSSProperties } from "react";

/* Lessons: the features turn over by themselves while on screen; picking one resets the turn. */

export default function Lessons() {
  return (
    <section className="
      pa is-flip grid [grid-template-columns:minmax(0,_1fr)_minmax(0,_1.08fr)] items-center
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
    " aria-labelledby="pa-lessons" style={{ "--step": "6500ms" } as CSSProperties}>
      <div className="">
        <span className="
          inline-flex items-center [gap:9px] [font-size:16px] [font-weight:600]
          [&_em]:[padding:3px_9px] [&_em]:[border-radius:999px] [&_em]:[background:var(--lime)]
          [&_em]:[font-size:12px] [&_em]:[font-style:normal] [&_em]:[font-weight:700]
        ">
          <svg className="
            [vertical-align:baseline] [display:inline] [width:26px] [height:26px]
            [image-rendering:pixelated]
          " viewBox="0 0 18 18" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="0" width="14" height="1" fill="#f7f6f3" />
            <rect x="1" y="1" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="1" width="12" height="1" fill="#10004a" />
            <rect x="15" y="1" width="2" height="1" fill="#f7f6f3" />
            <rect x="1" y="2" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="2" width="1" height="1" fill="#10004a" />
            <rect x="3" y="2" width="12" height="1" fill="#253bdf" />
            <rect x="15" y="2" width="1" height="1" fill="#10004a" />
            <rect x="16" y="2" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="3" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="3" width="1" height="1" fill="#10004a" />
            <rect x="3" y="3" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="3" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="3" width="8" height="1" fill="#253bdf" />
            <rect x="13" y="3" width="1" height="1" fill="#d6e4fb" />
            <rect x="14" y="3" width="1" height="1" fill="#253bdf" />
            <rect x="15" y="3" width="1" height="1" fill="#10004a" />
            <rect x="16" y="3" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="4" width="1" height="1" fill="#10004a" />
            <rect x="3" y="4" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="4" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="4" width="2" height="1" fill="#253bdf" />
            <rect x="7" y="4" width="1" height="1" fill="#1f3473" />
            <rect x="8" y="4" width="3" height="1" fill="#253bdf" />
            <rect x="11" y="4" width="1" height="1" fill="#1f3473" />
            <rect x="12" y="4" width="3" height="1" fill="#253bdf" />
            <rect x="15" y="4" width="1" height="1" fill="#10004a" />
            <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="5" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="5" width="1" height="1" fill="#10004a" />
            <rect x="3" y="5" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="5" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="5" width="1" height="1" fill="#253bdf" />
            <rect x="6" y="5" width="7" height="1" fill="#1f3473" />
            <rect x="13" y="5" width="2" height="1" fill="#253bdf" />
            <rect x="15" y="5" width="1" height="1" fill="#10004a" />
            <rect x="16" y="5" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="6" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="6" width="1" height="1" fill="#10004a" />
            <rect x="3" y="6" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="6" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="6" width="1" height="1" fill="#253bdf" />
            <rect x="6" y="6" width="1" height="1" fill="#1f3473" />
            <rect x="7" y="6" width="2" height="1" fill="#10004a" />
            <rect x="9" y="6" width="1" height="1" fill="#1f3473" />
            <rect x="10" y="6" width="2" height="1" fill="#10004a" />
            <rect x="12" y="6" width="1" height="1" fill="#1f3473" />
            <rect x="13" y="6" width="2" height="1" fill="#253bdf" />
            <rect x="15" y="6" width="1" height="1" fill="#10004a" />
            <rect x="16" y="6" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="7" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="7" width="1" height="1" fill="#10004a" />
            <rect x="3" y="7" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="7" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="7" width="1" height="1" fill="#253bdf" />
            <rect x="6" y="7" width="1" height="1" fill="#1f3473" />
            <rect x="7" y="7" width="1" height="1" fill="#ffffff" />
            <rect x="8" y="7" width="1" height="1" fill="#10004a" />
            <rect x="9" y="7" width="1" height="1" fill="#1f3473" />
            <rect x="10" y="7" width="1" height="1" fill="#ffffff" />
            <rect x="11" y="7" width="1" height="1" fill="#10004a" />
            <rect x="12" y="7" width="1" height="1" fill="#1f3473" />
            <rect x="13" y="7" width="2" height="1" fill="#253bdf" />
            <rect x="15" y="7" width="1" height="1" fill="#10004a" />
            <rect x="16" y="7" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="8" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="8" width="1" height="1" fill="#10004a" />
            <rect x="3" y="8" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="8" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="8" width="1" height="1" fill="#253bdf" />
            <rect x="6" y="8" width="7" height="1" fill="#1f3473" />
            <rect x="13" y="8" width="2" height="1" fill="#253bdf" />
            <rect x="15" y="8" width="1" height="1" fill="#10004a" />
            <rect x="16" y="8" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="9" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="9" width="1" height="1" fill="#10004a" />
            <rect x="3" y="9" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="9" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="9" width="1" height="1" fill="#253bdf" />
            <rect x="6" y="9" width="2" height="1" fill="#1f3473" />
            <rect x="8" y="9" width="3" height="1" fill="#b9b3f0" />
            <rect x="11" y="9" width="2" height="1" fill="#1f3473" />
            <rect x="13" y="9" width="2" height="1" fill="#253bdf" />
            <rect x="15" y="9" width="1" height="1" fill="#10004a" />
            <rect x="16" y="9" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="10" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="10" width="1" height="1" fill="#10004a" />
            <rect x="3" y="10" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="10" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="10" width="2" height="1" fill="#253bdf" />
            <rect x="7" y="10" width="5" height="1" fill="#b9b3f0" />
            <rect x="12" y="10" width="3" height="1" fill="#253bdf" />
            <rect x="15" y="10" width="1" height="1" fill="#10004a" />
            <rect x="16" y="10" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="11" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="11" width="1" height="1" fill="#10004a" />
            <rect x="3" y="11" width="1" height="1" fill="#253bdf" />
            <rect x="4" y="11" width="1" height="1" fill="#5c7dff" />
            <rect x="5" y="11" width="10" height="1" fill="#253bdf" />
            <rect x="15" y="11" width="1" height="1" fill="#10004a" />
            <rect x="16" y="11" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="12" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="12" width="1" height="1" fill="#10004a" />
            <rect x="3" y="12" width="11" height="1" fill="#d6e4fb" />
            <rect x="14" y="12" width="2" height="1" fill="#10004a" />
            <rect x="16" y="12" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="13" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="13" width="1" height="1" fill="#10004a" />
            <rect x="3" y="13" width="2" height="1" fill="#ffffff" />
            <rect x="5" y="13" width="1" height="1" fill="#ff3b30" />
            <rect x="6" y="13" width="8" height="1" fill="#ffffff" />
            <rect x="14" y="13" width="2" height="1" fill="#10004a" />
            <rect x="16" y="13" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="14" width="1" height="1" fill="#f7f6f3" />
            <rect x="2" y="14" width="1" height="1" fill="#10004a" />
            <rect x="3" y="14" width="2" height="1" fill="#253bdf" />
            <rect x="5" y="14" width="1" height="1" fill="#ff3b30" />
            <rect x="6" y="14" width="9" height="1" fill="#253bdf" />
            <rect x="15" y="14" width="1" height="1" fill="#10004a" />
            <rect x="16" y="14" width="1" height="1" fill="#f7f6f3" />
            <rect x="1" y="15" width="2" height="1" fill="#f7f6f3" />
            <rect x="3" y="15" width="2" height="1" fill="#10004a" />
            <rect x="5" y="15" width="1" height="1" fill="#ff3b30" />
            <rect x="6" y="15" width="9" height="1" fill="#10004a" />
            <rect x="15" y="15" width="2" height="1" fill="#f7f6f3" />
            <rect x="2" y="16" width="3" height="1" fill="#f7f6f3" />
            <rect x="5" y="16" width="1" height="1" fill="#ff3b30" />
            <rect x="6" y="16" width="10" height="1" fill="#f7f6f3" />
            <rect x="4" y="17" width="3" height="1" fill="#f7f6f3" />
          </svg>
          Lessons
          <em>With Devy</em>
        </span>
        <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]" id="pa-lessons">Lessons that actually stick</h2>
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
              " viewBox="0 0 18 18" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="2" y="0" width="14" height="1" fill="#f7f6f3" />
                <rect x="1" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="1" width="12" height="1" fill="#10004a" />
                <rect x="15" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="1" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="2" width="1" height="1" fill="#10004a" />
                <rect x="3" y="2" width="12" height="1" fill="#253bdf" />
                <rect x="15" y="2" width="1" height="1" fill="#10004a" />
                <rect x="16" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="3" width="1" height="1" fill="#10004a" />
                <rect x="3" y="3" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="3" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="3" width="8" height="1" fill="#253bdf" />
                <rect x="13" y="3" width="1" height="1" fill="#d6e4fb" />
                <rect x="14" y="3" width="1" height="1" fill="#253bdf" />
                <rect x="15" y="3" width="1" height="1" fill="#10004a" />
                <rect x="16" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="4" width="1" height="1" fill="#10004a" />
                <rect x="3" y="4" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="4" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="4" width="2" height="1" fill="#253bdf" />
                <rect x="7" y="4" width="1" height="1" fill="#1f3473" />
                <rect x="8" y="4" width="3" height="1" fill="#253bdf" />
                <rect x="11" y="4" width="1" height="1" fill="#1f3473" />
                <rect x="12" y="4" width="3" height="1" fill="#253bdf" />
                <rect x="15" y="4" width="1" height="1" fill="#10004a" />
                <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="5" width="1" height="1" fill="#10004a" />
                <rect x="3" y="5" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="5" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="5" width="1" height="1" fill="#253bdf" />
                <rect x="6" y="5" width="7" height="1" fill="#1f3473" />
                <rect x="13" y="5" width="2" height="1" fill="#253bdf" />
                <rect x="15" y="5" width="1" height="1" fill="#10004a" />
                <rect x="16" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="6" width="1" height="1" fill="#10004a" />
                <rect x="3" y="6" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="6" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="6" width="1" height="1" fill="#253bdf" />
                <rect x="6" y="6" width="1" height="1" fill="#1f3473" />
                <rect x="7" y="6" width="2" height="1" fill="#10004a" />
                <rect x="9" y="6" width="1" height="1" fill="#1f3473" />
                <rect x="10" y="6" width="2" height="1" fill="#10004a" />
                <rect x="12" y="6" width="1" height="1" fill="#1f3473" />
                <rect x="13" y="6" width="2" height="1" fill="#253bdf" />
                <rect x="15" y="6" width="1" height="1" fill="#10004a" />
                <rect x="16" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="7" width="1" height="1" fill="#10004a" />
                <rect x="3" y="7" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="7" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="7" width="1" height="1" fill="#253bdf" />
                <rect x="6" y="7" width="1" height="1" fill="#1f3473" />
                <rect x="7" y="7" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="7" width="1" height="1" fill="#10004a" />
                <rect x="9" y="7" width="1" height="1" fill="#1f3473" />
                <rect x="10" y="7" width="1" height="1" fill="#ffffff" />
                <rect x="11" y="7" width="1" height="1" fill="#10004a" />
                <rect x="12" y="7" width="1" height="1" fill="#1f3473" />
                <rect x="13" y="7" width="2" height="1" fill="#253bdf" />
                <rect x="15" y="7" width="1" height="1" fill="#10004a" />
                <rect x="16" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="8" width="1" height="1" fill="#10004a" />
                <rect x="3" y="8" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="8" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="8" width="1" height="1" fill="#253bdf" />
                <rect x="6" y="8" width="7" height="1" fill="#1f3473" />
                <rect x="13" y="8" width="2" height="1" fill="#253bdf" />
                <rect x="15" y="8" width="1" height="1" fill="#10004a" />
                <rect x="16" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="9" width="1" height="1" fill="#10004a" />
                <rect x="3" y="9" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="9" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="9" width="1" height="1" fill="#253bdf" />
                <rect x="6" y="9" width="2" height="1" fill="#1f3473" />
                <rect x="8" y="9" width="3" height="1" fill="#b9b3f0" />
                <rect x="11" y="9" width="2" height="1" fill="#1f3473" />
                <rect x="13" y="9" width="2" height="1" fill="#253bdf" />
                <rect x="15" y="9" width="1" height="1" fill="#10004a" />
                <rect x="16" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="10" width="1" height="1" fill="#10004a" />
                <rect x="3" y="10" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="10" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="10" width="2" height="1" fill="#253bdf" />
                <rect x="7" y="10" width="5" height="1" fill="#b9b3f0" />
                <rect x="12" y="10" width="3" height="1" fill="#253bdf" />
                <rect x="15" y="10" width="1" height="1" fill="#10004a" />
                <rect x="16" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="11" width="1" height="1" fill="#10004a" />
                <rect x="3" y="11" width="1" height="1" fill="#253bdf" />
                <rect x="4" y="11" width="1" height="1" fill="#5c7dff" />
                <rect x="5" y="11" width="10" height="1" fill="#253bdf" />
                <rect x="15" y="11" width="1" height="1" fill="#10004a" />
                <rect x="16" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="12" width="1" height="1" fill="#10004a" />
                <rect x="3" y="12" width="11" height="1" fill="#d6e4fb" />
                <rect x="14" y="12" width="2" height="1" fill="#10004a" />
                <rect x="16" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="13" width="1" height="1" fill="#10004a" />
                <rect x="3" y="13" width="2" height="1" fill="#ffffff" />
                <rect x="5" y="13" width="1" height="1" fill="#ff3b30" />
                <rect x="6" y="13" width="8" height="1" fill="#ffffff" />
                <rect x="14" y="13" width="2" height="1" fill="#10004a" />
                <rect x="16" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="14" width="1" height="1" fill="#10004a" />
                <rect x="3" y="14" width="2" height="1" fill="#253bdf" />
                <rect x="5" y="14" width="1" height="1" fill="#ff3b30" />
                <rect x="6" y="14" width="9" height="1" fill="#253bdf" />
                <rect x="15" y="14" width="1" height="1" fill="#10004a" />
                <rect x="16" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="15" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="15" width="2" height="1" fill="#10004a" />
                <rect x="5" y="15" width="1" height="1" fill="#ff3b30" />
                <rect x="6" y="15" width="9" height="1" fill="#10004a" />
                <rect x="15" y="15" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="16" width="3" height="1" fill="#f7f6f3" />
                <rect x="5" y="16" width="1" height="1" fill="#ff3b30" />
                <rect x="6" y="16" width="10" height="1" fill="#f7f6f3" />
                <rect x="4" y="17" width="3" height="1" fill="#f7f6f3" />
              </svg>
              One idea at a time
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
                  Short explanations in plain words, with diagrams and examples that show how the idea works.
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
                <rect x="5" y="0" width="8" height="1" fill="#f7f6f3" />
                <rect x="4" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="1" width="6" height="1" fill="#10004a" />
                <rect x="12" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="2" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="2" width="1" height="1" fill="#10004a" />
                <rect x="6" y="2" width="6" height="1" fill="#ffd23f" />
                <rect x="12" y="2" width="1" height="1" fill="#10004a" />
                <rect x="13" y="2" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="3" width="1" height="1" fill="#10004a" />
                <rect x="5" y="3" width="2" height="1" fill="#ffd23f" />
                <rect x="7" y="3" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="3" width="5" height="1" fill="#ffd23f" />
                <rect x="13" y="3" width="1" height="1" fill="#10004a" />
                <rect x="14" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="4" width="1" height="1" fill="#10004a" />
                <rect x="5" y="4" width="1" height="1" fill="#ffd23f" />
                <rect x="6" y="4" width="1" height="1" fill="#ffffff" />
                <rect x="7" y="4" width="6" height="1" fill="#ffd23f" />
                <rect x="13" y="4" width="1" height="1" fill="#10004a" />
                <rect x="14" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="5" width="1" height="1" fill="#10004a" />
                <rect x="5" y="5" width="8" height="1" fill="#ffd23f" />
                <rect x="13" y="5" width="1" height="1" fill="#10004a" />
                <rect x="14" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="6" width="1" height="1" fill="#10004a" />
                <rect x="5" y="6" width="8" height="1" fill="#ffd23f" />
                <rect x="13" y="6" width="1" height="1" fill="#10004a" />
                <rect x="14" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="7" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="7" width="1" height="1" fill="#10004a" />
                <rect x="6" y="7" width="2" height="1" fill="#ffd23f" />
                <rect x="8" y="7" width="2" height="1" fill="#10004a" />
                <rect x="10" y="7" width="2" height="1" fill="#ffd23f" />
                <rect x="12" y="7" width="1" height="1" fill="#10004a" />
                <rect x="13" y="7" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="8" width="1" height="1" fill="#10004a" />
                <rect x="6" y="8" width="2" height="1" fill="#ffd23f" />
                <rect x="8" y="8" width="2" height="1" fill="#10004a" />
                <rect x="10" y="8" width="2" height="1" fill="#ffd23f" />
                <rect x="12" y="8" width="1" height="1" fill="#10004a" />
                <rect x="13" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="9" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="9" width="1" height="1" fill="#10004a" />
                <rect x="7" y="9" width="4" height="1" fill="#ffd23f" />
                <rect x="11" y="9" width="1" height="1" fill="#10004a" />
                <rect x="12" y="9" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="6" y="10" width="6" height="1" fill="#10004a" />
                <rect x="12" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="6" y="11" width="1" height="1" fill="#10004a" />
                <rect x="7" y="11" width="4" height="1" fill="#aab3d6" />
                <rect x="11" y="11" width="1" height="1" fill="#10004a" />
                <rect x="12" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="6" y="12" width="6" height="1" fill="#10004a" />
                <rect x="12" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="13" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="13" width="1" height="1" fill="#10004a" />
                <rect x="8" y="13" width="2" height="1" fill="#aab3d6" />
                <rect x="10" y="13" width="1" height="1" fill="#10004a" />
                <rect x="11" y="13" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="8" y="14" width="2" height="1" fill="#10004a" />
                <rect x="10" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="15" width="4" height="1" fill="#f7f6f3" />
              </svg>
              Quick checks as you go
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
                  Answer a question after each idea and know straight away whether you’ve got it.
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
                <rect x="6" y="0" width="6" height="1" fill="#f7f6f3" />
                <rect x="6" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="7" y="1" width="1" height="1" fill="#10004a" />
                <rect x="8" y="1" width="2" height="1" fill="#d9fa3e" />
                <rect x="10" y="1" width="1" height="1" fill="#10004a" />
                <rect x="11" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="2" width="6" height="1" fill="#f7f6f3" />
                <rect x="8" y="2" width="2" height="1" fill="#10004a" />
                <rect x="10" y="2" width="6" height="1" fill="#f7f6f3" />
                <rect x="2" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="3" width="12" height="1" fill="#10004a" />
                <rect x="15" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="4" width="1" height="1" fill="#10004a" />
                <rect x="4" y="4" width="10" height="1" fill="#b9b3f0" />
                <rect x="14" y="4" width="1" height="1" fill="#10004a" />
                <rect x="15" y="4" width="2" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="5" width="2" height="1" fill="#10004a" />
                <rect x="4" y="5" width="1" height="1" fill="#b9b3f0" />
                <rect x="5" y="5" width="2" height="1" fill="#ffffff" />
                <rect x="7" y="5" width="4" height="1" fill="#b9b3f0" />
                <rect x="11" y="5" width="2" height="1" fill="#ffffff" />
                <rect x="13" y="5" width="1" height="1" fill="#b9b3f0" />
                <rect x="14" y="5" width="2" height="1" fill="#10004a" />
                <rect x="16" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="6" width="2" height="1" fill="#10004a" />
                <rect x="4" y="6" width="1" height="1" fill="#b9b3f0" />
                <rect x="5" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="6" y="6" width="1" height="1" fill="#10004a" />
                <rect x="7" y="6" width="4" height="1" fill="#b9b3f0" />
                <rect x="11" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="12" y="6" width="1" height="1" fill="#10004a" />
                <rect x="13" y="6" width="1" height="1" fill="#b9b3f0" />
                <rect x="14" y="6" width="2" height="1" fill="#10004a" />
                <rect x="16" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="7" width="1" height="1" fill="#10004a" />
                <rect x="4" y="7" width="10" height="1" fill="#b9b3f0" />
                <rect x="14" y="7" width="1" height="1" fill="#10004a" />
                <rect x="15" y="7" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="8" width="1" height="1" fill="#10004a" />
                <rect x="4" y="8" width="2" height="1" fill="#b9b3f0" />
                <rect x="6" y="8" width="6" height="1" fill="#10004a" />
                <rect x="12" y="8" width="2" height="1" fill="#b9b3f0" />
                <rect x="14" y="8" width="1" height="1" fill="#10004a" />
                <rect x="15" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="9" width="1" height="1" fill="#10004a" />
                <rect x="4" y="9" width="10" height="1" fill="#b9b3f0" />
                <rect x="14" y="9" width="1" height="1" fill="#10004a" />
                <rect x="15" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="10" width="12" height="1" fill="#10004a" />
                <rect x="15" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="11" width="4" height="1" fill="#f7f6f3" />
                <rect x="6" y="11" width="1" height="1" fill="#10004a" />
                <rect x="7" y="11" width="4" height="1" fill="#253bdf" />
                <rect x="11" y="11" width="1" height="1" fill="#10004a" />
                <rect x="12" y="11" width="4" height="1" fill="#f7f6f3" />
                <rect x="3" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="12" width="10" height="1" fill="#10004a" />
                <rect x="14" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="13" width="1" height="1" fill="#10004a" />
                <rect x="5" y="13" width="8" height="1" fill="#253bdf" />
                <rect x="13" y="13" width="1" height="1" fill="#10004a" />
                <rect x="14" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="14" width="12" height="1" fill="#f7f6f3" />
              </svg>
              Devy, right beside you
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
                  Ask about any answer, any line, any word. Devy explains it without you leaving the lesson.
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
              Hints, not answers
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
                  Stuck on a task? Get a nudge in the right direction, one hint at a time.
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
        [box-shadow:0_6px_0_var(--ink)] isolate [background:var(--ink)]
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
        " viewBox="0 0 18 18" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="0" width="14" height="1" fill="#f7f6f3" />
          <rect x="1" y="1" width="2" height="1" fill="#f7f6f3" />
          <rect x="3" y="1" width="12" height="1" fill="#10004a" />
          <rect x="15" y="1" width="2" height="1" fill="#f7f6f3" />
          <rect x="1" y="2" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="2" width="1" height="1" fill="#10004a" />
          <rect x="3" y="2" width="12" height="1" fill="#253bdf" />
          <rect x="15" y="2" width="1" height="1" fill="#10004a" />
          <rect x="16" y="2" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="3" width="1" height="1" fill="#10004a" />
          <rect x="3" y="3" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="3" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="3" width="8" height="1" fill="#253bdf" />
          <rect x="13" y="3" width="1" height="1" fill="#d6e4fb" />
          <rect x="14" y="3" width="1" height="1" fill="#253bdf" />
          <rect x="15" y="3" width="1" height="1" fill="#10004a" />
          <rect x="16" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="4" width="1" height="1" fill="#10004a" />
          <rect x="3" y="4" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="4" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="4" width="2" height="1" fill="#253bdf" />
          <rect x="7" y="4" width="1" height="1" fill="#1f3473" />
          <rect x="8" y="4" width="3" height="1" fill="#253bdf" />
          <rect x="11" y="4" width="1" height="1" fill="#1f3473" />
          <rect x="12" y="4" width="3" height="1" fill="#253bdf" />
          <rect x="15" y="4" width="1" height="1" fill="#10004a" />
          <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="5" width="1" height="1" fill="#10004a" />
          <rect x="3" y="5" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="5" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="5" width="1" height="1" fill="#253bdf" />
          <rect x="6" y="5" width="7" height="1" fill="#1f3473" />
          <rect x="13" y="5" width="2" height="1" fill="#253bdf" />
          <rect x="15" y="5" width="1" height="1" fill="#10004a" />
          <rect x="16" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="6" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="6" width="1" height="1" fill="#10004a" />
          <rect x="3" y="6" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="6" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="6" width="1" height="1" fill="#253bdf" />
          <rect x="6" y="6" width="1" height="1" fill="#1f3473" />
          <rect x="7" y="6" width="2" height="1" fill="#10004a" />
          <rect x="9" y="6" width="1" height="1" fill="#1f3473" />
          <rect x="10" y="6" width="2" height="1" fill="#10004a" />
          <rect x="12" y="6" width="1" height="1" fill="#1f3473" />
          <rect x="13" y="6" width="2" height="1" fill="#253bdf" />
          <rect x="15" y="6" width="1" height="1" fill="#10004a" />
          <rect x="16" y="6" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="7" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="7" width="1" height="1" fill="#10004a" />
          <rect x="3" y="7" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="7" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="7" width="1" height="1" fill="#253bdf" />
          <rect x="6" y="7" width="1" height="1" fill="#1f3473" />
          <rect x="7" y="7" width="1" height="1" fill="#ffffff" />
          <rect x="8" y="7" width="1" height="1" fill="#10004a" />
          <rect x="9" y="7" width="1" height="1" fill="#1f3473" />
          <rect x="10" y="7" width="1" height="1" fill="#ffffff" />
          <rect x="11" y="7" width="1" height="1" fill="#10004a" />
          <rect x="12" y="7" width="1" height="1" fill="#1f3473" />
          <rect x="13" y="7" width="2" height="1" fill="#253bdf" />
          <rect x="15" y="7" width="1" height="1" fill="#10004a" />
          <rect x="16" y="7" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="8" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="8" width="1" height="1" fill="#10004a" />
          <rect x="3" y="8" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="8" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="8" width="1" height="1" fill="#253bdf" />
          <rect x="6" y="8" width="7" height="1" fill="#1f3473" />
          <rect x="13" y="8" width="2" height="1" fill="#253bdf" />
          <rect x="15" y="8" width="1" height="1" fill="#10004a" />
          <rect x="16" y="8" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="9" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="9" width="1" height="1" fill="#10004a" />
          <rect x="3" y="9" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="9" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="9" width="1" height="1" fill="#253bdf" />
          <rect x="6" y="9" width="2" height="1" fill="#1f3473" />
          <rect x="8" y="9" width="3" height="1" fill="#b9b3f0" />
          <rect x="11" y="9" width="2" height="1" fill="#1f3473" />
          <rect x="13" y="9" width="2" height="1" fill="#253bdf" />
          <rect x="15" y="9" width="1" height="1" fill="#10004a" />
          <rect x="16" y="9" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="10" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="10" width="1" height="1" fill="#10004a" />
          <rect x="3" y="10" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="10" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="10" width="2" height="1" fill="#253bdf" />
          <rect x="7" y="10" width="5" height="1" fill="#b9b3f0" />
          <rect x="12" y="10" width="3" height="1" fill="#253bdf" />
          <rect x="15" y="10" width="1" height="1" fill="#10004a" />
          <rect x="16" y="10" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="11" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="11" width="1" height="1" fill="#10004a" />
          <rect x="3" y="11" width="1" height="1" fill="#253bdf" />
          <rect x="4" y="11" width="1" height="1" fill="#5c7dff" />
          <rect x="5" y="11" width="10" height="1" fill="#253bdf" />
          <rect x="15" y="11" width="1" height="1" fill="#10004a" />
          <rect x="16" y="11" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="12" width="1" height="1" fill="#10004a" />
          <rect x="3" y="12" width="11" height="1" fill="#d6e4fb" />
          <rect x="14" y="12" width="2" height="1" fill="#10004a" />
          <rect x="16" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="13" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="13" width="1" height="1" fill="#10004a" />
          <rect x="3" y="13" width="2" height="1" fill="#ffffff" />
          <rect x="5" y="13" width="1" height="1" fill="#ff3b30" />
          <rect x="6" y="13" width="8" height="1" fill="#ffffff" />
          <rect x="14" y="13" width="2" height="1" fill="#10004a" />
          <rect x="16" y="13" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="14" width="1" height="1" fill="#f7f6f3" />
          <rect x="2" y="14" width="1" height="1" fill="#10004a" />
          <rect x="3" y="14" width="2" height="1" fill="#253bdf" />
          <rect x="5" y="14" width="1" height="1" fill="#ff3b30" />
          <rect x="6" y="14" width="9" height="1" fill="#253bdf" />
          <rect x="15" y="14" width="1" height="1" fill="#10004a" />
          <rect x="16" y="14" width="1" height="1" fill="#f7f6f3" />
          <rect x="1" y="15" width="2" height="1" fill="#f7f6f3" />
          <rect x="3" y="15" width="2" height="1" fill="#10004a" />
          <rect x="5" y="15" width="1" height="1" fill="#ff3b30" />
          <rect x="6" y="15" width="9" height="1" fill="#10004a" />
          <rect x="15" y="15" width="2" height="1" fill="#f7f6f3" />
          <rect x="2" y="16" width="3" height="1" fill="#f7f6f3" />
          <rect x="5" y="16" width="1" height="1" fill="#ff3b30" />
          <rect x="6" y="16" width="10" height="1" fill="#f7f6f3" />
          <rect x="4" y="17" width="3" height="1" fill="#f7f6f3" />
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
        " viewBox="0 0 18 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="0" width="8" height="1" fill="#f7f6f3" />
          <rect x="4" y="1" width="2" height="1" fill="#f7f6f3" />
          <rect x="6" y="1" width="6" height="1" fill="#10004a" />
          <rect x="12" y="1" width="2" height="1" fill="#f7f6f3" />
          <rect x="3" y="2" width="2" height="1" fill="#f7f6f3" />
          <rect x="5" y="2" width="1" height="1" fill="#10004a" />
          <rect x="6" y="2" width="6" height="1" fill="#ffd23f" />
          <rect x="12" y="2" width="1" height="1" fill="#10004a" />
          <rect x="13" y="2" width="2" height="1" fill="#f7f6f3" />
          <rect x="3" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="4" y="3" width="1" height="1" fill="#10004a" />
          <rect x="5" y="3" width="2" height="1" fill="#ffd23f" />
          <rect x="7" y="3" width="1" height="1" fill="#ffffff" />
          <rect x="8" y="3" width="5" height="1" fill="#ffd23f" />
          <rect x="13" y="3" width="1" height="1" fill="#10004a" />
          <rect x="14" y="3" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="4" y="4" width="1" height="1" fill="#10004a" />
          <rect x="5" y="4" width="1" height="1" fill="#ffd23f" />
          <rect x="6" y="4" width="1" height="1" fill="#ffffff" />
          <rect x="7" y="4" width="6" height="1" fill="#ffd23f" />
          <rect x="13" y="4" width="1" height="1" fill="#10004a" />
          <rect x="14" y="4" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="4" y="5" width="1" height="1" fill="#10004a" />
          <rect x="5" y="5" width="8" height="1" fill="#ffd23f" />
          <rect x="13" y="5" width="1" height="1" fill="#10004a" />
          <rect x="14" y="5" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="6" width="1" height="1" fill="#f7f6f3" />
          <rect x="4" y="6" width="1" height="1" fill="#10004a" />
          <rect x="5" y="6" width="8" height="1" fill="#ffd23f" />
          <rect x="13" y="6" width="1" height="1" fill="#10004a" />
          <rect x="14" y="6" width="1" height="1" fill="#f7f6f3" />
          <rect x="3" y="7" width="2" height="1" fill="#f7f6f3" />
          <rect x="5" y="7" width="1" height="1" fill="#10004a" />
          <rect x="6" y="7" width="2" height="1" fill="#ffd23f" />
          <rect x="8" y="7" width="2" height="1" fill="#10004a" />
          <rect x="10" y="7" width="2" height="1" fill="#ffd23f" />
          <rect x="12" y="7" width="1" height="1" fill="#10004a" />
          <rect x="13" y="7" width="2" height="1" fill="#f7f6f3" />
          <rect x="4" y="8" width="1" height="1" fill="#f7f6f3" />
          <rect x="5" y="8" width="1" height="1" fill="#10004a" />
          <rect x="6" y="8" width="2" height="1" fill="#ffd23f" />
          <rect x="8" y="8" width="2" height="1" fill="#10004a" />
          <rect x="10" y="8" width="2" height="1" fill="#ffd23f" />
          <rect x="12" y="8" width="1" height="1" fill="#10004a" />
          <rect x="13" y="8" width="1" height="1" fill="#f7f6f3" />
          <rect x="4" y="9" width="2" height="1" fill="#f7f6f3" />
          <rect x="6" y="9" width="1" height="1" fill="#10004a" />
          <rect x="7" y="9" width="4" height="1" fill="#ffd23f" />
          <rect x="11" y="9" width="1" height="1" fill="#10004a" />
          <rect x="12" y="9" width="2" height="1" fill="#f7f6f3" />
          <rect x="5" y="10" width="1" height="1" fill="#f7f6f3" />
          <rect x="6" y="10" width="6" height="1" fill="#10004a" />
          <rect x="12" y="10" width="1" height="1" fill="#f7f6f3" />
          <rect x="5" y="11" width="1" height="1" fill="#f7f6f3" />
          <rect x="6" y="11" width="1" height="1" fill="#10004a" />
          <rect x="7" y="11" width="4" height="1" fill="#aab3d6" />
          <rect x="11" y="11" width="1" height="1" fill="#10004a" />
          <rect x="12" y="11" width="1" height="1" fill="#f7f6f3" />
          <rect x="5" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="6" y="12" width="6" height="1" fill="#10004a" />
          <rect x="12" y="12" width="1" height="1" fill="#f7f6f3" />
          <rect x="5" y="13" width="2" height="1" fill="#f7f6f3" />
          <rect x="7" y="13" width="1" height="1" fill="#10004a" />
          <rect x="8" y="13" width="2" height="1" fill="#aab3d6" />
          <rect x="10" y="13" width="1" height="1" fill="#10004a" />
          <rect x="11" y="13" width="2" height="1" fill="#f7f6f3" />
          <rect x="6" y="14" width="2" height="1" fill="#f7f6f3" />
          <rect x="8" y="14" width="2" height="1" fill="#10004a" />
          <rect x="10" y="14" width="2" height="1" fill="#f7f6f3" />
          <rect x="7" y="15" width="4" height="1" fill="#f7f6f3" />
        </svg>
        <div className="
          pa-ui is-on absolute [top:11%] [left:50%] [width:min(84%,_480px)] [translate:-50%_0]
          [opacity:0] pointer-events-none [&.is-on]:[opacity:1]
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
            <span className="[color:#3b74f0] [font-size:12px] [font-weight:600] [letter-spacing:0.04em] uppercase">Writing programs</span>
            <b className="[font-size:19px] [font-weight:700] [line-height:1.25]">Variables and expressions</b>
            <p className="[margin:0] [color:#5b5b5b] [line-height:1.5]">
              {"A variable gives a value a useful name. Store it once as "}
              <code>hours_per_week</code>
              , then reuse it.
            </p>
            <div className="
              flex flex-wrap items-center [gap:8px] [padding:14px] [border:1px_solid_#ececea]
              [border-radius:14px] [background:#f7f7f5] [&_span]:[padding:9px_12px]
              [&_span]:[border:1px_solid_#e3e3e1] [&_span]:[border-radius:10px]
              [&_span]:[background:#fff] [&_span]:[font-size:13px] [&_span]:[font-weight:600]
              [&_span_+_span::before]:[content:'→'] [&_span_+_span::before]:[margin:0_8px_0_-14px]
              [&_span_+_span::before]:[color:#3b74f0]
              [.pa-ui.is-on_&_span]:[animation:ld-pc-rise_0.4s_var(--ease)_calc(0.5s_+_var(--i)_*_0.28s)_both]
            ">
              <span style={{ "--i": "0" } as CSSProperties}>Weekly hours</span>
              <span style={{ "--i": "1" } as CSSProperties}>Named variable</span>
              <span style={{ "--i": "2" } as CSSProperties}>Yearly calculation</span>
              <span style={{ "--i": "3" } as CSSProperties}>Printed result</span>
            </div>
            <div className="
              flex items-center [gap:12px] [margin-top:4px] [&.is-win_img]:[width:58px]
              [&.is-win_img]:[height:auto] [&_img]:[width:42px] [&_span]:[padding:11px_14px]
              [&_span]:[border:1px_solid_#bfe6f0] [&_span]:[border-radius:14px]
              [&_span]:[background:#f1fbfd] [&_span]:[font-weight:500]
              [&.is-win_span]:[border-color:#b5e2c6] [&.is-win_span]:[background:#e9f7ef]
              [.pa-ui.is-on_&]:[animation:ld-pc-rise_0.45s_var(--ease)_1.8s_both]
              [.pa-ui.is-on_.pc-tasks_~_&]:[animation:ld-pc-rise_0.45s_var(--ease)_2.3s_both]
            ">
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/863c84d80557067ae1df07ca3eb79f85.svg" />
              <span>Keep an eye on the part you could actually use.</span>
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
            <b className="[font-size:19px] [font-weight:700] [line-height:1.25]">What do computers use variables for?</b>
            <div className="grid [gap:8px]">
              <span className="
                flex justify-between [padding:12px_14px] [border:1px_solid_#e5e5e5] [border-radius:11px]
                [background:#f6f6f5] [font-weight:500]
                [.pa-ui.is-on_&.is-pick]:[animation:ld-pc-pick_0.01s_linear_1.25s_both]
                [&_i]:[color:#1a7f45] [&_i]:[font-style:normal] [&_i]:[font-weight:700] [&_i]:[opacity:0]
                [.pa-ui.is-on_&.is-right]:[animation:ld-pc-right_0.01s_linear_1.25s_both]
                [.pa-ui.is-on_&.is-right_i]:[animation:ld-pc-show_0.2s_ease_1.25s_both]
                motion-reduce:[&_i]:[opacity:1]
              ">To display information on the screen</span>
              <span className="
                is-right flex justify-between [padding:12px_14px] [border:1px_solid_#e5e5e5]
                [border-radius:11px] [background:#f6f6f5] [font-weight:500]
                [.pa-ui.is-on_&.is-pick]:[animation:ld-pc-pick_0.01s_linear_1.25s_both]
                [&_i]:[color:#1a7f45] [&_i]:[font-style:normal] [&_i]:[font-weight:700] [&_i]:[opacity:0]
                [.pa-ui.is-on_&.is-right]:[animation:ld-pc-right_0.01s_linear_1.25s_both]
                [.pa-ui.is-on_&.is-right_i]:[animation:ld-pc-show_0.2s_ease_1.25s_both]
                motion-reduce:[&_i]:[opacity:1]
              ">
                To store information for later use
                <i>✓</i>
              </span>
              <span className="
                flex justify-between [padding:12px_14px] [border:1px_solid_#e5e5e5] [border-radius:11px]
                [background:#f6f6f5] [font-weight:500]
                [.pa-ui.is-on_&.is-pick]:[animation:ld-pc-pick_0.01s_linear_1.25s_both]
                [&_i]:[color:#1a7f45] [&_i]:[font-style:normal] [&_i]:[font-weight:700] [&_i]:[opacity:0]
                [.pa-ui.is-on_&.is-right]:[animation:ld-pc-right_0.01s_linear_1.25s_both]
                [.pa-ui.is-on_&.is-right_i]:[animation:ld-pc-show_0.2s_ease_1.25s_both]
                motion-reduce:[&_i]:[opacity:1]
              ">To make the program run faster</span>
            </div>
            <div className="
              grid [gap:3px] [padding:13px_15px] [border:1px_solid_#b5e2c6] [border-radius:13px]
              [background:#e9f7ef] [line-height:1.45] [&_b]:[color:#1a7f45] [&_b]:[font-size:13px]
              [.pa-ui.is-on_&]:[animation:ld-pc-rise_0.45s_var(--ease)_1.6s_both]
            ">
              <b>Correct</b>
              A variable names a value once so you can reuse it later.
            </div>
            <div className="
              flex items-center [gap:12px] [padding:13px_14px] [border:1px_solid_#e7e7e7]
              [border-radius:13px] [&_span]:grid [&_span]:[gap:3px] [&_span]:[color:#4b4b4b]
              [&_span]:[font-size:14px] [&_span]:[line-height:1.45] [&_b]:[color:#1a1a1a]
              [&_b]:[font-size:15px] [&_img]:[width:34px] [&_img]:[flex:none] [&_em]:[margin-left:auto]
              [&_em]:[padding:7px_11px] [&_em]:[border:1px_solid_#e3e3e1] [&_em]:[border-radius:9px]
              [&_em]:[font-size:13px] [&_em]:[font-style:normal] [&_em]:[font-weight:600]
              [.pa-ui.is-on_&]:[animation:ld-pc-rise_0.45s_var(--ease)_1.85s_both]
            ">
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/863c84d80557067ae1df07ca3eb79f85.svg" />
              <span>
                <b>Want the why?</b>
                Devy can unpack why this answer works.
              </span>
              <em>Ask Devy</em>
            </div>
            <svg className="
              [vertical-align:baseline] [display:inline] absolute [left:var(--x)] [top:var(--y)] z-[2]
              [width:26px] [height:26px] [opacity:0] pointer-events-none
              [.pa-ui.is-on_&]:[animation:ld-pc-cursor_1.2s_cubic-bezier(0.5,_0,_0.2,_1)_var(--d)_both]
            " viewBox="0 0 24 24" aria-hidden="true" style={{ "--x": "52%", "--y": "22%", "--d": "0.5s" } as CSSProperties}>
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
            <div className="
              flex items-center [gap:12px] [&_img]:[width:38px] [&_b]:[font-size:18px] [&_small]:block
              [&_small]:[color:#8a8a88] [&_small]:[font-size:12px]
            ">
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/863c84d80557067ae1df07ca3eb79f85.svg" />
              <span>
                <b>Devy</b>
                <small>Helping with Writing programs</small>
              </span>
            </div>
            <span className="
              is-you [max-width:86%] [padding:12px_15px] [border-radius:15px] [line-height:1.5]
              [&.is-you]:[justify-self:end] [&.is-you]:[background:#e9effd]
              [&.is-devy]:[background:#f3f3f1]
              [.pa-ui.is-on_&.is-you]:[animation:ld-pc-rise_0.45s_var(--ease)_0.5s_both]
              [.pa-ui.is-on_&.is-devy]:[animation:ld-pc-rise_0.45s_var(--ease)_1.5s_both]
            ">Why do we need a variable here?</span>
            <span className="
              is-devy [max-width:86%] [padding:12px_15px] [border-radius:15px] [line-height:1.5]
              [&.is-you]:[justify-self:end] [&.is-you]:[background:#e9effd]
              [&.is-devy]:[background:#f3f3f1]
              [.pa-ui.is-on_&.is-you]:[animation:ld-pc-rise_0.45s_var(--ease)_0.5s_both]
              [.pa-ui.is-on_&.is-devy]:[animation:ld-pc-rise_0.45s_var(--ease)_1.5s_both]
            ">
              {"So you only write the number once. Change "}
              <code>hours_per_week</code>
              {" and every calculation that uses it updates with it."}
            </span>
            <div className="
              flex flex-wrap [gap:7px] [&_span]:[padding:8px_12px] [&_span]:[border:1px_solid_#e3e3e1]
              [&_span]:[border-radius:999px] [&_span]:[font-size:13px]
            ">
              <span>Explain the concept</span>
              <span>Show me the example</span>
            </div>
            <div className="
              flex justify-between [padding:12px_14px] [border:1px_solid_#e3e3e1] [border-radius:999px]
              [color:#8a8a88] [&_i]:grid [&_i]:[place-items:center] [&_i]:[width:26px]
              [&_i]:[height:26px] [&_i]:[margin:-3px_-6px_-3px_0] [&_i]:[border-radius:50%]
              [&_i]:[background:#3b74f0] [&_i]:[color:#fff] [&_i]:[font-style:normal]
            ">
              Ask Devy
              <i>→</i>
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
            <div className="flex items-center justify-between">
              <b className="[font-size:19px] [font-weight:700] [line-height:1.25]">Try the calculation</b>
              <span className="
                is-amber [padding:4px_10px] [border-radius:999px] [background:#eef2ff] [color:#2f4bc9]
                [font-size:12px] [font-weight:600] [&.is-amber]:[background:#fff4d6]
                [&.is-amber]:[color:#a06b00] [&.is-green]:[background:#e8f6ee]
                [&.is-green]:[color:#1a7f45]
              ">Hint 1 of 3</span>
            </div>
            <div className="
              pc-code-mini grid [gap:3px] [padding:14px] [border-radius:12px] [background:#f7f7f5]
              [font-size:13px]
            ">
              <code>hours_per_week = 40</code>
              <code>weeks_per_year = 52</code>
              <code className="[.pc-code-mini_&]:[color:#5f8a45] [.pc-code-mini_&]:italic"># Calculate and print the yearly total</code>
            </div>
            <div className="
              flex items-center [gap:12px] [padding:13px_14px] [border:1px_solid_#f0dfa8]
              [border-radius:13px] [background:#fdf6e3] [&_span]:grid
              [&_span]:[gap:3px] [&_span]:[color:#4b4b4b] [&_span]:[font-size:14px]
              [&_span]:[line-height:1.45] [&_b]:[color:#1a1a1a] [&_b]:[font-size:15px]
              [&_img]:[width:34px] [&_img]:[flex:none]
              [.pa-ui.is-on_&]:[animation:ld-pc-rise_0.5s_var(--ease)_0.6s_both]
            ">
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/863c84d80557067ae1df07ca3eb79f85.svg" />
              <span>
                <b>A nudge, not the answer</b>
                {"Multiplication in Python uses "}
                <code>*</code>
                {". A new variable is just a name, "}
                <code>=</code>
                , and the calculation on the right.
              </span>
            </div>
            <span className="
              [justify-self:start] [padding:9px_14px] [border:1px_solid_#e3e3e1] [border-radius:10px]
              [font-size:14px] [font-weight:600]
            ">Show another hint</span>
            <svg className="
              [vertical-align:baseline] [display:inline] absolute [left:var(--x)] [top:var(--y)] z-[2]
              [width:26px] [height:26px] [opacity:0] pointer-events-none
              [.pa-ui.is-on_&]:[animation:ld-pc-cursor_1.2s_cubic-bezier(0.5,_0,_0.2,_1)_var(--d)_both]
            " viewBox="0 0 24 24" aria-hidden="true" style={{ "--x": "22%", "--y": "65%", "--d": "1.6s" } as CSSProperties}>
              <path d="M4 2.5l15 9.2-6.6 1.5 3.7 6.9-2.6 1.4-3.7-6.9L5 19.3z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
