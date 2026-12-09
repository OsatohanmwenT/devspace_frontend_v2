import type { CSSProperties } from "react";

/* Custom path: while the stage is pinned the scroll types a goal, Devy asks one question, and the route is laid out. Behaviour: behaviors.ts (custom path). */

export default function CustomPath() {
  return (
    <section className="
      cx relative [max-width:1180px] [margin:clamp(40px,8vh,90px)_auto_0]
      [padding-top:clamp(70px,12vh,140px)] [color:#f4f1ff] text-center [&_h2]:[max-width:14em]
      [&_h2]:[margin:0] [&_h2]:[font-family:var(--display)]
      [&_h2]:[font-size:clamp(40px,5.4vw,88px)] [&_h2]:[font-weight:400]
      [&_h2]:[line-height:.98] [&_h2]:uppercase max-[761px]:[padding-inline:4px]
      motion-reduce:[&_*]:[animation:none]! motion-reduce:[&_*]:[transition:none]!
    " id="custom-path" aria-labelledby="cx-title">
      <div className="
        grid [justify-items:center] [.cx:not(.is-in)_&_>_*]:[opacity:0]
        [.cx.is-in_&_>_*]:[animation:ld-pc-rise_.7s_var(--ease)_calc(var(--d,0)_*_1s)_both]
        [.cx.is-in_&_>_:nth-child(2)]:[--d:.08] motion-reduce:[.cx_&_>_*]:[opacity:1]!
      ">
        <span className="
          [font-size:13px] [font-weight:700] [letter-spacing:.14em] uppercase [color:var(--lime)]
          [margin-bottom:18px]
        ">Custom path</span>
        <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]" id="cx-title">
          {"Not on our list? Describe it. "}
          <span className="
            inline-block [padding:0_.18em] [border-radius:.12em] [background:var(--lime)]
            [color:var(--ink)] [rotate:-1.5deg]
          ">Devy builds the path.</span>
        </h2>
      </div>
      <div className="cx-track relative [height:360vh] max-[761px]:[height:340vh] motion-reduce:[height:auto]!">
        <div className="
          sticky [top:0] [height:100vh] grid [place-items:center] motion-reduce:relative
          motion-reduce:[height:auto] motion-reduce:[padding:40px_0]
        ">
          <div className="cx-stage relative [width:min(100%,760px)] [height:min(600px,82svh)]" aria-hidden="true">
            <div className="
              absolute [left:0] [right:0] [top:22%] grid [justify-items:center] [gap:14px]
              [transition:opacity_.45s_ease,translate_.5s_var(--ease)] [&_p]:[margin:0]
              [&_p]:[font-size:clamp(20px,2vw,26px)] [&_p]:[font-weight:600] [&_p]:[color:#fff]
              [.cx-stage.is-talk_&]:[opacity:0] [.cx-stage.is-talk_&]:[translate:0_-24px]
            ">
              <img className="
                [max-width:none] [vertical-align:baseline] [display:inline]
                [height:clamp(130px,20svh,180px)] [width:auto]
                [filter:drop-shadow(0_16px_22px_rgb(0_0_0_/_.45))]
              " src="/landing/9087d3b0bd334a12f0184451050c71ac.webp" alt="" />
              <p className="[margin:1em_0]">What do you want to learn, build, or prepare for?</p>
            </div>
            <div className="
              absolute [left:0] [right:0] [top:0] grid [gap:12px] text-left
              [transition:opacity_.5s_ease,translate_.6s_var(--ease)] [.cx-stage.is-plan_&]:[opacity:0]
              [.cx-stage.is-plan_&]:[translate:0_-40px]
            ">
              <p className="
                is-devy [margin:0] [opacity:0] [translate:0_14px]
                [transition:opacity_.35s_ease,translate_.45s_var(--ease)] [&.is-on]:[opacity:1]
                [&.is-on]:[translate:0_0] [&.is-user]:[justify-self:end] [&.is-user]:[max-width:78%]
                [&.is-user]:[padding:12px_16px] [&.is-user]:[border-radius:16px]
                [&.is-user]:[background:#2563eb] [&.is-user]:[color:#fff] [&.is-user]:[font-size:15.5px]
                [&.is-user]:[font-weight:500] [&.is-devy]:[justify-self:start] [&.is-devy]:[max-width:78%]
                [&.is-devy]:[padding:12px_16px] [&.is-devy]:[border-radius:16px]
                [&.is-devy]:[background:#221d3a] [&.is-devy]:[border:1px_solid_rgb(255_255_255_/_.08)]
                [&.is-devy]:[color:#f1eeff] [&.is-devy]:[font-size:15.5px]
                [.cx-stage:not(.is-talk)_&]:[opacity:0]! max-[761px]:[&.is-user]:[max-width:88%]
                max-[761px]:[&.is-user]:[font-size:14.5px]
              " data-at="0.0">What do you want to learn, build, or prepare for?</p>
              <p className="
                is-user [margin:0] [opacity:0] [translate:0_14px]
                [transition:opacity_.35s_ease,translate_.45s_var(--ease)] [&.is-on]:[opacity:1]
                [&.is-on]:[translate:0_0] [&.is-user]:[justify-self:end] [&.is-user]:[max-width:78%]
                [&.is-user]:[padding:12px_16px] [&.is-user]:[border-radius:16px]
                [&.is-user]:[background:#2563eb] [&.is-user]:[color:#fff] [&.is-user]:[font-size:15.5px]
                [&.is-user]:[font-weight:500] [&.is-devy]:[justify-self:start] [&.is-devy]:[max-width:78%]
                [&.is-devy]:[padding:12px_16px] [&.is-devy]:[border-radius:16px]
                [&.is-devy]:[background:#221d3a] [&.is-devy]:[border:1px_solid_rgb(255_255_255_/_.08)]
                [&.is-devy]:[color:#f1eeff] [&.is-devy]:[font-size:15.5px]
                [.cx-stage:not(.is-talk)_&]:[opacity:0]! max-[761px]:[&.is-user]:[max-width:88%]
                max-[761px]:[&.is-user]:[font-size:14.5px]
              " data-at="0.18">I want to learn how to build fintech apps as a backend dev</p>
              <p className="
                is-devy [margin:0] [opacity:0] [translate:0_14px]
                [transition:opacity_.35s_ease,translate_.45s_var(--ease)] [&.is-on]:[opacity:1]
                [&.is-on]:[translate:0_0] [&.is-user]:[justify-self:end] [&.is-user]:[max-width:78%]
                [&.is-user]:[padding:12px_16px] [&.is-user]:[border-radius:16px]
                [&.is-user]:[background:#2563eb] [&.is-user]:[color:#fff] [&.is-user]:[font-size:15.5px]
                [&.is-user]:[font-weight:500] [&.is-devy]:[justify-self:start] [&.is-devy]:[max-width:78%]
                [&.is-devy]:[padding:12px_16px] [&.is-devy]:[border-radius:16px]
                [&.is-devy]:[background:#221d3a] [&.is-devy]:[border:1px_solid_rgb(255_255_255_/_.08)]
                [&.is-devy]:[color:#f1eeff] [&.is-devy]:[font-size:15.5px]
                [.cx-stage:not(.is-talk)_&]:[opacity:0]! max-[761px]:[&.is-user]:[max-width:88%]
                max-[761px]:[&.is-user]:[font-size:14.5px]
              " data-at="0.22">How familiar are you with this topic?</p>
              <p className="
                is-user [margin:0] [opacity:0] [translate:0_14px]
                [transition:opacity_.35s_ease,translate_.45s_var(--ease)] [&.is-on]:[opacity:1]
                [&.is-on]:[translate:0_0] [&.is-user]:[justify-self:end] [&.is-user]:[max-width:78%]
                [&.is-user]:[padding:12px_16px] [&.is-user]:[border-radius:16px]
                [&.is-user]:[background:#2563eb] [&.is-user]:[color:#fff] [&.is-user]:[font-size:15.5px]
                [&.is-user]:[font-weight:500] [&.is-devy]:[justify-self:start] [&.is-devy]:[max-width:78%]
                [&.is-devy]:[padding:12px_16px] [&.is-devy]:[border-radius:16px]
                [&.is-devy]:[background:#221d3a] [&.is-devy]:[border:1px_solid_rgb(255_255_255_/_.08)]
                [&.is-devy]:[color:#f1eeff] [&.is-devy]:[font-size:15.5px]
                [.cx-stage:not(.is-talk)_&]:[opacity:0]! max-[761px]:[&.is-user]:[max-width:88%]
                max-[761px]:[&.is-user]:[font-size:14.5px]
              " data-at="0.38">I know the basics</p>
            </div>
            <div className="
              cx-plan absolute [left:0] [right:0] [top:0] [max-height:calc(100%_-_80px)] box-border
              [padding:18px_22px] [border:1px_solid_rgb(255_255_255_/_.1)] [border-radius:22px]
              [background:#17122e] text-left [opacity:0] [translate:0_24px] pointer-events-none
              [transition:opacity_.45s_ease,translate_.55s_var(--ease)] flex flex-col [gap:10px]
              overflow-hidden [.cx-stage.is-plan_&]:[opacity:1] [.cx-stage.is-plan_&]:[translate:0_0]
              [.cx-stage.is-route_&]:[opacity:0] [.cx-stage.is-route_&]:[translate:0_-30px]
              max-[761px]:[padding:16px] max-[761px]:[gap:10px]
            ">
              <div className="
                [&_em]:block [&_em]:[font-style:normal] [&_em]:[font-size:11.5px] [&_em]:[font-weight:700]
                [&_em]:[letter-spacing:.12em] [&_em]:uppercase [&_em]:[color:rgb(241_238_255_/_.5)]
                [&_p]:[margin:6px_0_0] [&_p]:[font-size:15px] [&_p]:[line-height:1.4] [&_p]:[color:#fff]
                max-[761px]:[&_p]:[font-size:13.5px]
              ">
                <em>Goal</em>
                <p className="[margin:1em_0]">I want to learn how to build fintech apps as a backend dev</p>
              </div>
              <div className="
                [&_em]:block [&_em]:[font-style:normal] [&_em]:[font-size:11.5px] [&_em]:[font-weight:700]
                [&_em]:[letter-spacing:.12em] [&_em]:uppercase [&_em]:[color:rgb(241_238_255_/_.5)]
                [&_p]:[margin:6px_0_0] [&_p]:[font-size:15px] [&_p]:[line-height:1.4] [&_p]:[color:#fff]
                max-[761px]:[&_p]:[font-size:13.5px]
              ">
                <em>Starting point</em>
                <p className="[margin:1em_0]">
                  We’ll begin from the experience you already have and avoid repeated basics.
                </p>
              </div>
              <div className="
                [&_em]:block [&_em]:[font-style:normal] [&_em]:[font-size:11.5px] [&_em]:[font-weight:700]
                [&_em]:[letter-spacing:.12em] [&_em]:uppercase [&_em]:[color:rgb(241_238_255_/_.5)]
                [&_p]:[margin:6px_0_0] [&_p]:[font-size:15px] [&_p]:[line-height:1.4] [&_p]:[color:#fff]
                max-[761px]:[&_p]:[font-size:13.5px]
              ">
                <em>We’ll focus on</em>
                <ul className="
                  grid [gap:6px] [margin:8px_0_0] [padding:0] [list-style:none] [font-size:14.5px]
                  [color:#fff] [&_li]:flex [&_li]:items-center [&_li]:[gap:10px] [&_svg]:[width:15px]
                  [&_svg]:[height:15px] [&_svg]:[color:#22c55e]
                  [&.is-skip_li]:[color:rgb(241_238_255_/_.55)]
                  [&.is-skip_svg]:[color:rgb(241_238_255_/_.55)] max-[761px]:[font-size:13.5px]
                ">
                  <li>
                    <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                    core concepts
                  </li>
                  <li>
                    <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                    practical patterns
                  </li>
                  <li>
                    <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                    a guided project
                  </li>
                  <li>
                    <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                    review and practice
                  </li>
                </ul>
              </div>
              <div className="
                [&_em]:block [&_em]:[font-style:normal] [&_em]:[font-size:11.5px] [&_em]:[font-weight:700]
                [&_em]:[letter-spacing:.12em] [&_em]:uppercase [&_em]:[color:rgb(241_238_255_/_.5)]
                [&_p]:[margin:6px_0_0] [&_p]:[font-size:15px] [&_p]:[line-height:1.4] [&_p]:[color:#fff]
                max-[761px]:[&_p]:[font-size:13.5px]
              ">
                <em>We’ll skip</em>
                <ul className="
                  is-skip grid [gap:6px] [margin:8px_0_0] [padding:0] [list-style:none] [font-size:14.5px]
                  [color:#fff] [&_li]:flex [&_li]:items-center [&_li]:[gap:10px] [&_svg]:[width:15px]
                  [&_svg]:[height:15px] [&_svg]:[color:#22c55e]
                  [&.is-skip_li]:[color:rgb(241_238_255_/_.55)]
                  [&.is-skip_svg]:[color:rgb(241_238_255_/_.55)] max-[761px]:[font-size:13.5px]
                ">
                  <li>
                    <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M7 7l10 10M17 7 7 17" />
                    </svg>
                    unnecessary beginner material
                  </li>
                </ul>
              </div>
              <div className="
                cx-act flex items-center [gap:16px] [margin-top:4px] [padding-top:12px]
                [border-top:1px_solid_rgb(255_255_255_/_.08)] [.cx-route_&]:[opacity:0]
                [.cx-route_&]:[transition:opacity_.4s_ease] [.cx-route_&.is-on]:[opacity:1]
              ">
                <span className="
                  [flex:1] [padding:11px_0] [border-radius:12px] [background:#3b82f6]
                  [box-shadow:0_3px_0_#1d4ed8] text-center [font-size:15px] [font-weight:700] [color:#fff]
                  [transition:transform_.15s_ease,box-shadow_.15s_ease]
                  [.cx-stage.is-press_.cx-plan_&]:[transform:translateY(3px)]
                  [.cx-stage.is-press_.cx-plan_&]:[box-shadow:none] max-[761px]:[font-size:14px]
                ">Looks good, create path</span>
                <span className="
                  [font-size:14px] [color:rgb(241_238_255_/_.65)] [text-decoration:underline]
                  [text-underline-offset:3px]
                ">Adjust</span>
              </div>
            </div>
            <div className="
              cx-route absolute [left:0] [right:0] [top:0] [max-height:calc(100%_-_80px)] box-border
              [padding:18px_22px] [border:1px_solid_rgb(255_255_255_/_.1)] [border-radius:22px]
              [background:#17122e] text-left [opacity:0] [translate:0_24px] pointer-events-none
              [transition:opacity_.45s_ease,translate_.55s_var(--ease)] flex flex-col [gap:10px]
              overflow-hidden [.cx-stage.is-route_&]:[opacity:1] [.cx-stage.is-route_&]:[translate:0_0]
              max-[761px]:[padding:16px] max-[761px]:[gap:10px] [.cx-stage.is-route_&]:[max-height:100%]
            ">
              <div className="
                cx-start relative [min-height:104px] box-border [padding:14px_120px_14px_18px]
                [border:1px_solid_#3b5bdb] [border-radius:16px] [background:#1c2a63] [&_em]:block
                [&_em]:[font-style:normal] [&_em]:[font-size:11.5px] [&_em]:[font-weight:700]
                [&_em]:[letter-spacing:.12em] [&_em]:uppercase [&_em]:[color:#93b4ff] [&_b]:block
                [&_b]:[margin-top:6px] [&_b]:[font-size:18px] [&_b]:[color:#fff] [&_p]:[margin:6px_0_0]
                [&_p]:[font-size:14px] [&_p]:[line-height:1.4] [&_p]:[color:rgb(241_238_255_/_.85)]
                max-[761px]:[padding:14px_86px_14px_14px] max-[761px]:[min-height:0]
                max-[761px]:[&_b]:[font-size:16px] [@media(max-height:800px)]:[min-height:86px]
                [@media(max-height:800px)]:[&_p]:hidden
              ">
                <em>Start here</em>
                <b>Payments fundamentals</b>
                <p className="[margin:1em_0]">You know the basics, so we skip the beginner material.</p>
                <span className="
                  cx-climb relative block [aspect-ratio:648/680] [.cx-start_&]:absolute
                  [.cx-start_&]:[right:12px] [.cx-start_&]:[bottom:0] [.cx-start_&]:[width:100px]
                  [.cx-start_&]:[margin:0] max-[761px]:[.cx-start_&]:[width:92px]
                  max-[761px]:[.cx-start_&]:[right:4px] max-[761px]:[.cx-start_&]:[bottom:0]
                  [@media(max-height:800px)]:[.cx-start_&]:[width:84px]
                ">
                  <span className="
                    absolute [top:68%] [left:50%] [width:46%] [aspect-ratio:1] [translate:-50%_-50%]
                    [border-radius:50%] [background:#4169e138] [filter:blur(10px)]
                    [animation:ld-jx-beacon_2.6s_ease-in-out_infinite]
                    [.cx-climb_&]:[background:rgb(96_165_250_/_.35)]
                  " />
                  <img className="
                    cx-climb-anim [max-width:none] [vertical-align:baseline] absolute [left:21.6%] [top:5.9%]
                    [width:55.6%] [height:77.9%] block
                  " src="/landing/db191b3314883af123b0df813ee98a5c.webp" data-intro="/landing/df6fd74461a57462f20f3b1687295058.webp" data-idle="/landing/db191b3314883af123b0df813ee98a5c.webp" alt="" />
                </span>
              </div>
              <p className="
                [margin:1em_0] block [font-style:normal] [font-size:11.5px] [font-weight:700]
                [letter-spacing:.12em] uppercase [color:rgb(241_238_255_/_.5)]
              ">Your route</p>
              <ol className="
                cx-steps grid [gap:10px] [margin:0] [padding:0] [list-style:none] [&_li]:relative
                [&_li]:flex [&_li]:[gap:16px] [&_li]:[opacity:0] [&_li]:[translate:0_12px]
                [&_li]:[transition:opacity_.35s_ease,translate_.45s_var(--ease)] [&_li.is-on]:[opacity:1]
                [&_li.is-on]:[translate:0_0] [&_li_+_li::before]:[content:''] [&_li_+_li::before]:absolute
                [&_li_+_li::before]:[left:15px] [&_li_+_li::before]:[top:-10px]
                [&_li_+_li::before]:[height:10px]
                [&_li_+_li::before]:[border-left:1.5px_dotted_rgb(255_255_255_/_.25)]
              ">
                <li style={{ "--k": "0" } as CSSProperties}>
                  <span className="
                    [flex:none] grid [place-items:center] [width:30px] [height:30px] [border-radius:50%]
                    [background:#2a2447] [font-size:14px] [font-weight:700] [color:#fff]
                    [.cx-steps_li:first-child_&]:[background:#3b82f6]
                  ">1</span>
                  <span className="
                    grid [gap:2px] [&_em]:[font-style:normal] [&_em]:[font-size:12.5px]
                    [&_em]:[font-weight:600] [&_em]:[color:#a78bfa] [&_b]:[font-size:15.5px]
                    [&_b]:[color:#fff] [&_small]:[font-size:13px] [&_small]:[color:rgb(241_238_255_/_.6)]
                    max-[761px]:[&_small]:hidden [@media(max-height:800px)]:[&_small]:hidden
                  ">
                    <em>Start here</em>
                    <b>Payments fundamentals</b>
                    <small>How money moves between cards, banks and wallets.</small>
                  </span>
                </li>
                <li style={{ "--k": "1" } as CSSProperties}>
                  <span className="
                    [flex:none] grid [place-items:center] [width:30px] [height:30px] [border-radius:50%]
                    [background:#2a2447] [font-size:14px] [font-weight:700] [color:#fff]
                    [.cx-steps_li:first-child_&]:[background:#3b82f6]
                  ">2</span>
                  <span className="
                    grid [gap:2px] [&_em]:[font-style:normal] [&_em]:[font-size:12.5px]
                    [&_em]:[font-weight:600] [&_em]:[color:#a78bfa] [&_b]:[font-size:15.5px]
                    [&_b]:[color:#fff] [&_small]:[font-size:13px] [&_small]:[color:rgb(241_238_255_/_.6)]
                    max-[761px]:[&_small]:hidden [@media(max-height:800px)]:[&_small]:hidden
                  ">
                    <em>Put it to work</em>
                    <b>Ledgers and transactions</b>
                    <small>Model balances so every amount adds up.</small>
                  </span>
                </li>
                <li style={{ "--k": "2" } as CSSProperties}>
                  <span className="
                    [flex:none] grid [place-items:center] [width:30px] [height:30px] [border-radius:50%]
                    [background:#2a2447] [font-size:14px] [font-weight:700] [color:#fff]
                    [.cx-steps_li:first-child_&]:[background:#3b82f6]
                  ">3</span>
                  <span className="
                    grid [gap:2px] [&_em]:[font-style:normal] [&_em]:[font-size:12.5px]
                    [&_em]:[font-weight:600] [&_em]:[color:#a78bfa] [&_b]:[font-size:15.5px]
                    [&_b]:[color:#fff] [&_small]:[font-size:13px] [&_small]:[color:rgb(241_238_255_/_.6)]
                    max-[761px]:[&_small]:hidden [@media(max-height:800px)]:[&_small]:hidden
                  ">
                    <em>Go deeper</em>
                    <b>Build a payments API</b>
                    <small>Transfers, webhooks and safe retries.</small>
                  </span>
                </li>
                <li style={{ "--k": "3" } as CSSProperties}>
                  <span className="
                    [flex:none] grid [place-items:center] [width:30px] [height:30px] [border-radius:50%]
                    [background:#2a2447] [font-size:14px] [font-weight:700] [color:#fff]
                    [.cx-steps_li:first-child_&]:[background:#3b82f6]
                  ">4</span>
                  <span className="
                    grid [gap:2px] [&_em]:[font-style:normal] [&_em]:[font-size:12.5px]
                    [&_em]:[font-weight:600] [&_em]:[color:#a78bfa] [&_b]:[font-size:15.5px]
                    [&_b]:[color:#fff] [&_small]:[font-size:13px] [&_small]:[color:rgb(241_238_255_/_.6)]
                    max-[761px]:[&_small]:hidden [@media(max-height:800px)]:[&_small]:hidden
                  ">
                    <em>Make it real</em>
                    <b>Ship a mini wallet backend</b>
                    <small>A working service you can demo and explain.</small>
                  </span>
                </li>
              </ol>
              <div className="
                cx-act flex items-center [gap:16px] [margin-top:4px] [padding-top:12px]
                [border-top:1px_solid_rgb(255_255_255_/_.08)] [.cx-route_&]:[opacity:0]
                [.cx-route_&]:[transition:opacity_.4s_ease] [.cx-route_&.is-on]:[opacity:1]
              ">
                <span className="
                  [flex:1] [padding:11px_0] [border-radius:12px] [background:#3b82f6]
                  [box-shadow:0_3px_0_#1d4ed8] text-center [font-size:15px] [font-weight:700] [color:#fff]
                  [transition:transform_.15s_ease,box-shadow_.15s_ease]
                  [.cx-stage.is-press_.cx-plan_&]:[transform:translateY(3px)]
                  [.cx-stage.is-press_.cx-plan_&]:[box-shadow:none] max-[761px]:[font-size:14px]
                ">Jump into your first lesson</span>
                <span className="
                  [font-size:14px] [color:rgb(241_238_255_/_.65)] [text-decoration:underline]
                  [text-underline-offset:3px]
                ">Adjust route</span>
              </div>
            </div>
            <div className="
              absolute [left:50%] [bottom:0] [width:min(100%,600px)] [height:60px] [translate:-50%_0]
              flex items-center [gap:10px] [padding:0_8px_0_22px] box-border
              [border:1px_solid_rgb(255_255_255_/_.16)] [border-radius:99px] [background:#1d1640]
              [box-shadow:0_14px_34px_-12px_rgb(0_0_0_/_.55)]
              [transition:opacity_.4s_ease,translate_.5s_var(--ease)] [.cx-stage.is-route_&]:[opacity:0]
              [.cx-stage.is-route_&]:[translate:-50%_30px]
            ">
              <span className="
                cx-typed [flex:1] [min-width:0] flex items-center [height:24px] overflow-hidden
                [font-size:16px] whitespace-nowrap text-left max-[761px]:[font-size:14.5px]
              ">
                <i className="
                  [flex:none] [width:2px] [height:20px] [margin-right:3px] [background:#60a5fa]
                  [animation:ld-cx-caret_1s_steps(1)_infinite] [.cx-stage[data-say]_&]:[order:2]
                  [.cx-stage[data-say]_&]:[margin:0_0_0_2px]
                " />
                <span className="[color:rgb(236_233_255_/_.5)] [.cx-stage[data-say]_&]:hidden">Ask a question or reply…</span>
                <span className="
                  cx-say hidden overflow-hidden [flex:none] [color:#fff] [&_>_span]:inline-block
                  [&_>_span]:whitespace-nowrap [.cx-stage[data-say='0']_&[data-k='0']]:inline-block
                  [.cx-stage[data-say='1']_&[data-k='1']]:inline-block
                " data-k="0">
                  <span>I want to learn how to build fintech apps as a backend dev</span>
                </span>
                <span className="
                  cx-say hidden overflow-hidden [flex:none] [color:#fff] [&_>_span]:inline-block
                  [&_>_span]:whitespace-nowrap [.cx-stage[data-say='0']_&[data-k='0']]:inline-block
                  [.cx-stage[data-say='1']_&[data-k='1']]:inline-block
                " data-k="1">
                  <span>I know the basics</span>
                </span>
              </span>
              <span className="
                [background:#2563eb] [color:#fff] grid [place-items:center] [flex:none] [width:44px]
                [height:44px] [border-radius:50%] [.cx-stage[data-say]_&]:[background:#2563eb]
                [.cx-stage[data-say]_&]:[color:#fff] [&_svg]:[width:18px]
              ">
                <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
