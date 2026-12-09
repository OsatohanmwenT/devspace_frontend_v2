import type { CSSProperties } from "react";

/* Social proof: a slow strip of proof cards (the set is drawn twice for a seamless loop); hovering a card fills it in, pixel by pixel. Pure CSS. */

const ProofSet = ({ clone = false }: { clone?: boolean }) => (
<div className="flex [gap:14px] [padding-right:14px]" aria-hidden={clone || undefined}>
    <a className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden isolate [width:clamp(240px,19vw,290px)]
      [aspect-ratio:16/9] [border-radius:16px] focus-visible:[outline:3px_solid_var(--blue)]
      focus-visible:[outline-offset:3px] max-[861px]:[width:240px]
    " href="https://technext24.com/2026/05/17/devspace-wins-hult-prize-nigeria-2026/" tabIndex={clone ? -1 : undefined}>
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <span className="
          flex items-center [gap:12px] [&_img]:[height:62px] [&_img]:[width:auto] [&_img]:block
          [&_em]:[padding:4px_9px_3px] [&_em]:[border:1.5px_solid_var(--ink)]
          [&_em]:[border-radius:7px] [&_em]:[background:var(--lime)] [&_em]:[font-size:11px]
          [&_em]:[font-style:normal] [&_em]:[font-weight:700] [&_em]:[letter-spacing:.08em]
          [&_em]:uppercase [&_em]:whitespace-nowrap [&_em]:[rotate:-3deg]
        ">
          <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/d506b04b999112d23c0a1cba1dd1b8c3.png" alt="Hult Prize Nigeria" />
          <em>Winner 2026</em>
        </span>
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(255_255_255_/_.22)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#253bdf", "--ri": "#fff" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">Hult Prize Nigeria</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <svg className="
            [vertical-align:baseline] [display:inline] [height:auto] [image-rendering:pixelated]
            [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_.35))] [width:82%]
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
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">Picked from 609 startups across 44 universities</span>
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </a>
    <a className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden isolate [width:clamp(240px,19vw,290px)]
      [aspect-ratio:16/9] [border-radius:16px] focus-visible:[outline:3px_solid_var(--blue)]
      focus-visible:[outline-offset:3px] max-[861px]:[width:240px]
    " href="https://technext24.com/2026/05/17/devspace-wins-hult-prize-nigeria-2026/" tabIndex={clone ? -1 : undefined}>
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <img className="[max-width:none] [vertical-align:baseline] block [width:74%] [height:auto]" src="/landing/d7d4bd04d6a4910af9f068ba3abc386e.png" alt="Technext" />
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(255_255_255_/_.22)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#10004a", "--ri": "#fff" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">Technext</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <img className="
            [vertical-align:baseline] [display:inline] [width:auto] object-contain
            [filter:drop-shadow(3px_0_0_#f7f6f3)_drop-shadow(-3px_0_0_#f7f6f3)_drop-shadow(0_3px_0_#f7f6f3)_drop-shadow(0_-3px_0_#f7f6f3)]
            [max-height:100%] [max-width:100%]
          " src="/landing/528d115361b93e3f6467791e78142d82.svg" alt="" />
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">Covered Devspace winning Hult Prize Nigeria 2026</span>
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </a>
    <div className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden [color:var(--ink)] isolate
      [width:clamp(240px,19vw,290px)] [aspect-ratio:16/9] [border-radius:16px]
      focus-visible:[outline:3px_solid_var(--blue)] focus-visible:[outline-offset:3px]
      max-[861px]:[width:240px]
    ">
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <span className="
          grid [justify-items:center] [gap:2px] [&_b]:[font-family:var(--display)]
          [&_b]:[font-weight:400] [&_b]:[line-height:.95] [&_small]:[font-family:var(--body)]
          [&_small]:[color:rgb(16_0_74_/_.62)] [&_b]:[font-size:clamp(44px,3.8vw,56px)]
          [&_small]:[font-size:14px]
        ">
          <b>350+</b>
          <small>learners</small>
        </span>
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(16_0_74_/_.16)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#d9fa3e", "--ri": "#10004a" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">Learners</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <span className="
            flex [flex-wrap:nowrap] justify-center [&_i]:grid [&_i]:[border:2px_solid_#fff]
            [&_i]:[border-radius:50%] [&_i]:[background:var(--bg)] [&_i]:overflow-hidden
            [&_i:first-child]:[margin-left:0] [&_img]:[width:100%] [&_img]:[height:100%]
            [&_img]:object-cover [&_img]:block [&_i]:[width:28px] [&_i]:[height:28px]
            [&_i]:[margin-left:-12px] [&_i]:[box-shadow:0_0_0_1.5px_var(--ink)]
          ">
            <i style={{ "--bg": "#ffd84d" } as CSSProperties}>
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/272d61d2640a6cf36700f5579ed35dcc.png" alt="" />
            </i>
            <i style={{ "--bg": "#b8a9ff" } as CSSProperties}>
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/b77f3b4e5eff2db2a451dbc9586bf9fc.png" alt="" />
            </i>
            <i style={{ "--bg": "#bcd0ff" } as CSSProperties}>
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/744877f232e35ec3326e6dcf43f31a6c.png" alt="" />
            </i>
            <i style={{ "--bg": "#ffc59a" } as CSSProperties}>
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/cc6b4fde311f52bd28a80a92f418835d.png" alt="" />
            </i>
            <i style={{ "--bg": "#fff1a8" } as CSSProperties}>
              <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/92b7eb5a6e4dcc3f3e6020396645f273.png" alt="" />
            </i>
          </span>
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">Building their path, one project at a time</span>
      </span>
    </div>
    <div className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden [color:var(--ink)] isolate
      [width:clamp(240px,19vw,290px)] [aspect-ratio:16/9] [border-radius:16px]
      focus-visible:[outline:3px_solid_var(--blue)] focus-visible:[outline-offset:3px]
      max-[861px]:[width:240px]
    ">
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <img className="[vertical-align:baseline] block [width:auto] [height:64px] [max-width:80%]" src="/landing/2c9ea9291fc379a2e96d373c12c5e0fe.svg" alt="Member of the NVIDIA Inception Program" />
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(16_0_74_/_.16)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#76b900", "--ri": "#10004a" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">NVIDIA Inception</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <img className="
            [vertical-align:baseline] [display:inline] [width:auto] object-contain
            [filter:drop-shadow(3px_0_0_#f7f6f3)_drop-shadow(-3px_0_0_#f7f6f3)_drop-shadow(0_3px_0_#f7f6f3)_drop-shadow(0_-3px_0_#f7f6f3)]
            [max-height:100%] [max-width:100%]
          " src="/landing/a34861e34a2378cb0332043067d66d73.webp" alt="" />
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">Member of the NVIDIA Inception Program</span>
      </span>
    </div>
    <a className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden isolate [width:clamp(240px,19vw,290px)]
      [aspect-ratio:16/9] [border-radius:16px] focus-visible:[outline:3px_solid_var(--blue)]
      focus-visible:[outline-offset:3px] max-[861px]:[width:240px]
    " href="https://www.naijapreneur.com/devspace-wins-hult-prize-nigeria-set-for-global-digital-incubator/" tabIndex={clone ? -1 : undefined}>
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <img className="
          [max-width:none] [vertical-align:baseline] block [width:auto] [height:72px]
          [border-radius:12px]
        " src="/landing/f6e9ca14bc8173840ac329462fd9cbbb.png" alt="Naijapreneur" />
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(16_0_74_/_.16)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#b9b3f0", "--ri": "#10004a" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">Naijapreneur</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <svg className="
            [vertical-align:baseline] [display:inline] [height:auto] [image-rendering:pixelated]
            [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_.35))] [width:82%]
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
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">On Devspace heading to the Hult Prize Digital Incubator</span>
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </a>
    <div className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden [color:var(--ink)] isolate
      [width:clamp(240px,19vw,290px)] [aspect-ratio:16/9] [border-radius:16px]
      focus-visible:[outline:3px_solid_var(--blue)] focus-visible:[outline-offset:3px]
      max-[861px]:[width:240px]
    ">
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <span className="
          grid [justify-items:center] [gap:2px] [&_b]:[font-family:var(--display)]
          [&_b]:[font-weight:400] [&_b]:[line-height:.95] [&_small]:[font-family:var(--body)]
          [&_small]:[color:rgb(16_0_74_/_.62)] [&_b]:[font-size:clamp(44px,3.8vw,56px)]
          [&_small]:[font-size:14px]
        ">
          <b>900+</b>
          <small>projects</small>
        </span>
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(16_0_74_/_.16)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#ff7b00", "--ri": "#10004a" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">Projects</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <svg className="
            [vertical-align:baseline] [display:inline] [height:auto] [image-rendering:pixelated]
            [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_.35))] [width:82%]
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
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">Real projects solved on Devspace</span>
      </span>
    </div>
    <div className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden [color:var(--ink)] isolate
      [width:clamp(240px,19vw,290px)] [aspect-ratio:16/9] [border-radius:16px]
      focus-visible:[outline:3px_solid_var(--blue)] focus-visible:[outline-offset:3px]
      max-[861px]:[width:240px]
    ">
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <img className="
          [vertical-align:baseline] block [border-radius:10px] [width:auto] [height:64px]
          [max-width:80%]
        " src="/landing/8a15a15d56ea604381a9a3ec6613b74b.png" alt="Microsoft for Startups" />
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(16_0_74_/_.16)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#cdd9ff", "--ri": "#10004a" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">Microsoft for Startups</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <img className="
            [vertical-align:baseline] [display:inline] [width:auto] object-contain
            [filter:drop-shadow(3px_0_0_#f7f6f3)_drop-shadow(-3px_0_0_#f7f6f3)_drop-shadow(0_3px_0_#f7f6f3)_drop-shadow(0_-3px_0_#f7f6f3)]
            [max-height:100%] [max-width:100%]
          " src="/landing/2dcaaee12f1fb853f9885b4246016f7f.webp" alt="" />
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">Building with Microsoft for Startups</span>
      </span>
    </div>
    <a className="
      sp-card relative block [flex:none] [border:2px_solid_var(--ink)] [background:#fff]
      [box-shadow:0_5px_0_var(--ink)] overflow-hidden isolate [width:clamp(240px,19vw,290px)]
      [aspect-ratio:16/9] [border-radius:16px] focus-visible:[outline:3px_solid_var(--blue)]
      focus-visible:[outline-offset:3px] max-[861px]:[width:240px]
    " href="https://www.thenigerianvoice.com/amp/news/367861/devspace-wins-hult-prize-nigeria-2026-moves-to-global-stage.html" tabIndex={clone ? -1 : undefined}>
      <span className="
        sp-face absolute [inset:0] flex flex-col items-center justify-center text-center
        [padding:14px_16px_30px] [&:not(:has(.sp-cta))]:[padding-bottom:14px]
      ">
        <b className="
          [font-size:clamp(22px,1.9vw,28px)] [font-weight:700] [letter-spacing:-.035em]
          [line-height:1]
        ">
          The Nigerian
          <br />
          Voice
        </b>
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className="
        sp-rev absolute [inset:0] flex-col justify-start z-[2] [background:var(--rb)]
        [color:var(--ri)] [-webkit-mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [mask-image:url(/landing/c21d924ddbecec5c858fc2e76cd6ca2d.png)]
        [-webkit-mask-size:1000%_100%] [mask-size:1000%_100%] [-webkit-mask-repeat:no-repeat]
        [mask-repeat:no-repeat] [-webkit-mask-position:0%_0] [mask-position:0%_0]
        [transition:-webkit-mask-position_.4s_steps(9,end),mask-position_.4s_steps(9,end)] grid
        [align-items:start] text-left [padding:14px_14px_12px_16px] [gap:6px_10px]
        [grid-template-columns:minmax(0,1fr)_38%] [grid-template-rows:auto_1fr_auto]
        [justify-items:start] before:[content:''] before:absolute before:[inset:0] before:z-[-1]
        before:[background:radial-gradient(circle_at_1px_1px,rgb(16_0_74_/_.16)_1px,transparent_1.5px)_0_0/12px_12px]
        [.sp-card:hover_&]:[-webkit-mask-position:100%_0]
        [.sp-card:hover_&]:[mask-position:100%_0]
        [.sp-card:focus-visible_&]:[-webkit-mask-position:100%_0]
        [.sp-card:focus-visible_&]:[mask-position:100%_0] motion-reduce:[transition:none]
      " style={{ "--rb": "#ffd23f", "--ri": "#10004a" } as CSSProperties} aria-hidden="true">
        <span className="
          [font-weight:700] [letter-spacing:.08em] uppercase [opacity:.8] [font-size:11px]
          [grid-column:1]
        ">The Nigerian Voice</span>
        <span className="
          [flex:1] [min-height:0] grid [place-items:center] [width:100%] [grid-column:2]
          [grid-row:1/4] [height:100%]
        ">
          <svg className="
            [vertical-align:baseline] [display:inline] [height:auto] [image-rendering:pixelated]
            [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_.35))] [width:82%]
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
        </span>
        <span className="
          [font-weight:500] [font-size:14px] [line-height:1.3] [text-wrap:pretty] [grid-column:1]
          [grid-row:2] [margin:0]
        ">On Devspace moving to the global stage</span>
        <span className="
          sp-cta absolute [left:0] [right:0] [bottom:16px] inline-flex items-center justify-center
          [gap:6px] [font-size:13px] [font-weight:600] [opacity:.62] [&_svg]:[width:12px]
          [&_svg]:[height:12px] [.sp-rev_&]:[opacity:.85] [.sp-face_&]:[bottom:10px]
          [.sp-face_&]:[font-size:12px] [.sp-rev_&]:[position:static] [.sp-rev_&]:[grid-column:1]
          [.sp-rev_&]:[grid-row:3] [.sp-rev_&]:justify-start [.sp-rev_&]:[font-size:12px]
        ">
          Read story
          <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </a>
  </div>
);

export default function Proof() {
  return (
    <section className="
      z-[6] [margin:56px_0_0] [--ink:#10004a] [--blue:#253bdf] [--paper:#f7f6f3]
      [--lime:#d9fa3e]
      [--ui:var(--font-stack-sans),_var(--font-inter),_system-ui,_-apple-system,_'Segoe_UI',_sans-serif]
      [--body:var(--font-rubik),_var(--font-inter),_system-ui,_sans-serif]
      [--ease:cubic-bezier(0.16,_1,_0.3,_1)] [--inset:clamp(8px,_1.1vw,_16px)] [--nav-h:64px]
      [--stk:3px] [--display:var(--font-anton),_'Impact',_sans-serif] [--d-weight:400]
      [--d-case:uppercase] [--d-size:clamp(44px,_6.1vw,_110px)] [--d-lh:1.02] [--d-track:0]
      [--p:0] relative [background:var(--paper)] [color:var(--ink)] [font-family:var(--ui)]
      [font-size:16px] [-webkit-font-smoothing:antialiased] max-[861px]:[margin-top:40px]
      [&_*]:box-border [&_a]:[color:inherit] [&_a]:no-underline
      [&_:focus-visible]:[outline:2px_solid_var(--lime)] [&_:focus-visible]:[outline-offset:3px]
      [&_:focus-visible]:[border-radius:999px]
      [@media(max-height:_760px)_and_(min-width:_721px)]:[--d-size:clamp(44px,_5.5vw,_94px)]
      max-[721px]:[--d-size:clamp(40px,_13.4vw,_96px)] max-[721px]:[--nav-h:56px]
      motion-reduce:[&_*]:[animation:none]! motion-reduce:[&_*]:[transition:none]!
    " aria-label="Proof so far">
      <div className="
        overflow-hidden [padding:4px_0_10px]
        [-webkit-mask:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]
        [mask:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]
        motion-reduce:[overflow-x:auto]
      ">
        <div className="
          flex [width:max-content] [animation:ld-sp-run_60s_linear_infinite]
          motion-reduce:[animation:none]
        ">
          <ProofSet />
          <ProofSet clone />
        </div>
      </div>
    </section>
  );
}
