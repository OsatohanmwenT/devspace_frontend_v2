import { APP_URL } from "~/config/landing";
import type { CSSProperties } from "react";

/* Portfolio: a phone-sized recap, story cards that turn over by themselves, ending on the learner's portfolio. Behaviour: behaviors.ts (portfolio). */

export default function Portfolio() {
  return (
    <section className="
      fp grid items-center [gap:clamp(40px,6vw,100px)] [max-width:1240px] [margin:0_auto]
      [padding:clamp(70px,11vh,130px)_0_clamp(90px,13vh,150px)] [color:var(--ink)]
      [grid-template-columns:minmax(0,1.2fr)_minmax(0,.8fr)] [&_h2]:[max-width:11em]
      [&_h2]:[margin:16px_0_0] [&_h2]:[font-family:var(--display)]
      [&_h2]:[font-size:clamp(30px,3vw,46px)] [&_h2]:[font-weight:400] [&_h2]:[line-height:1]
      [&_h2]:uppercase max-[861px]:[grid-template-columns:1fr] max-[861px]:[padding-inline:4px]
      [.v6-after_&]:[transition:opacity_.6s_ease] [.v6-after.is-dark_&]:[opacity:.12]
    " aria-labelledby="fp-title">
      <div className="
        [.fp:not(.is-in)_&_>_*]:[opacity:0]
        [.fp.is-in_&_>_*]:[animation:ld-pc-rise_.7s_var(--ease)_calc(var(--d,0)_*_1s)_both]
        [.fp.is-in_&_>_:nth-child(2)]:[--d:.08] [.fp.is-in_&_>_:nth-child(3)]:[--d:.16]
        [.fp.is-in_&_>_:nth-child(4)]:[--d:.24] [.fp.is-in_&_>_:nth-child(5)]:[--d:.32]
        motion-reduce:[.fp_&_>_*]:[opacity:1]! motion-reduce:[.fp_&_>_*]:[animation:none]!
      ">
        <span className="
          inline-flex items-center [gap:9px] [font-size:16px] [font-weight:600]
          [&_em]:[padding:3px_9px] [&_em]:[border-radius:999px] [&_em]:[background:var(--lime)]
          [&_em]:[font-size:12px] [&_em]:[font-style:normal] [&_em]:[font-weight:700]
        ">
          <svg className="
            [vertical-align:baseline] [display:inline] [width:26px] [height:26px]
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
          Portfolio
        </span>
        <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]" id="fp-title">Make your progress something people can see</h2>
        <p className="
          [max-width:30em] [margin:22px_0_0] [font-size:clamp(16px,1.25vw,19px)] [line-height:1.5]
          [color:rgb(16_0_74_/_.78)]
        ">
          Everything you learn and build adds up to a story worth sharing. It ends on a portfolio that proves it.
        </p>
        <p className="
          flex items-center [gap:10px] [margin:18px_0_0] [font-size:15px] [font-weight:600]
          [&_i]:[width:24px] [&_i]:[height:10px] [&_i]:[border:1.5px_solid_var(--ink)]
          [&_i]:[border-radius:99px] [&_i]:[background:var(--lime)]
        ">
          Projects worth showing, not just lessons completed.
        </p>
        <a className="
          [margin-top:28px] [background:var(--ink)] [color:#fff]! inline-flex items-center
          [height:44px] [padding:0_22px] [border:1.5px_solid_var(--ink)] [border-radius:999px]
          [font-size:15px] [font-weight:600] [letter-spacing:-0.01em] whitespace-nowrap
          [transition:transform_0.12s_ease,_box-shadow_0.12s_ease,_background-color_0.15s_ease]
          [.v6-cta-block_&]:[margin-top:36px]
        " href={APP_URL}>Start building yours</a>
      </div>
      <div className="
        relative [padding:18px_0_68px] [.fp_&]:[order:-1] [.fp:not(.is-in)_&_>_*]:[opacity:0]
        max-[861px]:[.fp_&]:[order:0] motion-reduce:[.fp_&_>_*]:[opacity:1]!
        motion-reduce:[.fp_&_>_*]:[animation:none]!
      " aria-label="A learner’s 90-day recap, ending on her portfolio (demo profile)">
        <span className="
          is-a absolute [top:18px] [left:0] [right:0] [height:clamp(440px,60vh,560px)]
          [border:2px_solid_var(--ink)] [border-radius:clamp(24px,2.6vw,38px)]
          [box-shadow:0_6px_0_var(--ink)] [&.is-a]:[translate:16px_14px] [&.is-a]:[rotate:2deg]
          [&.is-a]:[background:var(--lime)] [&.is-b]:[translate:-10px_22px]
          [&.is-b]:[rotate:-2.5deg] [&.is-b]:[background:#b9b3f0]
          [.fp.is-in_&.is-a]:[animation:ld-fw-fan_.8s_var(--ease)_.5s_both]
          [.fp.is-in_&.is-b]:[animation:ld-fw-fan_.8s_var(--ease)_.62s_both]
          max-[861px]:[height:min(600px,130vw)]
        " aria-hidden="true" />
        <span className="
          is-b absolute [top:18px] [left:0] [right:0] [height:clamp(440px,60vh,560px)]
          [border:2px_solid_var(--ink)] [border-radius:clamp(24px,2.6vw,38px)]
          [box-shadow:0_6px_0_var(--ink)] [&.is-a]:[translate:16px_14px] [&.is-a]:[rotate:2deg]
          [&.is-a]:[background:var(--lime)] [&.is-b]:[translate:-10px_22px]
          [&.is-b]:[rotate:-2.5deg] [&.is-b]:[background:#b9b3f0]
          [.fp.is-in_&.is-a]:[animation:ld-fw-fan_.8s_var(--ease)_.5s_both]
          [.fp.is-in_&.is-b]:[animation:ld-fw-fan_.8s_var(--ease)_.62s_both]
          max-[861px]:[height:min(600px,130vw)]
        " aria-hidden="true" />
        <div className="
          relative z-[2] [height:clamp(440px,60vh,560px)] [border:2px_solid_var(--ink)]
          [border-radius:clamp(24px,2.6vw,38px)] [box-shadow:0_6px_0_var(--ink)] overflow-hidden
          [.fp.is-in_&]:[animation:ld-fp-land_.8s_var(--ease)_.15s_both]
          max-[861px]:[height:min(600px,130vw)]
        ">
          <div className="
            fw-screen relative [height:100%] overflow-hidden [border-radius:inherit]
            [background:var(--blue)] isolate
          ">
            <div className="
              fw-ticks absolute z-[5] [top:20px] [left:28px] [right:28px] flex [gap:5px] [&_i]:[flex:1]
              [&_i]:[height:4px] [&_i]:[border-radius:9px] [&_i]:[background:rgb(255_255_255_/_.35)]
              [&_i]:overflow-hidden [&_b]:block [&_b]:[height:100%] [&_b]:[background:#fff]
              [&_b]:[transform-origin:left] [&_b]:[scale:0_1] [&_i.is-past_b]:[scale:1_1]
              [.fp.is-live_&_i.is-now_b]:[animation:ld-fw-tick_var(--dur,4200ms)_linear_both]
              [.fp.is-end_&_i.is-now_b]:[animation:none] [.fp.is-end_&_i.is-now_b]:[scale:1_1]
              [.fw-screen.is-light_&_i]:[background:rgb(16_0_74_/_.18)]
              [.fw-screen.is-light_&_b]:[background:var(--ink)]
            " aria-hidden="true">
              <i>
                <b />
              </i>
              <i>
                <b />
              </i>
              <i>
                <b />
              </i>
              <i>
                <b />
              </i>
              <i>
                <b />
              </i>
              <i>
                <b />
              </i>
            </div>
            <div className="
              absolute z-[5] [top:36px] [left:28px] [right:28px] flex items-center [gap:8px]
              [font-size:13px] [color:#fff] [.fw-screen.is-light_&]:[color:var(--ink)]
              [&_b]:[font-weight:600] [&_em]:[font-style:normal] [&_em]:[opacity:.7]
            ">
              <span className="
                grid [place-items:center] [width:28px] [height:28px] [border-radius:50%]
                [background:#8b7cf6] [border:1.5px_solid_#fff] [font-size:10px] [font-weight:700]
              " aria-hidden="true">AO</span>
              <b>Ada’s recap</b>
              <em>90 days</em>
            </div>
            <div className="
              fw-card is-intro is-on absolute [inset:0] grid
              [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] items-center [align-content:center]
              [gap:clamp(20px,3vw,44px)] [padding:88px_clamp(28px,3.6vw,52px)_40px] box-border
              [color:#fff] [opacity:0] invisible [transition:opacity_.35s_ease,visibility_0s_.35s]
              [&.is-on]:[opacity:1] [&.is-on]:[visibility:visible]
              [&.is-on]:[transition:opacity_.35s_ease]
              [&.is-intro]:[grid-template-columns:minmax(0,1fr)] [&.is-intro]:[align-content:start]
              [&.is-intro]:[gap:14px] [&.is-intro]:[padding-top:104px] [&.is-intro_>_*]:[max-width:58%]
              [&.is-type]:[grid-template-columns:minmax(0,1fr)] [&.is-type]:[justify-items:center]
              [&.is-type]:text-center [&.is-type]:[gap:12px] [&.is-ship]:[background:var(--ink)]
              [&.is-skills]:[background:var(--lime)] [&.is-skills]:[color:var(--ink)]
              [&.is-type]:[background:#b9b3f0] [&.is-type]:[color:var(--ink)]
              [&.is-best]:[background:#ff7b00] [&.is-best]:[color:var(--ink)]
              [&.is-port]:[background:#f7f6f3] [&.is-port]:[color:var(--ink)]
              max-[861px]:[grid-template-columns:minmax(0,1fr)] max-[861px]:[align-content:center]
              max-[861px]:[gap:16px] max-[861px]:[padding:80px_22px_30px]
              max-[861px]:[&.is-port]:[align-content:start] max-[861px]:[&.is-port]:[padding-top:84px]
              max-[861px]:[&.is-intro_>_*]:[max-width:none] motion-reduce:[animation:none]!
              motion-reduce:[transition:none]! motion-reduce:[&_*]:[animation:none]!
              motion-reduce:[&_*]:[transition:none]!
            " aria-label="Card 1 of 6">
              <p className="
                [margin:0] [font-size:12px] [font-weight:700] [letter-spacing:.12em] uppercase
                [opacity:.8]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
              " style={{ "--d": "0" } as CSSProperties}>Your first 90 days</p>
              <h3 className="
                [margin:0] [font-size:clamp(44px,4.6vw,72px)] [font-weight:400] [line-height:.96]
                uppercase
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                max-[861px]:[font-size:42px]
              " style={{ "--d": "0.1" } as CSSProperties}>Ada, look how far you’ve come.</h3>
              <p className="
                [margin:0] [font-size:16px] [line-height:1.45] [opacity:.9] [max-width:22em]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                max-[861px]:[.fw-card.is-intro_&]:[max-width:14em]
              " style={{ "--d": "0.25" } as CSSProperties}>38 lessons. 4 projects. 1 portfolio. Let’s look back.</p>
              <img className="
                [vertical-align:baseline] [display:inline] absolute [right:0] [bottom:0] [width:auto]
                [height:64%] [max-width:none] pointer-events-none
                [.fw-card.is-on_&]:[animation:ld-fw-devy_.9s_var(--ease)_.35s_both]
                max-[861px]:[height:34%]
              " src="/landing/c2212ee11b7ffb44f2077ade3135f39e.webp" alt="" />
            </div>
            <div className="
              fw-card is-ship absolute [inset:0] grid
              [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] items-center [align-content:center]
              [gap:clamp(20px,3vw,44px)] [padding:88px_clamp(28px,3.6vw,52px)_40px] box-border
              [color:#fff] [opacity:0] invisible [transition:opacity_.35s_ease,visibility_0s_.35s]
              [&.is-on]:[opacity:1] [&.is-on]:[visibility:visible]
              [&.is-on]:[transition:opacity_.35s_ease]
              [&.is-intro]:[grid-template-columns:minmax(0,1fr)] [&.is-intro]:[align-content:start]
              [&.is-intro]:[gap:14px] [&.is-intro]:[padding-top:104px] [&.is-intro_>_*]:[max-width:58%]
              [&.is-type]:[grid-template-columns:minmax(0,1fr)] [&.is-type]:[justify-items:center]
              [&.is-type]:text-center [&.is-type]:[gap:12px] [&.is-ship]:[background:var(--ink)]
              [&.is-skills]:[background:var(--lime)] [&.is-skills]:[color:var(--ink)]
              [&.is-type]:[background:#b9b3f0] [&.is-type]:[color:var(--ink)]
              [&.is-best]:[background:#ff7b00] [&.is-best]:[color:var(--ink)]
              [&.is-port]:[background:#f7f6f3] [&.is-port]:[color:var(--ink)]
              max-[861px]:[grid-template-columns:minmax(0,1fr)] max-[861px]:[align-content:center]
              max-[861px]:[gap:16px] max-[861px]:[padding:80px_22px_30px]
              max-[861px]:[&.is-port]:[align-content:start] max-[861px]:[&.is-port]:[padding-top:84px]
              max-[861px]:[&.is-intro_>_*]:[max-width:none] motion-reduce:[animation:none]!
              motion-reduce:[transition:none]! motion-reduce:[&_*]:[animation:none]!
              motion-reduce:[&_*]:[transition:none]!
            " aria-label="Card 2 of 6">
              <div className="grid [gap:12px] [justify-items:start] max-[861px]:[.fw-card.is-port_&]:contents">
                <p className="
                  [margin:0] [font-size:12px] [font-weight:700] [letter-spacing:.12em] uppercase
                  [opacity:.8]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                " style={{ "--d": "0" } as CSSProperties}>Projects shipped</p>
                <b className="
                  [--fwn:var(--to)] [counter-reset:fwn_var(--fwn)] block [font-size:clamp(150px,15vw,220px)]
                  [font-weight:400] [line-height:.82] [color:var(--lime)] after:[content:counter(fwn)]
                  [&.is-sm]:inline [&.is-sm]:[font-size:3.2em] [&.is-sm]:[line-height:1]
                  [&.is-sm]:[color:inherit] [&.is-sm]:[vertical-align:-.12em]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                  max-[861px]:[font-size:120px]
                " style={{ "--to": "4", "--d": ".08" } as CSSProperties} />
                <p className="
                  [margin:0] [font-size:16px] [line-height:1.45] [opacity:.9] [max-width:22em]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                  max-[861px]:[.fw-card.is-intro_&]:[max-width:14em]
                " style={{ "--d": "0.3" } as CSSProperties}>Each one public. Each one tested. Each one yours.</p>
              </div>
              <ul className="
                grid [gap:12px] [margin:0] [padding:0] [list-style:none] [font-size:16px] [&_li]:flex
                [&_li]:items-center [&_li]:[gap:10px] [&_li]:[padding:12px_14px]
                [&_li]:[border:1.5px_solid_rgb(255_255_255_/_.18)] [&_li]:[border-radius:12px]
                [&_svg]:[flex:none] [&_svg]:[width:22px] [&_svg]:[height:22px] [&_svg]:[padding:4px]
                [&_svg]:box-border [&_svg]:[border-radius:50%] [&_svg]:[background:var(--lime)]
                [&_svg]:[color:var(--ink)] max-[861px]:[&_li]:[padding:8px_10px]
                max-[861px]:[&_li]:[font-size:14px]
              ">
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.45" } as CSSProperties}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Yearly-hours calculator
                </li>
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.55" } as CSSProperties}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Cleaning a messy sales sheet
                </li>
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.65" } as CSSProperties}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Exam score predictor
                </li>
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.75" } as CSSProperties}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Movie-night picker
                </li>
              </ul>
            </div>
            <div className="
              fw-card is-skills absolute [inset:0] grid
              [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] items-center [align-content:center]
              [gap:clamp(20px,3vw,44px)] [padding:88px_clamp(28px,3.6vw,52px)_40px] box-border
              [color:#fff] [opacity:0] invisible [transition:opacity_.35s_ease,visibility_0s_.35s]
              [&.is-on]:[opacity:1] [&.is-on]:[visibility:visible]
              [&.is-on]:[transition:opacity_.35s_ease]
              [&.is-intro]:[grid-template-columns:minmax(0,1fr)] [&.is-intro]:[align-content:start]
              [&.is-intro]:[gap:14px] [&.is-intro]:[padding-top:104px] [&.is-intro_>_*]:[max-width:58%]
              [&.is-type]:[grid-template-columns:minmax(0,1fr)] [&.is-type]:[justify-items:center]
              [&.is-type]:text-center [&.is-type]:[gap:12px] [&.is-ship]:[background:var(--ink)]
              [&.is-skills]:[background:var(--lime)] [&.is-skills]:[color:var(--ink)]
              [&.is-type]:[background:#b9b3f0] [&.is-type]:[color:var(--ink)]
              [&.is-best]:[background:#ff7b00] [&.is-best]:[color:var(--ink)]
              [&.is-port]:[background:#f7f6f3] [&.is-port]:[color:var(--ink)]
              max-[861px]:[grid-template-columns:minmax(0,1fr)] max-[861px]:[align-content:center]
              max-[861px]:[gap:16px] max-[861px]:[padding:80px_22px_30px]
              max-[861px]:[&.is-port]:[align-content:start] max-[861px]:[&.is-port]:[padding-top:84px]
              max-[861px]:[&.is-intro_>_*]:[max-width:none] motion-reduce:[animation:none]!
              motion-reduce:[transition:none]! motion-reduce:[&_*]:[animation:none]!
              motion-reduce:[&_*]:[transition:none]!
            " data-light="" aria-label="Card 3 of 6">
              <div className="grid [gap:12px] [justify-items:start] max-[861px]:[.fw-card.is-port_&]:contents">
                <p className="
                  [margin:0] [font-size:12px] [font-weight:700] [letter-spacing:.12em] uppercase
                  [opacity:.8]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                " style={{ "--d": "0" } as CSSProperties}>Your top skills</p>
                <h3 className="
                  [margin:0] [font-size:clamp(34px,3.4vw,52px)] [font-weight:400] [line-height:.98]
                  uppercase
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                  max-[861px]:[font-size:32px]
                " style={{ "--d": "0.08" } as CSSProperties}>You live in Python now.</h3>
              </div>
              <ol className="
                grid [gap:12px] [margin:0] [padding:0] [list-style:none] [&_li]:grid
                [&_li]:[grid-template-columns:28px_1fr] [&_li]:[grid-template-rows:auto_10px]
                [&_li]:[gap:4px_10px] [&_li]:items-center [&_span]:[grid-row:1/3]
                [&_span]:[font-family:var(--display)] [&_span]:[font-size:30px] [&_b]:[font-size:15px]
                [&_b]:[font-weight:600] [&_i]:block [&_i]:[width:var(--w)] [&_i]:[height:10px]
                [&_i]:[border-radius:9px] [&_i]:[background:var(--ink)] [&_i]:[transform-origin:left]
                [.fw-card.is-on_&_i]:[animation:ld-fw-bar_.9s_var(--ease)_calc(var(--d)_*_1s_+_.2s)_both]
              ">
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.25", "--w": "100%" } as CSSProperties}>
                  <span>1</span>
                  <b>Python</b>
                  <i />
                </li>
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.35", "--w": "78%" } as CSSProperties}>
                  <span>2</span>
                  <b>Data cleaning</b>
                  <i />
                </li>
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.45", "--w": "61%" } as CSSProperties}>
                  <span>3</span>
                  <b>ML workflow</b>
                  <i />
                </li>
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.55", "--w": "47%" } as CSSProperties}>
                  <span>4</span>
                  <b>Problem framing</b>
                  <i />
                </li>
                <li className="[.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]" style={{ "--d": "0.65", "--w": "34%" } as CSSProperties}>
                  <span>5</span>
                  <b>Git</b>
                  <i />
                </li>
              </ol>
            </div>
            <div className="
              fw-card is-type absolute [inset:0] grid
              [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] items-center [align-content:center]
              [gap:clamp(20px,3vw,44px)] [padding:88px_clamp(28px,3.6vw,52px)_40px] box-border
              [color:#fff] [opacity:0] invisible [transition:opacity_.35s_ease,visibility_0s_.35s]
              [&.is-on]:[opacity:1] [&.is-on]:[visibility:visible]
              [&.is-on]:[transition:opacity_.35s_ease]
              [&.is-intro]:[grid-template-columns:minmax(0,1fr)] [&.is-intro]:[align-content:start]
              [&.is-intro]:[gap:14px] [&.is-intro]:[padding-top:104px] [&.is-intro_>_*]:[max-width:58%]
              [&.is-type]:[grid-template-columns:minmax(0,1fr)] [&.is-type]:[justify-items:center]
              [&.is-type]:text-center [&.is-type]:[gap:12px] [&.is-ship]:[background:var(--ink)]
              [&.is-skills]:[background:var(--lime)] [&.is-skills]:[color:var(--ink)]
              [&.is-type]:[background:#b9b3f0] [&.is-type]:[color:var(--ink)]
              [&.is-best]:[background:#ff7b00] [&.is-best]:[color:var(--ink)]
              [&.is-port]:[background:#f7f6f3] [&.is-port]:[color:var(--ink)]
              max-[861px]:[grid-template-columns:minmax(0,1fr)] max-[861px]:[align-content:center]
              max-[861px]:[gap:16px] max-[861px]:[padding:80px_22px_30px]
              max-[861px]:[&.is-port]:[align-content:start] max-[861px]:[&.is-port]:[padding-top:84px]
              max-[861px]:[&.is-intro_>_*]:[max-width:none] motion-reduce:[animation:none]!
              motion-reduce:[transition:none]! motion-reduce:[&_*]:[animation:none]!
              motion-reduce:[&_*]:[transition:none]!
            " data-light="" aria-label="Card 4 of 6">
              <p className="
                [margin:0] [font-size:12px] [font-weight:700] [letter-spacing:.12em] uppercase
                [opacity:.8]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
              " style={{ "--d": "0" } as CSSProperties}>Your builder type</p>
              <span className="
                grid [place-items:center] [width:120px] [height:120px] [border:2px_solid_var(--ink)]
                [border-radius:50%] [background:#fff] [box-shadow:0_5px_0_var(--ink)]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
              " style={{ "--d": "0.1" } as CSSProperties}>
                <svg className="
                  [vertical-align:baseline] [display:inline] [width:68px] [height:auto]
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
              </span>
              <h3 className="
                [margin:0] [font-size:clamp(44px,4.6vw,72px)] [font-weight:400] [line-height:.96]
                uppercase
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                max-[861px]:[font-size:42px]
              " style={{ "--d": "0.2" } as CSSProperties}>The Fixer</h3>
              <p className="
                [margin:0] [font-size:16px] [line-height:1.45] [opacity:.9] [max-width:22em]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                max-[861px]:[.fw-card.is-intro_&]:[max-width:14em]
              " style={{ "--d": "0.35" } as CSSProperties}>You came back to every failing test until it passed.</p>
              <p className="
                [margin:0] [font-size:17px] [font-weight:600]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
              " style={{ "--d": "0.5" } as CSSProperties}>
                <b className="
                  is-sm [--fwn:var(--to)] [counter-reset:fwn_var(--fwn)] block
                  [font-size:clamp(150px,15vw,220px)] [font-weight:400] [line-height:.82]
                  [color:var(--lime)] after:[content:counter(fwn)] [&.is-sm]:inline
                  [&.is-sm]:[font-size:3.2em] [&.is-sm]:[line-height:1] [&.is-sm]:[color:inherit]
                  [&.is-sm]:[vertical-align:-.12em]
                  [.fw-card.is-on_&]:[animation:ld-fw-count_1.3s_cubic-bezier(.2,.8,.2,1)_.35s_both]
                  max-[861px]:[font-size:120px]
                " style={{ "--to": "117" } as CSSProperties} />
                {" bugs squashed"}
              </p>
            </div>
            <div className="
              fw-card is-best absolute [inset:0] grid
              [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] items-center [align-content:center]
              [gap:clamp(20px,3vw,44px)] [padding:88px_clamp(28px,3.6vw,52px)_40px] box-border
              [color:#fff] [opacity:0] invisible [transition:opacity_.35s_ease,visibility_0s_.35s]
              [&.is-on]:[opacity:1] [&.is-on]:[visibility:visible]
              [&.is-on]:[transition:opacity_.35s_ease]
              [&.is-intro]:[grid-template-columns:minmax(0,1fr)] [&.is-intro]:[align-content:start]
              [&.is-intro]:[gap:14px] [&.is-intro]:[padding-top:104px] [&.is-intro_>_*]:[max-width:58%]
              [&.is-type]:[grid-template-columns:minmax(0,1fr)] [&.is-type]:[justify-items:center]
              [&.is-type]:text-center [&.is-type]:[gap:12px] [&.is-ship]:[background:var(--ink)]
              [&.is-skills]:[background:var(--lime)] [&.is-skills]:[color:var(--ink)]
              [&.is-type]:[background:#b9b3f0] [&.is-type]:[color:var(--ink)]
              [&.is-best]:[background:#ff7b00] [&.is-best]:[color:var(--ink)]
              [&.is-port]:[background:#f7f6f3] [&.is-port]:[color:var(--ink)]
              max-[861px]:[grid-template-columns:minmax(0,1fr)] max-[861px]:[align-content:center]
              max-[861px]:[gap:16px] max-[861px]:[padding:80px_22px_30px]
              max-[861px]:[&.is-port]:[align-content:start] max-[861px]:[&.is-port]:[padding-top:84px]
              max-[861px]:[&.is-intro_>_*]:[max-width:none] motion-reduce:[animation:none]!
              motion-reduce:[transition:none]! motion-reduce:[&_*]:[animation:none]!
              motion-reduce:[&_*]:[transition:none]!
            " data-light="" aria-label="Card 5 of 6">
              <div className="grid [gap:12px] [justify-items:start] max-[861px]:[.fw-card.is-port_&]:contents">
                <p className="
                  [margin:0] [font-size:12px] [font-weight:700] [letter-spacing:.12em] uppercase
                  [opacity:.8]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                " style={{ "--d": "0" } as CSSProperties}>Your most viewed project</p>
                <p className="
                  [margin:0] [font-size:17px] [font-weight:600]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                " style={{ "--d": "0.3" } as CSSProperties}>
                  <b className="
                    is-sm [--fwn:var(--to)] [counter-reset:fwn_var(--fwn)] block
                    [font-size:clamp(150px,15vw,220px)] [font-weight:400] [line-height:.82]
                    [color:var(--lime)] after:[content:counter(fwn)] [&.is-sm]:inline
                    [&.is-sm]:[font-size:3.2em] [&.is-sm]:[line-height:1] [&.is-sm]:[color:inherit]
                    [&.is-sm]:[vertical-align:-.12em]
                    [.fw-card.is-on_&]:[animation:ld-fw-count_1.3s_cubic-bezier(.2,.8,.2,1)_.35s_both]
                    max-[861px]:[font-size:120px]
                  " style={{ "--to": "248" } as CSSProperties} />
                  {" views"}
                </p>
                <p className="
                  [margin:0] [font-size:16px] [line-height:1.45] [opacity:.9] [max-width:22em]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                  max-[861px]:[.fw-card.is-intro_&]:[max-width:14em]
                " style={{ "--d": "0.4" } as CSSProperties}>Saved by 9 people. Not bad for week six.</p>
              </div>
              <figure className="
                [margin:0] [padding:12px] [border:2px_solid_var(--ink)] [border-radius:16px]
                [background:#fff] [box-shadow:0_6px_0_var(--ink)] [rotate:-2deg] [color:#1a1a1a]
                [&_figcaption]:grid [&_figcaption]:[gap:2px] [&_figcaption]:[margin-top:10px]
                [&_b]:[font-size:15px] [&_b]:[font-weight:600] [&_span]:[font-size:12.5px]
                [&_span]:[color:#686968]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
              " style={{ "--d": "0.1" } as CSSProperties}>
                <span className="
                  grid [grid-auto-flow:column] [align-items:end] [gap:10px] [height:150px]
                  [padding:16px_18px_0] [border-radius:10px] [background:#e9f7ef] box-border [&_i]:block
                  [&_i]:[height:var(--h)] [&_i]:[border-radius:5px_5px_0_0] [&_i]:[background:#22c55e]
                  [&_i]:[transform-origin:bottom]
                  [.fw-card.is-on_&_i]:[animation:ld-fp-grow_.6s_var(--ease)_.4s_both]
                  max-[861px]:[height:100px]
                " aria-hidden="true">
                  <i style={{ "--h": "38%" } as CSSProperties} />
                  <i style={{ "--h": "64%" } as CSSProperties} />
                  <i style={{ "--h": "52%" } as CSSProperties} />
                  <i style={{ "--h": "88%" } as CSSProperties} />
                  <i style={{ "--h": "71%" } as CSSProperties} />
                </span>
                <figcaption>
                  <b>Cleaning a messy sales sheet</b>
                  <span>Python · pandas</span>
                </figcaption>
              </figure>
            </div>
            <div className="
              fw-card is-port absolute [inset:0] grid
              [grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] items-center [align-content:center]
              [gap:clamp(20px,3vw,44px)] [padding:88px_clamp(28px,3.6vw,52px)_40px] box-border
              [color:#fff] [opacity:0] invisible [transition:opacity_.35s_ease,visibility_0s_.35s]
              [&.is-on]:[opacity:1] [&.is-on]:[visibility:visible]
              [&.is-on]:[transition:opacity_.35s_ease]
              [&.is-intro]:[grid-template-columns:minmax(0,1fr)] [&.is-intro]:[align-content:start]
              [&.is-intro]:[gap:14px] [&.is-intro]:[padding-top:104px] [&.is-intro_>_*]:[max-width:58%]
              [&.is-type]:[grid-template-columns:minmax(0,1fr)] [&.is-type]:[justify-items:center]
              [&.is-type]:text-center [&.is-type]:[gap:12px] [&.is-ship]:[background:var(--ink)]
              [&.is-skills]:[background:var(--lime)] [&.is-skills]:[color:var(--ink)]
              [&.is-type]:[background:#b9b3f0] [&.is-type]:[color:var(--ink)]
              [&.is-best]:[background:#ff7b00] [&.is-best]:[color:var(--ink)]
              [&.is-port]:[background:#f7f6f3] [&.is-port]:[color:var(--ink)]
              max-[861px]:[grid-template-columns:minmax(0,1fr)] max-[861px]:[align-content:center]
              max-[861px]:[gap:16px] max-[861px]:[padding:80px_22px_30px]
              max-[861px]:[&.is-port]:[align-content:start] max-[861px]:[&.is-port]:[padding-top:84px]
              max-[861px]:[&.is-intro_>_*]:[max-width:none] motion-reduce:[animation:none]!
              motion-reduce:[transition:none]! motion-reduce:[&_*]:[animation:none]!
              motion-reduce:[&_*]:[transition:none]!
            " data-light="" aria-label="Card 6 of 6">
              <div className="grid [gap:12px] [justify-items:start] max-[861px]:[.fw-card.is-port_&]:contents">
                <p className="
                  [margin:0] [font-size:12px] [font-weight:700] [letter-spacing:.12em] uppercase
                  [opacity:.8]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                " style={{ "--d": "0" } as CSSProperties}>And it all lives here</p>
                <h3 className="
                  [margin:0] [font-size:clamp(34px,3.4vw,52px)] [font-weight:400] [line-height:.98]
                  uppercase
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                  max-[861px]:[font-size:32px]
                " style={{ "--d": "0.08" } as CSSProperties}>One page that proves it.</h3>
                <span className="
                  [margin-top:8px] [padding:11px_20px] [border:2px_solid_var(--ink)] [border-radius:99px]
                  [background:var(--lime)] [box-shadow:0_4px_0_var(--ink)] [font-size:15px]
                  [font-weight:600]
                  [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
                  max-[861px]:[.fw-card.is-port_&]:[order:3]
                  max-[861px]:[.fw-card.is-port_&]:[justify-self:start]
                  max-[861px]:[.fw-card.is-port_&]:[margin-top:0]
                " style={{ "--d": "0.3" } as CSSProperties}>Share your page ↗</span>
              </div>
              <div className="
                relative grid [justify-items:start] [gap:3px] [padding:0_16px_16px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fff]
                [box-shadow:0_6px_0_var(--ink)] overflow-hidden [color:#1a1a1a] [rotate:1.5deg]
                [&_>_b]:[margin-top:4px] [&_>_b]:[font-size:17px] [&_>_b]:[font-weight:600]
                [.fw-card.is-on_&]:[animation:ld-fw-up_.6s_var(--ease)_calc(var(--d,0)_*_1s_+_.1s)_both]
              " style={{ "--d": "0.15" } as CSSProperties}>
                <span className="
                  [justify-self:stretch] [height:58px] [margin:0_-16px]
                  [background:linear-gradient(120deg,#8b7cf6_0%,#6366f1_55%,#3b82f6_100%)]
                " aria-hidden="true" />
                <span className="
                  grid [place-items:center] [width:52px] [height:52px] [margin-top:-26px]
                  [border-radius:50%] [background:#8b7cf6] [color:#fff] [font-size:17px] [font-weight:600]
                  [box-shadow:0_0_0_4px_#fff]
                " aria-hidden="true">AO</span>
                <b>Ada Okafor</b>
                <span className="[font-size:12px] [color:#686968]">Machine Learning Engineer in training</span>
                <span className="
                  flex flex-wrap [gap:4px] [margin-top:6px] [&_i]:[padding:3px_8px]
                  [&_i]:[border-radius:99px] [&_i]:[background:#eef1f6] [&_i]:[color:#1d3048]
                  [&_i]:[font-size:11px] [&_i]:[font-style:normal] [&_i]:[font-weight:500]
                ">
                  <i>Python</i>
                  <i>Data cleaning</i>
                  <i>ML workflow</i>
                </span>
                <span className="
                  [justify-self:stretch] grid [grid-template-columns:1fr_1fr] [gap:6px] [margin-top:10px]
                  [&_i]:[height:44px] [&_i]:[border-radius:8px]
                  [&_i]:[border:1.5px_solid_rgb(16_0_74_/_.15)] [&_.is-a]:[background:#1f1f1f]
                  [&_.is-b]:[background:#e9f7ef] [&_.is-c]:[background:#fff4e5]
                  [&_.is-d]:[background:#eef0ff] max-[861px]:hidden
                " aria-hidden="true">
                  <i className="is-a" />
                  <i className="is-b" />
                  <i className="is-c" />
                  <i className="is-d" />
                </span>
                <span className="
                  [margin-top:10px] [padding:4px_9px] [border-radius:8px] [background:#f1f0ec]
                  [font-size:11px] [color:#3730a3]
                ">devspace.dev/u/ada-okafor</span>
              </div>
            </div>
            <button type="button" className="
              fw-tap is-prev absolute z-[4] [top:70px] [bottom:0] [border:0] [background:none]
              [padding:0] cursor-pointer [&.is-prev]:[left:0] [&.is-prev]:[width:32%]
              [&.is-next]:[right:0] [&.is-next]:[width:68%]
              focus-visible:[outline:2px_solid_var(--lime)] focus-visible:[outline-offset:-6px]
              focus-visible:[border-radius:24px]
            " aria-label="Previous card" />
            {" "}
            <button type="button" className="
              fw-tap is-next absolute z-[4] [top:70px] [bottom:0] [border:0] [background:none]
              [padding:0] cursor-pointer [&.is-prev]:[left:0] [&.is-prev]:[width:32%]
              [&.is-next]:[right:0] [&.is-next]:[width:68%]
              focus-visible:[outline:2px_solid_var(--lime)] focus-visible:[outline-offset:-6px]
              focus-visible:[border-radius:24px]
            " aria-label="Next card" />
            {" "}
            <button type="button" className="
              fw-replay absolute z-[6] [left:50%] [bottom:20px] [translate:-50%_0] [padding:7px_14px]
              [border:1.5px_solid_var(--ink)] [border-radius:99px] [background:#fff] [color:var(--ink)]
              [font:600_12.5px_var(--font-rubik),system-ui,sans-serif] cursor-pointer [opacity:0]
              pointer-events-none [transition:opacity_.3s_ease] [.fp.is-end_&]:[opacity:1]
              [.fp.is-end_&]:pointer-events-auto [.fp.is-end_&]:[transition-delay:1.2s]
              max-[861px]:[left:auto] max-[861px]:[right:16px] max-[861px]:[translate:none]
            ">↺ Watch again</button>
          </div>
        </div>
        {" "}
        <svg className="
          is-a [vertical-align:baseline] [display:inline] absolute z-[4]
          [width:clamp(56px,5vw,76px)] [height:auto] [image-rendering:pixelated]
          [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_.3))] [&.is-a]:[rotate:8deg]
          [&.is-a]:[left:auto] [&.is-a]:[bottom:14%] [&.is-a]:[right:-18px] [&.is-a]:[top:auto]
          [&.is-b]:[left:-26px] [&.is-b]:[top:22%] [&.is-b]:[rotate:-10deg] [&.is-b]:[bottom:auto]
          [.fp.is-in_&]:[animation:ld-v6-pop_.6s_var(--ease)_1.1s_both] max-[861px]:hidden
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
        <svg className="
          is-b [vertical-align:baseline] [display:inline] absolute z-[4]
          [width:clamp(56px,5vw,76px)] [height:auto] [image-rendering:pixelated]
          [filter:drop-shadow(0_4px_0_rgb(16_0_74_/_.3))] [&.is-a]:[rotate:8deg]
          [&.is-a]:[left:auto] [&.is-a]:[bottom:14%] [&.is-a]:[right:-18px] [&.is-a]:[top:auto]
          [&.is-b]:[left:-26px] [&.is-b]:[top:22%] [&.is-b]:[rotate:-10deg] [&.is-b]:[bottom:auto]
          [.fp.is-in_&]:[animation:ld-v6-pop_.6s_var(--ease)_1.1s_both] max-[861px]:hidden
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
        <p className="
          absolute z-[3] [bottom:0] [left:0] [right:0] text-center [margin:0] [font-size:12px]
          [font-weight:600] [opacity:.5]
          [.fp.is-in_&]:[animation:ld-v6-pop_.6s_var(--ease)_1.1s_both] motion-reduce:hidden
        " aria-hidden="true">Click the sides to skip</p>
      </div>
    </section>
  );
}
