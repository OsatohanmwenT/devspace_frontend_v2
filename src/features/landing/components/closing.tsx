import { APP_URL } from "~/config/landing";
import type { CSSProperties } from "react";

/* Closing call to action: plays once on arrival; every sticker can be picked up, thrown and bounced off the edges. Behaviour: behaviors.ts (closing). */

export default function Closing() {
  return (
    <section className="
      v6-cta-block relative flex flex-col items-center [margin:var(--inset)]
      [padding:clamp(80px,_13vh,_150px)_20px_clamp(210px,_34vh,_330px)]
      [border-radius:clamp(16px,_2vw,_28px)] [background:var(--blue)] [color:#fff] text-center
      overflow-hidden [&_h2]:[margin:0] [&_h2]:[font-family:var(--display)]
      [&_h2]:[font-size:clamp(32px,_4.4vw,_76px)] [&_h2]:[font-weight:400]
      [&_h2]:[line-height:1.04] [&_h2]:uppercase [&_h2_span]:block [&_img]:absolute
      [&_img]:[left:50%] [&_img]:[bottom:-9%] [&_img]:[height:clamp(190px,_33vh,_310px)]
      [&_img]:[width:auto] [&_img]:[translate:-50%_0]
      [&_img]:[filter:drop-shadow(3px_0_0_var(--paper))_drop-shadow(-3px_0_0_var(--paper))_drop-shadow(0_3px_0_var(--paper))_drop-shadow(0_-3px_0_var(--paper))]
      [@media(prefers-reduced-motion:_no-preference)]:[&_>_:not(img,_svg)]:[opacity:0]
      [@media(prefers-reduced-motion:_no-preference)]:[&_>_:not(img,_svg)]:[translate:0_16px]
      [@media(prefers-reduced-motion:_no-preference)]:[&_>_:not(img,_svg)]:[transition:opacity_0.5s_ease,_translate_0.7s_var(--ease)]
      [@media(prefers-reduced-motion:_no-preference)]:[&.is-in_>_:not(img,_svg)]:[opacity:1]
      [@media(prefers-reduced-motion:_no-preference)]:[&.is-in_>_:not(img,_svg)]:[translate:0_0]
      [@media(prefers-reduced-motion:_no-preference)]:[&.is-in_>_:nth-child(2)]:[transition-delay:0.1s]
      [@media(prefers-reduced-motion:_no-preference)]:[&.is-in_>_:nth-child(3)]:[transition-delay:0.22s]
      [@media(prefers-reduced-motion:_no-preference)]:[&_img]:[translate:-50%_60%]
      [@media(prefers-reduced-motion:_no-preference)]:[&_img]:[transition:translate_0.9s_var(--ease)_0.4s]
      [@media(prefers-reduced-motion:_no-preference)]:[&.is-in_img]:[translate:-50%_0]
      max-[721px]:[padding-bottom:220px]
    " aria-labelledby="v6-cta-title">
      <p className="
        [margin:0_0_24px] [padding:6px_12px] [border:1.5px_solid_currentColor]
        [border-radius:999px] [font-size:13px] [font-weight:600] [letter-spacing:0.06em] uppercase
      ">Your next chapter</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]" id="v6-cta-title">
        <span>Start with a little direction.</span>
        <span>See how far you can go.</span>
      </h2>
      <a className="
        inline-flex items-center [height:44px] [padding:0_22px] [border:1.5px_solid_var(--ink)]
        [border-radius:999px] [font-size:15px] [font-weight:600] [letter-spacing:-0.01em]
        whitespace-nowrap
        [transition:transform_0.12s_ease,_box-shadow_0.12s_ease,_background-color_0.15s_ease]
        [background:var(--paper)] [color:var(--ink)]! [box-shadow:0_4px_0_var(--ink)]
        hover:[transform:translateY(2px)] hover:[box-shadow:0_2px_0_var(--ink)]
        active:[transform:translateY(4px)] active:[box-shadow:0_0_0_var(--ink)]
        [.v6-cta-block_&]:[margin-top:36px]
      " href={APP_URL}>Find your path</a>
      <svg className="
        v6-px [vertical-align:baseline] [display:inline] [--top:var(--y)] absolute
        [top:var(--top)] [width:calc(clamp(68px,_7.6vw,_122px)_*_var(--k))] [height:auto]
        [rotate:var(--tilt)] [image-rendering:pixelated]
        [animation:ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        [transform:translate(var(--dx,_0px),_var(--dy,_0px))_rotate(var(--lean,_0deg))]
        [transition:scale_0.3s_var(--ease),_filter_0.25s_ease] [will-change:transform] cursor-grab
        [touch-action:none] select-none [-webkit-user-select:none] [left:var(--x)]
        [&.is-dragging]:cursor-grabbing [&.is-dragging]:[animation-play-state:paused]
        [&.is-dragging]:[filter:drop-shadow(0_8px_0_rgb(16_0_74_/_0.4))]
        [&.is-dragging]:[scale:1.14]! [@media(prefers-reduced-motion:_no-preference)]:[opacity:0]
        [@media(prefers-reduced-motion:_no-preference)]:[top:-40%]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[opacity:1]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[animation:ld-v6-fall_1.15s_linear_calc(0.75s_+_var(--i)_*_0.13s)_both,_ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        max-[901px]:[width:calc(clamp(46px,_13vw,_76px)_*_var(--k))] max-[901px]:block
        max-[901px]:[--top:16px] max-[901px]:[left:12px]
      " viewBox="0 0 18 18" shapeRendering="crispEdges" aria-hidden="true" style={{ "--x": "8%", "--y": "13%", "--k": "1.1", "--tilt": "-10deg", "--i": "0" } as CSSProperties}>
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
        v6-px [vertical-align:baseline] [display:inline] [--top:var(--y)] absolute
        [top:var(--top)] [width:calc(clamp(68px,_7.6vw,_122px)_*_var(--k))] [height:auto]
        [rotate:var(--tilt)] [image-rendering:pixelated]
        [animation:ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        [transform:translate(var(--dx,_0px),_var(--dy,_0px))_rotate(var(--lean,_0deg))]
        [transition:scale_0.3s_var(--ease),_filter_0.25s_ease] [will-change:transform] cursor-grab
        [touch-action:none] select-none [-webkit-user-select:none] [left:var(--x)]
        [&.is-dragging]:cursor-grabbing [&.is-dragging]:[animation-play-state:paused]
        [&.is-dragging]:[filter:drop-shadow(0_8px_0_rgb(16_0_74_/_0.4))]
        [&.is-dragging]:[scale:1.14]! [@media(prefers-reduced-motion:_no-preference)]:[opacity:0]
        [@media(prefers-reduced-motion:_no-preference)]:[top:-40%]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[opacity:1]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[animation:ld-v6-fall_1.15s_linear_calc(0.75s_+_var(--i)_*_0.13s)_both,_ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        max-[901px]:[width:calc(clamp(46px,_13vw,_76px)_*_var(--k))] max-[901px]:block
        max-[901px]:[--top:47%] max-[901px]:[left:10px]
      " viewBox="0 0 18 17" shapeRendering="crispEdges" aria-hidden="true" style={{ "--x": "20%", "--y": "44%", "--k": "0.95", "--tilt": "9deg", "--i": "1" } as CSSProperties}>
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
        v6-px [vertical-align:baseline] [display:inline] [--top:var(--y)] absolute
        [top:var(--top)] [width:calc(clamp(68px,_7.6vw,_122px)_*_var(--k))] [height:auto]
        [rotate:var(--tilt)] [image-rendering:pixelated]
        [animation:ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        [transform:translate(var(--dx,_0px),_var(--dy,_0px))_rotate(var(--lean,_0deg))]
        [transition:scale_0.3s_var(--ease),_filter_0.25s_ease] [will-change:transform] cursor-grab
        [touch-action:none] select-none [-webkit-user-select:none] [left:var(--x)]
        [&.is-dragging]:cursor-grabbing [&.is-dragging]:[animation-play-state:paused]
        [&.is-dragging]:[filter:drop-shadow(0_8px_0_rgb(16_0_74_/_0.4))]
        [&.is-dragging]:[scale:1.14]! [@media(prefers-reduced-motion:_no-preference)]:[opacity:0]
        [@media(prefers-reduced-motion:_no-preference)]:[top:-40%]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[opacity:1]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[animation:ld-v6-fall_1.15s_linear_calc(0.75s_+_var(--i)_*_0.13s)_both,_ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        max-[901px]:hidden max-[901px]:[width:calc(clamp(46px,_13vw,_76px)_*_var(--k))]
      " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true" style={{ "--x": "6%", "--y": "66%", "--k": "1", "--tilt": "-6deg", "--i": "2" } as CSSProperties}>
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
        v6-px [vertical-align:baseline] [display:inline] [--top:var(--y)] absolute
        [top:var(--top)] [width:calc(clamp(68px,_7.6vw,_122px)_*_var(--k))] [height:auto]
        [rotate:var(--tilt)] [image-rendering:pixelated]
        [animation:ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        [transform:translate(var(--dx,_0px),_var(--dy,_0px))_rotate(var(--lean,_0deg))]
        [transition:scale_0.3s_var(--ease),_filter_0.25s_ease] [will-change:transform] cursor-grab
        [touch-action:none] select-none [-webkit-user-select:none] [left:var(--x)]
        [&.is-dragging]:cursor-grabbing [&.is-dragging]:[animation-play-state:paused]
        [&.is-dragging]:[filter:drop-shadow(0_8px_0_rgb(16_0_74_/_0.4))]
        [&.is-dragging]:[scale:1.14]! [@media(prefers-reduced-motion:_no-preference)]:[opacity:0]
        [@media(prefers-reduced-motion:_no-preference)]:[top:-40%]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[opacity:1]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[animation:ld-v6-fall_1.15s_linear_calc(0.75s_+_var(--i)_*_0.13s)_both,_ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        max-[901px]:hidden max-[901px]:[width:calc(clamp(46px,_13vw,_76px)_*_var(--k))]
      " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true" style={{ "--x": "25%", "--y": "80%", "--k": "0.8", "--tilt": "7deg", "--i": "3" } as CSSProperties}>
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
      <svg className="
        v6-px [vertical-align:baseline] [display:inline] [--top:var(--y)] absolute
        [top:var(--top)] [width:calc(clamp(68px,_7.6vw,_122px)_*_var(--k))] [height:auto]
        [rotate:var(--tilt)] [image-rendering:pixelated]
        [animation:ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        [transform:translate(var(--dx,_0px),_var(--dy,_0px))_rotate(var(--lean,_0deg))]
        [transition:scale_0.3s_var(--ease),_filter_0.25s_ease] [will-change:transform] cursor-grab
        [touch-action:none] select-none [-webkit-user-select:none] [right:var(--x)]
        [&.is-dragging]:cursor-grabbing [&.is-dragging]:[animation-play-state:paused]
        [&.is-dragging]:[filter:drop-shadow(0_8px_0_rgb(16_0_74_/_0.4))]
        [&.is-dragging]:[scale:1.14]! [@media(prefers-reduced-motion:_no-preference)]:[opacity:0]
        [@media(prefers-reduced-motion:_no-preference)]:[top:-40%]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[opacity:1]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[animation:ld-v6-fall_1.15s_linear_calc(0.75s_+_var(--i)_*_0.13s)_both,_ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        max-[901px]:[width:calc(clamp(46px,_13vw,_76px)_*_var(--k))] max-[901px]:block
        max-[901px]:[--top:16px] max-[901px]:[right:12px]
      " viewBox="0 0 18 16" shapeRendering="crispEdges" aria-hidden="true" style={{ "--x": "9%", "--y": "11%", "--k": "1.05", "--tilt": "13deg", "--i": "4" } as CSSProperties}>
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
      <svg className="
        v6-px [vertical-align:baseline] [display:inline] [--top:var(--y)] absolute
        [top:var(--top)] [width:calc(clamp(68px,_7.6vw,_122px)_*_var(--k))] [height:auto]
        [rotate:var(--tilt)] [image-rendering:pixelated]
        [animation:ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        [transform:translate(var(--dx,_0px),_var(--dy,_0px))_rotate(var(--lean,_0deg))]
        [transition:scale_0.3s_var(--ease),_filter_0.25s_ease] [will-change:transform] cursor-grab
        [touch-action:none] select-none [-webkit-user-select:none] [right:var(--x)]
        [&.is-dragging]:cursor-grabbing [&.is-dragging]:[animation-play-state:paused]
        [&.is-dragging]:[filter:drop-shadow(0_8px_0_rgb(16_0_74_/_0.4))]
        [&.is-dragging]:[scale:1.14]! [@media(prefers-reduced-motion:_no-preference)]:[opacity:0]
        [@media(prefers-reduced-motion:_no-preference)]:[top:-40%]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[opacity:1]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[animation:ld-v6-fall_1.15s_linear_calc(0.75s_+_var(--i)_*_0.13s)_both,_ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        max-[901px]:[width:calc(clamp(46px,_13vw,_76px)_*_var(--k))] max-[901px]:block
        max-[901px]:[--top:47%] max-[901px]:[right:10px]
      " viewBox="0 0 18 15" shapeRendering="crispEdges" aria-hidden="true" style={{ "--x": "20%", "--y": "42%", "--k": "1", "--tilt": "-7deg", "--i": "5" } as CSSProperties}>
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
      <svg className="
        v6-px [vertical-align:baseline] [display:inline] [--top:var(--y)] absolute
        [top:var(--top)] [width:calc(clamp(68px,_7.6vw,_122px)_*_var(--k))] [height:auto]
        [rotate:var(--tilt)] [image-rendering:pixelated]
        [animation:ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        [transform:translate(var(--dx,_0px),_var(--dy,_0px))_rotate(var(--lean,_0deg))]
        [transition:scale_0.3s_var(--ease),_filter_0.25s_ease] [will-change:transform] cursor-grab
        [touch-action:none] select-none [-webkit-user-select:none] [right:var(--x)]
        [&.is-dragging]:cursor-grabbing [&.is-dragging]:[animation-play-state:paused]
        [&.is-dragging]:[filter:drop-shadow(0_8px_0_rgb(16_0_74_/_0.4))]
        [&.is-dragging]:[scale:1.14]! [@media(prefers-reduced-motion:_no-preference)]:[opacity:0]
        [@media(prefers-reduced-motion:_no-preference)]:[top:-40%]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[opacity:1]
        [@media(prefers-reduced-motion:_no-preference)]:[.v6-cta-block.is-in_&]:[animation:ld-v6-fall_1.15s_linear_calc(0.75s_+_var(--i)_*_0.13s)_both,_ld-v6-float_7s_ease-in-out_calc(var(--i)_*_-1.1s)_infinite_alternate]
        max-[901px]:hidden max-[901px]:[width:calc(clamp(46px,_13vw,_76px)_*_var(--k))]
      " viewBox="0 0 18 16" shapeRendering="crispEdges" aria-hidden="true" style={{ "--x": "7%", "--y": "68%", "--k": "0.9", "--tilt": "10deg", "--i": "6" } as CSSProperties}>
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
      <img className="[display:inline] [vertical-align:baseline] [max-width:none]" alt="" src="/landing/2dcaaee12f1fb853f9885b4246016f7f.webp" />
    </section>
  );
}
