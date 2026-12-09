import { APP_URL } from "~/config/landing";
import type { CSSProperties } from "react";

/* The hero: the headline's words fly in, one word turns over in the lime chip with Devy's pose, role stickers in the gutters open into a short scene on hover. Behaviour: behaviors.ts (hero). */

export default function Hero() {
  return (
    <div className="
      v6-top [--ink:#10004a] [--blue:#253bdf] [--paper:#f7f6f3] [--lime:#d9fa3e]
      [--ui:var(--font-stack-sans),_var(--font-inter),_system-ui,_-apple-system,_'Segoe_UI',_sans-serif]
      [--body:var(--font-rubik),_var(--font-inter),_system-ui,_sans-serif]
      [--ease:cubic-bezier(0.16,_1,_0.3,_1)] [--inset:clamp(8px,_1.1vw,_16px)] [--nav-h:64px]
      [--stk:3px] [--display:var(--font-anton),_'Impact',_sans-serif] [--d-weight:400]
      [--d-case:uppercase] [--d-size:clamp(44px,_6.1vw,_110px)] [--d-lh:1.02] [--d-track:0]
      [--p:0] relative [color:var(--ink)] [font-family:var(--ui)] [font-size:16px]
      [-webkit-font-smoothing:antialiased] [background:transparent] [&_*]:box-border [&_a]:[color:inherit]
      [&_a]:no-underline [&_:focus-visible]:[outline:2px_solid_var(--lime)]
      [&_:focus-visible]:[outline-offset:3px] [&_:focus-visible]:[border-radius:999px]
      [@media(max-height:_760px)_and_(min-width:_721px)]:[--d-size:clamp(44px,_5.5vw,_94px)]
      max-[721px]:[--d-size:clamp(40px,_13.4vw,_96px)] max-[721px]:[--nav-h:56px]
      motion-reduce:[&_*]:[animation:none]! motion-reduce:[&_*]:[transition:none]!
      [.v6-navwrap_&]:[padding-top:64px]
    ">
      <div className="v6-hero flex flex-col [height:calc(100vh_-_84px)] [min-height:600px]">
        <main className="
          relative flex flex-col [flex:1] [min-height:0] [margin:0_var(--inset)_var(--inset)]
          [border-radius:clamp(16px,_2vw,_28px)] [background:var(--blue)] [color:#fff]
          overflow-hidden isolate [animation:ld-ldFade_.5s_ease-out_both]
          motion-reduce:[animation:none]!
        ">
          <div className="
            v6-copy relative z-[2] [flex:none] flex flex-col items-center
            [padding:clamp(28px,_6.4vh,_72px)_20px_0] text-center [&_h1]:[margin:0]
            [&_h1]:[font-family:var(--display)] [&_h1]:[font-size:var(--d-size)]
            [&_h1]:[font-weight:var(--d-weight)] [&_h1]:[line-height:var(--d-lh)]
            [&_h1]:[letter-spacing:var(--d-track)] [&_h1]:[text-transform:var(--d-case)]
          ">
            <h1 className="
              [margin:.67em_0] [font-weight:700] [font-size:2em]
              [.v6-copy_&]:[animation:ld-ldH2_.85s_cubic-bezier(.7,0,.2,1)_1.35s_both]
              motion-reduce:[.v6-copy_&]:[animation:none]!
            " aria-label="Learn tech, built around you.">
              <span className="
                block whitespace-nowrap [animation:none]! [&:nth-child(2)]:[animation-delay:0.07s]
                [&:nth-child(3)]:[animation-delay:0.14s] max-[721px]:[white-space:normal]
                max-[721px]:[text-wrap:balance]
              " aria-hidden="true">
                <span className="
                  inline-block [animation:ld-ldW_.65s_cubic-bezier(.2,.8,.2,1)_both]
                  [animation-delay:var(--d)] motion-reduce:[animation:none]
                " style={{ "--x": "-38vw", "--y": "-22vh", "--d": "0.05s" } as CSSProperties}>Learn</span>
                {" "}
                <span className="
                  inline-block [animation:ld-ldW_.65s_cubic-bezier(.2,.8,.2,1)_both]
                  [animation-delay:var(--d)] motion-reduce:[animation:none]
                " style={{ "--x": "30vw", "--y": "-30vh", "--d": "0.14s" } as CSSProperties}>tech,</span>
              </span>
              <span className="
                block whitespace-nowrap [animation:none]! [&:nth-child(2)]:[animation-delay:0.07s]
                [&:nth-child(3)]:[animation-delay:0.14s] max-[721px]:[white-space:normal]
                max-[721px]:[text-wrap:balance]
              " aria-hidden="true">
                <span className="
                  inline-block [animation:ld-ldW_.65s_cubic-bezier(.2,.8,.2,1)_both]
                  [animation-delay:var(--d)] motion-reduce:[animation:none]
                " style={{ "--x": "-30vw", "--y": "20vh", "--d": "0.23s" } as CSSProperties}>built</span>
                {" "}
                <span className="
                  inline-block [animation:ld-ldW_.65s_cubic-bezier(.2,.8,.2,1)_both]
                  [animation-delay:var(--d)] motion-reduce:[animation:none]
                " style={{ "--x": "24vw", "--y": "26vh", "--d": "0.32s" } as CSSProperties}>around</span>
              </span>
              <span className="
                block whitespace-nowrap [animation:none]! [&:nth-child(2)]:[animation-delay:0.07s]
                [&:nth-child(3)]:[animation-delay:0.14s] max-[721px]:[white-space:normal]
                max-[721px]:[text-wrap:balance]
              " aria-hidden="true">
                <span className="
                  inline-block [animation:ld-ldW_.65s_cubic-bezier(.2,.8,.2,1)_both]
                  [animation-delay:var(--d)] motion-reduce:[animation:none]
                " style={{ "--x": "-12vw", "--y": "34vh", "--d": ".45s" } as CSSProperties}>
                  <span className="
                    v6-chip relative inline-block [box-sizing:content-box]! [height:1em] [margin-top:0.14em]
                    [font-size:0.72em] [padding:0.06em_0.2em_0.08em]
                    [border:max(2px,_0.022em)_solid_var(--ink)] [border-radius:0.16em]
                    [background:var(--lime)] [box-shadow:0_0.06em_0_var(--ink)] [color:var(--ink)]
                    [line-height:1] [vertical-align:top] overflow-hidden [rotate:-1deg]
                    [transition:width_0.6s_cubic-bezier(0.65,_0,_0.35,_1)_0.06s]
                  ">
                    <span className="
                      v6-word is-in absolute [left:50%] [top:0.06em] [translate:-50%_0] [line-height:1]
                      whitespace-nowrap [opacity:0] [filter:blur(0.06em)] [transform:translateY(55%)]
                      [will-change:transform,_opacity] [&.is-in]:[opacity:1] [&.is-in]:[filter:blur(0)]
                      [&.is-in]:[transform:none]
                      [&.is-in]:[transition:opacity_0.35s_ease-out_0.2s,_filter_0.45s_ease-out_0.2s,_transform_0.7s_var(--ease)_0.2s]
                      [&.is-out]:[opacity:0] [&.is-out]:[filter:blur(0.06em)]
                      [&.is-out]:[transform:translateY(-45%)]
                      [&.is-out]:[transition:opacity_0.2s_ease-in,_filter_0.22s_ease-in,_transform_0.24s_cubic-bezier(0.4,_0,_1,_1)]
                    ">you.</span>
                    <span className="
                      v6-word absolute [left:50%] [top:0.06em] [translate:-50%_0] [line-height:1]
                      whitespace-nowrap [opacity:0] [filter:blur(0.06em)] [transform:translateY(55%)]
                      [will-change:transform,_opacity] [&.is-in]:[opacity:1] [&.is-in]:[filter:blur(0)]
                      [&.is-in]:[transform:none]
                      [&.is-in]:[transition:opacity_0.35s_ease-out_0.2s,_filter_0.45s_ease-out_0.2s,_transform_0.7s_var(--ease)_0.2s]
                      [&.is-out]:[opacity:0] [&.is-out]:[filter:blur(0.06em)]
                      [&.is-out]:[transform:translateY(-45%)]
                      [&.is-out]:[transition:opacity_0.2s_ease-in,_filter_0.22s_ease-in,_transform_0.24s_cubic-bezier(0.4,_0,_1,_1)]
                    ">your goals.</span>
                    <span className="
                      v6-word absolute [left:50%] [top:0.06em] [translate:-50%_0] [line-height:1]
                      whitespace-nowrap [opacity:0] [filter:blur(0.06em)] [transform:translateY(55%)]
                      [will-change:transform,_opacity] [&.is-in]:[opacity:1] [&.is-in]:[filter:blur(0)]
                      [&.is-in]:[transform:none]
                      [&.is-in]:[transition:opacity_0.35s_ease-out_0.2s,_filter_0.45s_ease-out_0.2s,_transform_0.7s_var(--ease)_0.2s]
                      [&.is-out]:[opacity:0] [&.is-out]:[filter:blur(0.06em)]
                      [&.is-out]:[transform:translateY(-45%)]
                      [&.is-out]:[transition:opacity_0.2s_ease-in,_filter_0.22s_ease-in,_transform_0.24s_cubic-bezier(0.4,_0,_1,_1)]
                    ">your pace.</span>
                    <span className="
                      v6-word absolute [left:50%] [top:0.06em] [translate:-50%_0] [line-height:1]
                      whitespace-nowrap [opacity:0] [filter:blur(0.06em)] [transform:translateY(55%)]
                      [will-change:transform,_opacity] [&.is-in]:[opacity:1] [&.is-in]:[filter:blur(0)]
                      [&.is-in]:[transform:none]
                      [&.is-in]:[transition:opacity_0.35s_ease-out_0.2s,_filter_0.45s_ease-out_0.2s,_transform_0.7s_var(--ease)_0.2s]
                      [&.is-out]:[opacity:0] [&.is-out]:[filter:blur(0.06em)]
                      [&.is-out]:[transform:translateY(-45%)]
                      [&.is-out]:[transition:opacity_0.2s_ease-in,_filter_0.22s_ease-in,_transform_0.24s_cubic-bezier(0.4,_0,_1,_1)]
                    ">your headaches.</span>
                  </span>
                </span>
              </span>
            </h1>
            <p className="
              [max-width:27em] [margin:clamp(18px,_3.2vh,_30px)_0_0] [color:rgb(255_255_255_/_0.86)]
              [font-size:17px] [line-height:1.5] [letter-spacing:-0.01em] [text-wrap:balance]
              [font-family:var(--body)] [animation:ld-ldUp_.8s_cubic-bezier(.2,.8,.2,1)_1.85s_both]!
              max-[721px]:[max-width:22em] motion-reduce:[animation:none]!
            ">
              Tell Devy where you want to go. Your path skips what you know and slows down where you get stuck.
            </p>
            <div className="
              flex flex-wrap justify-center [gap:12px] [margin-top:clamp(18px,_3vh,_28px)]
              [animation:ld-ldUp_.8s_cubic-bezier(.2,.8,.2,1)_1.95s_both]!
              motion-reduce:[animation:none]!
            ">
              <a className="
                inline-flex items-center [height:44px] [padding:0_22px] [border:1.5px_solid_var(--ink)]
                [border-radius:999px] [font-size:15px] [font-weight:600] [letter-spacing:-0.01em]
                whitespace-nowrap
                [transition:transform_0.12s_ease,_box-shadow_0.12s_ease,_background-color_0.15s_ease]
                [background:var(--paper)] [color:var(--ink)]! [box-shadow:0_4px_0_var(--ink)]
                hover:[transform:translateY(2px)] hover:[box-shadow:0_2px_0_var(--ink)]
                active:[transform:translateY(4px)] active:[box-shadow:0_0_0_var(--ink)]
                [.v6-cta-block_&]:[margin-top:36px]
              " href={APP_URL}>Create your path</a>
              <a className="
                inline-flex items-center [height:44px] [padding:0_22px] [border:1.5px_solid_rgb(255_255_255_/_0.55)]
                [border-radius:999px] [font-size:15px] [font-weight:600] [letter-spacing:-0.01em]
                whitespace-nowrap
                [transition:transform_0.12s_ease,_box-shadow_0.12s_ease,_background-color_0.15s_ease] [color:#fff]! hover:[border-color:#fff]
                hover:[background:rgb(255_255_255_/_0.1)] [.v6-cta-block_&]:[margin-top:36px]
              " href="#inside">See how it works</a>
            </div>
          </div>
          <div className="
            v6-faces absolute [inset:0] z-[3] pointer-events-none [translate:0_calc(var(--p)_*_-9vh)]
            [container-type:size] max-[961px]:hidden
          " aria-hidden="true">
            <div className="
              v6-face v6-face-l [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [left:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="down" style={{ "--xn": "5", "--x": "5%", "--y": "6%", "--k": "0.95", "--d": "0s", "--depth": "22", "--tag-r": "-4deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
              " viewBox="0 0 18 14" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="1" y="0" width="16" height="1" fill="#f7f6f3" />
                <rect x="0" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="1" width="14" height="1" fill="#10004a" />
                <rect x="16" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="0" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="2" width="1" height="1" fill="#10004a" />
                <rect x="2" y="2" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="2" width="1" height="1" fill="#ff3b30" />
                <rect x="4" y="2" width="1" height="1" fill="#ffffff" />
                <rect x="5" y="2" width="1" height="1" fill="#ffd23f" />
                <rect x="6" y="2" width="1" height="1" fill="#ffffff" />
                <rect x="7" y="2" width="1" height="1" fill="#d9fa3e" />
                <rect x="8" y="2" width="8" height="1" fill="#ffffff" />
                <rect x="16" y="2" width="1" height="1" fill="#10004a" />
                <rect x="17" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="3" width="16" height="1" fill="#10004a" />
                <rect x="17" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="1" height="1" fill="#10004a" />
                <rect x="2" y="4" width="14" height="1" fill="#253bdf" />
                <rect x="16" y="4" width="1" height="1" fill="#10004a" />
                <rect x="17" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="1" height="1" fill="#10004a" />
                <rect x="2" y="5" width="1" height="1" fill="#253bdf" />
                <rect x="3" y="5" width="5" height="1" fill="#ffffff" />
                <rect x="8" y="5" width="8" height="1" fill="#253bdf" />
                <rect x="16" y="5" width="1" height="1" fill="#10004a" />
                <rect x="17" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="6" width="1" height="1" fill="#10004a" />
                <rect x="2" y="6" width="1" height="1" fill="#253bdf" />
                <rect x="3" y="6" width="3" height="1" fill="#ffffff" />
                <rect x="6" y="6" width="10" height="1" fill="#253bdf" />
                <rect x="16" y="6" width="1" height="1" fill="#10004a" />
                <rect x="17" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="1" height="1" fill="#10004a" />
                <rect x="2" y="7" width="14" height="1" fill="#253bdf" />
                <rect x="16" y="7" width="1" height="1" fill="#10004a" />
                <rect x="17" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#10004a" />
                <rect x="2" y="8" width="14" height="1" fill="#d6e4fb" />
                <rect x="16" y="8" width="1" height="1" fill="#10004a" />
                <rect x="17" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#10004a" />
                <rect x="2" y="9" width="1" height="1" fill="#d6e4fb" />
                <rect x="3" y="9" width="5" height="1" fill="#b9b3f0" />
                <rect x="8" y="9" width="1" height="1" fill="#d6e4fb" />
                <rect x="9" y="9" width="6" height="1" fill="#b9b3f0" />
                <rect x="15" y="9" width="1" height="1" fill="#d6e4fb" />
                <rect x="16" y="9" width="1" height="1" fill="#10004a" />
                <rect x="17" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="1" height="1" fill="#10004a" />
                <rect x="2" y="10" width="1" height="1" fill="#d6e4fb" />
                <rect x="3" y="10" width="5" height="1" fill="#b9b3f0" />
                <rect x="8" y="10" width="1" height="1" fill="#d6e4fb" />
                <rect x="9" y="10" width="6" height="1" fill="#b9b3f0" />
                <rect x="15" y="10" width="1" height="1" fill="#d6e4fb" />
                <rect x="16" y="10" width="1" height="1" fill="#10004a" />
                <rect x="17" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="11" width="1" height="1" fill="#10004a" />
                <rect x="2" y="11" width="14" height="1" fill="#d6e4fb" />
                <rect x="16" y="11" width="1" height="1" fill="#10004a" />
                <rect x="17" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="12" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="12" width="14" height="1" fill="#10004a" />
                <rect x="16" y="12" width="2" height="1" fill="#f7f6f3" />
                <rect x="1" y="13" width="16" height="1" fill="#f7f6f3" />
              </svg>
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">Frontend</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>Frontend</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(205, 198, 255)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <g>
                      <image href="/landing/bfcab0b6e36e4596897b6bedcb22853b.png" x="-0.08571428571428585" y="1.9142857142857141" width="78.17142857142856" height="56.16" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/84ccfa830bc4180d04284a932ce1506f.png" x="14.584318302387269" y="14.198032588101555" width="48.83136339522546" height="15.597241379310343" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.09s]
                    ">
                      <g shapeRendering="crispEdges">
                        <rect x="17" y="30" width="12" height="12" fill="#1b0a3c" />
                        <rect x="16" y="31" width="14" height="10" fill="#1b0a3c" />
                        <rect x="17" y="31" width="12" height="10" fill="#cdd9ff" />
                      </g>
                      <g>
                        <image href="/landing/72a4227b07cc18813079e30e7f9883a8.png" x="17.191044534412956" y="32.80475882012724" width="12.796577597840754" height="9.377997300944669" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.18s]
                    ">
                      <g shapeRendering="crispEdges">
                        <rect x="33" y="30" width="12" height="12" fill="#1b0a3c" />
                        <rect x="32" y="31" width="14" height="10" fill="#1b0a3c" />
                        <rect x="33" y="31" width="12" height="10" fill="#ffeaa0" />
                      </g>
                      <g>
                        <image href="/landing/fb6de1c3cd8274379cd908d75996be29.png" x="33.22316869095816" y="30.926216310005785" width="10.553662618083669" height="10.477462887989203" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.27s]
                    ">
                      <g shapeRendering="crispEdges">
                        <rect x="48" y="30" width="12" height="12" fill="#1b0a3c" />
                        <rect x="47" y="31" width="14" height="10" fill="#1b0a3c" />
                        <rect x="48" y="31" width="12" height="10" fill="#f6e6c8" />
                      </g>
                      <g>
                        <image href="/landing/2f15095128a07d694501c3172249bec9.png" x="48.04192248062015" y="33.33430343300111" width="12.737488372093022" height="8.712795865633074" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-rise_0.36s_var(--ease)_0.12s_both]
                    ">
                      <g>
                        <image href="/landing/e126d084b5be7a4ff8155fd5f1ea643b.png" x="81.45901639344262" y="0.459016393442623" width="36.08196721311475" height="57.595628415300546" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/84ccfa830bc4180d04284a932ce1506f.png" x="86.222299734748" y="7.272665854966591" width="26.55540053050399" height="8.482068965517245" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g shapeRendering="crispEdges">
                        <rect x="89" y="18" width="21" height="15" fill="#1b0a3c" />
                        <rect x="88" y="19" width="23" height="13" fill="#1b0a3c" />
                        <rect x="89" y="19" width="21" height="13" fill="#cdd9ff" />
                        <rect x="89" y="35" width="21" height="15" fill="#1b0a3c" />
                        <rect x="88" y="36" width="23" height="13" fill="#1b0a3c" />
                        <rect x="89" y="36" width="21" height="13" fill="#ffeaa0" />
                      </g>
                      <g>
                        <image href="/landing/72a4227b07cc18813079e30e7f9883a8.png" x="89.6322955465587" y="20.182661666777285" width="19.735408906882608" height="14.463133603238877" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/fb6de1c3cd8274379cd908d75996be29.png" x="92.99666801619432" y="36.04703413641291" width="13.00666396761135" height="12.912753036437262" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Build a responsive store</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="
              v6-face v6-face-l [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [left:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="down" style={{ "--xn": "15", "--x": "15%", "--y": "29%", "--k": "0.82", "--d": "-2.4s", "--depth": "12", "--tag-r": "3deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
              " viewBox="0 0 18 13" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="12" y="0" width="5" height="1" fill="#f7f6f3" />
                <rect x="12" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="1" width="3" height="1" fill="#10004a" />
                <rect x="16" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="8" y="2" width="5" height="1" fill="#f7f6f3" />
                <rect x="13" y="2" width="1" height="1" fill="#10004a" />
                <rect x="14" y="2" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="2" width="1" height="1" fill="#10004a" />
                <rect x="16" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="8" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="9" y="3" width="3" height="1" fill="#10004a" />
                <rect x="12" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="3" width="1" height="1" fill="#10004a" />
                <rect x="14" y="3" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="3" width="1" height="1" fill="#10004a" />
                <rect x="16" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="4" width="5" height="1" fill="#f7f6f3" />
                <rect x="9" y="4" width="1" height="1" fill="#10004a" />
                <rect x="10" y="4" width="1" height="1" fill="#253bdf" />
                <rect x="11" y="4" width="1" height="1" fill="#10004a" />
                <rect x="12" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="4" width="1" height="1" fill="#10004a" />
                <rect x="14" y="4" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="4" width="1" height="1" fill="#10004a" />
                <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="4" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="5" width="3" height="1" fill="#10004a" />
                <rect x="8" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="9" y="5" width="1" height="1" fill="#10004a" />
                <rect x="10" y="5" width="1" height="1" fill="#253bdf" />
                <rect x="11" y="5" width="1" height="1" fill="#10004a" />
                <rect x="12" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="5" width="1" height="1" fill="#10004a" />
                <rect x="14" y="5" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="5" width="1" height="1" fill="#10004a" />
                <rect x="16" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="6" width="5" height="1" fill="#f7f6f3" />
                <rect x="5" y="6" width="1" height="1" fill="#10004a" />
                <rect x="6" y="6" width="1" height="1" fill="#b9b3f0" />
                <rect x="7" y="6" width="1" height="1" fill="#10004a" />
                <rect x="8" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="9" y="6" width="1" height="1" fill="#10004a" />
                <rect x="10" y="6" width="1" height="1" fill="#253bdf" />
                <rect x="11" y="6" width="1" height="1" fill="#10004a" />
                <rect x="12" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="6" width="1" height="1" fill="#10004a" />
                <rect x="14" y="6" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="6" width="1" height="1" fill="#10004a" />
                <rect x="16" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="3" height="1" fill="#10004a" />
                <rect x="4" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="7" width="1" height="1" fill="#10004a" />
                <rect x="6" y="7" width="1" height="1" fill="#b9b3f0" />
                <rect x="7" y="7" width="1" height="1" fill="#10004a" />
                <rect x="8" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="9" y="7" width="1" height="1" fill="#10004a" />
                <rect x="10" y="7" width="1" height="1" fill="#253bdf" />
                <rect x="11" y="7" width="1" height="1" fill="#10004a" />
                <rect x="12" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="7" width="1" height="1" fill="#10004a" />
                <rect x="14" y="7" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="7" width="1" height="1" fill="#10004a" />
                <rect x="16" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#10004a" />
                <rect x="2" y="8" width="1" height="1" fill="#ff7b00" />
                <rect x="3" y="8" width="1" height="1" fill="#10004a" />
                <rect x="4" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="8" width="1" height="1" fill="#10004a" />
                <rect x="6" y="8" width="1" height="1" fill="#b9b3f0" />
                <rect x="7" y="8" width="1" height="1" fill="#10004a" />
                <rect x="8" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="9" y="8" width="1" height="1" fill="#10004a" />
                <rect x="10" y="8" width="1" height="1" fill="#253bdf" />
                <rect x="11" y="8" width="1" height="1" fill="#10004a" />
                <rect x="12" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="8" width="1" height="1" fill="#10004a" />
                <rect x="14" y="8" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="8" width="1" height="1" fill="#10004a" />
                <rect x="16" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#10004a" />
                <rect x="2" y="9" width="1" height="1" fill="#ff7b00" />
                <rect x="3" y="9" width="1" height="1" fill="#10004a" />
                <rect x="4" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="9" width="1" height="1" fill="#10004a" />
                <rect x="6" y="9" width="1" height="1" fill="#b9b3f0" />
                <rect x="7" y="9" width="1" height="1" fill="#10004a" />
                <rect x="8" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="9" y="9" width="1" height="1" fill="#10004a" />
                <rect x="10" y="9" width="1" height="1" fill="#253bdf" />
                <rect x="11" y="9" width="1" height="1" fill="#10004a" />
                <rect x="12" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="9" width="1" height="1" fill="#10004a" />
                <rect x="14" y="9" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="9" width="1" height="1" fill="#10004a" />
                <rect x="16" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="1" height="1" fill="#10004a" />
                <rect x="2" y="10" width="1" height="1" fill="#ff7b00" />
                <rect x="3" y="10" width="1" height="1" fill="#10004a" />
                <rect x="4" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="5" y="10" width="1" height="1" fill="#10004a" />
                <rect x="6" y="10" width="1" height="1" fill="#b9b3f0" />
                <rect x="7" y="10" width="1" height="1" fill="#10004a" />
                <rect x="8" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="9" y="10" width="1" height="1" fill="#10004a" />
                <rect x="10" y="10" width="1" height="1" fill="#253bdf" />
                <rect x="11" y="10" width="1" height="1" fill="#10004a" />
                <rect x="12" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="13" y="10" width="1" height="1" fill="#10004a" />
                <rect x="14" y="10" width="1" height="1" fill="#d9fa3e" />
                <rect x="15" y="10" width="1" height="1" fill="#10004a" />
                <rect x="16" y="10" width="2" height="1" fill="#f7f6f3" />
                <rect x="0" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="11" width="16" height="1" fill="#10004a" />
                <rect x="17" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="12" width="18" height="1" fill="#f7f6f3" />
              </svg>
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">Data</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>Data</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(215, 245, 227)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <g>
                      <image href="/landing/3f3cd4d66257fc839c660bedb86c85ae.png" x="4.82258064516129" y="4.82258064516129" width="40.35483870967742" height="45.87096774193549" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/72a4227b07cc18813079e30e7f9883a8.png" x="46.08906882591093" y="9.089068825910932" width="16.821862348178136" height="12.327935222672064" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/fb6de1c3cd8274379cd908d75996be29.png" x="47.77125506072875" y="23.271255060728745" width="13.45748987854251" height="13.360323886639677" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/2f15095128a07d694501c3172249bec9.png" x="46.127906976744185" y="39.127906976744185" width="16.74418604651163" height="11.453488372093023" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-grow_0.42s_steps(8,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[transform-origin:left_center]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.09s]
                    " shapeRendering="crispEdges">
                      <rect x="67" y="12" width="40" height="9" fill="#1b0a3c" />
                      <rect x="66" y="13" width="42" height="7" fill="#1b0a3c" />
                      <rect x="67" y="13" width="40" height="7" fill="#1f3fe8" />
                      <rect x="98" y="13" width="9" height="7" fill="#d4f716" />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-grow_0.42s_steps(8,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[transform-origin:left_center]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.18s]
                    " shapeRendering="crispEdges">
                      <rect x="67" y="27" width="24" height="9" fill="#1b0a3c" />
                      <rect x="66" y="28" width="26" height="7" fill="#1b0a3c" />
                      <rect x="67" y="28" width="24" height="7" fill="#a99bf6" />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-grow_0.42s_steps(8,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[transform-origin:left_center]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.27s]
                    " shapeRendering="crispEdges">
                      <rect x="67" y="42" width="14" height="9" fill="#1b0a3c" />
                      <rect x="66" y="43" width="16" height="7" fill="#1b0a3c" />
                      <rect x="67" y="43" width="14" height="7" fill="#a99bf6" />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.48s]
                    ">
                      <image href="/landing/4273cd5cdad7dd2a7761901be9706284.png" x="103.10958904109589" y="0.1095890410958904" width="14.780821917808218" height="12.168949771689498" style={{ imageRendering: "pixelated" }} />
                    </g>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Find the best-selling product</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="
              v6-face v6-face-l [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [left:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="up" style={{ "--xn": "4", "--x": "4%", "--y": "51%", "--k": "0.9", "--d": "-4.1s", "--depth": "17", "--tag-r": "-3deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
              " viewBox="0 0 18 16" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="0" y="0" width="18" height="1" fill="#f7f6f3" />
                <rect x="0" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="1" width="16" height="1" fill="#10004a" />
                <rect x="17" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="2" width="1" height="1" fill="#10004a" />
                <rect x="2" y="2" width="4" height="1" fill="#ffffff" />
                <rect x="6" y="2" width="1" height="1" fill="#10004a" />
                <rect x="7" y="2" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="2" width="1" height="1" fill="#10004a" />
                <rect x="12" y="2" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="2" width="1" height="1" fill="#10004a" />
                <rect x="17" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="3" width="1" height="1" fill="#10004a" />
                <rect x="2" y="3" width="4" height="1" fill="#253bdf" />
                <rect x="6" y="3" width="1" height="1" fill="#10004a" />
                <rect x="7" y="3" width="4" height="1" fill="#b9b3f0" />
                <rect x="11" y="3" width="1" height="1" fill="#10004a" />
                <rect x="12" y="3" width="4" height="1" fill="#d9fa3e" />
                <rect x="16" y="3" width="1" height="1" fill="#10004a" />
                <rect x="17" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="1" height="1" fill="#10004a" />
                <rect x="2" y="4" width="4" height="1" fill="#ffffff" />
                <rect x="6" y="4" width="1" height="1" fill="#10004a" />
                <rect x="7" y="4" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="4" width="1" height="1" fill="#10004a" />
                <rect x="12" y="4" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="4" width="1" height="1" fill="#10004a" />
                <rect x="17" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="1" height="1" fill="#10004a" />
                <rect x="2" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="5" width="2" height="1" fill="#5c7dff" />
                <rect x="5" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="6" y="5" width="1" height="1" fill="#10004a" />
                <rect x="7" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="5" width="2" height="1" fill="#b9b3f0" />
                <rect x="10" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="11" y="5" width="1" height="1" fill="#10004a" />
                <rect x="12" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="13" y="5" width="2" height="1" fill="#d9fa3e" />
                <rect x="15" y="5" width="1" height="1" fill="#ffffff" />
                <rect x="16" y="5" width="1" height="1" fill="#10004a" />
                <rect x="17" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="6" width="1" height="1" fill="#10004a" />
                <rect x="2" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="6" width="2" height="1" fill="#5c7dff" />
                <rect x="5" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="6" y="6" width="1" height="1" fill="#10004a" />
                <rect x="7" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="6" width="2" height="1" fill="#b9b3f0" />
                <rect x="10" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="11" y="6" width="1" height="1" fill="#10004a" />
                <rect x="12" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="13" y="6" width="2" height="1" fill="#d9fa3e" />
                <rect x="15" y="6" width="1" height="1" fill="#ffffff" />
                <rect x="16" y="6" width="1" height="1" fill="#10004a" />
                <rect x="17" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="1" height="1" fill="#10004a" />
                <rect x="2" y="7" width="4" height="1" fill="#ffffff" />
                <rect x="6" y="7" width="1" height="1" fill="#10004a" />
                <rect x="7" y="7" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="7" width="1" height="1" fill="#10004a" />
                <rect x="12" y="7" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="7" width="1" height="1" fill="#10004a" />
                <rect x="17" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#10004a" />
                <rect x="2" y="8" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="8" width="2" height="1" fill="#5c7dff" />
                <rect x="5" y="8" width="1" height="1" fill="#ffffff" />
                <rect x="6" y="8" width="1" height="1" fill="#10004a" />
                <rect x="7" y="8" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="8" width="2" height="1" fill="#b9b3f0" />
                <rect x="10" y="8" width="1" height="1" fill="#ffffff" />
                <rect x="11" y="8" width="1" height="1" fill="#10004a" />
                <rect x="12" y="8" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="8" width="1" height="1" fill="#10004a" />
                <rect x="17" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#10004a" />
                <rect x="2" y="9" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="9" width="2" height="1" fill="#5c7dff" />
                <rect x="5" y="9" width="1" height="1" fill="#ffffff" />
                <rect x="6" y="9" width="1" height="1" fill="#10004a" />
                <rect x="7" y="9" width="1" height="1" fill="#ffffff" />
                <rect x="8" y="9" width="2" height="1" fill="#b9b3f0" />
                <rect x="10" y="9" width="1" height="1" fill="#ffffff" />
                <rect x="11" y="9" width="1" height="1" fill="#10004a" />
                <rect x="12" y="9" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="9" width="1" height="1" fill="#10004a" />
                <rect x="17" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="1" height="1" fill="#10004a" />
                <rect x="2" y="10" width="4" height="1" fill="#ffffff" />
                <rect x="6" y="10" width="1" height="1" fill="#10004a" />
                <rect x="7" y="10" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="10" width="1" height="1" fill="#10004a" />
                <rect x="12" y="10" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="10" width="1" height="1" fill="#10004a" />
                <rect x="17" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="11" width="1" height="1" fill="#10004a" />
                <rect x="2" y="11" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="11" width="2" height="1" fill="#5c7dff" />
                <rect x="5" y="11" width="1" height="1" fill="#ffffff" />
                <rect x="6" y="11" width="1" height="1" fill="#10004a" />
                <rect x="7" y="11" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="11" width="1" height="1" fill="#10004a" />
                <rect x="12" y="11" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="11" width="1" height="1" fill="#10004a" />
                <rect x="17" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="12" width="1" height="1" fill="#10004a" />
                <rect x="2" y="12" width="1" height="1" fill="#ffffff" />
                <rect x="3" y="12" width="2" height="1" fill="#5c7dff" />
                <rect x="5" y="12" width="1" height="1" fill="#ffffff" />
                <rect x="6" y="12" width="1" height="1" fill="#10004a" />
                <rect x="7" y="12" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="12" width="1" height="1" fill="#10004a" />
                <rect x="12" y="12" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="12" width="1" height="1" fill="#10004a" />
                <rect x="17" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="13" width="1" height="1" fill="#10004a" />
                <rect x="2" y="13" width="4" height="1" fill="#ffffff" />
                <rect x="6" y="13" width="1" height="1" fill="#10004a" />
                <rect x="7" y="13" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="13" width="1" height="1" fill="#10004a" />
                <rect x="12" y="13" width="4" height="1" fill="#ffffff" />
                <rect x="16" y="13" width="1" height="1" fill="#10004a" />
                <rect x="17" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="14" width="16" height="1" fill="#10004a" />
                <rect x="17" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="15" width="18" height="1" fill="#f7f6f3" />
              </svg>
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">PM</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>PM</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(205, 198, 255)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <g shapeRendering="crispEdges">
                      <rect x="30" y="4" width="36" height="53" fill="#1b0a3c" />
                      <rect x="29" y="5" width="38" height="51" fill="#1b0a3c" />
                      <rect x="28" y="6" width="40" height="49" fill="#1b0a3c" />
                      <rect x="30" y="5" width="36" height="51" fill="#fbf1dc" />
                      <rect x="29" y="6" width="38" height="49" fill="#fbf1dc" />
                      <rect x="33" y="7" width="30" height="10" fill="#1b0a3c" />
                      <rect x="32" y="8" width="32" height="8" fill="#1b0a3c" />
                      <rect x="31" y="9" width="34" height="6" fill="#1b0a3c" />
                      <rect x="33" y="8" width="30" height="8" fill="#cdd9ff" />
                      <rect x="32" y="9" width="32" height="6" fill="#cdd9ff" />
                      <rect x="74" y="4" width="36" height="53" fill="#1b0a3c" />
                      <rect x="73" y="5" width="38" height="51" fill="#1b0a3c" />
                      <rect x="72" y="6" width="40" height="49" fill="#1b0a3c" />
                      <rect x="74" y="5" width="36" height="51" fill="#fbf1dc" />
                      <rect x="73" y="6" width="38" height="49" fill="#fbf1dc" />
                      <rect x="77" y="7" width="30" height="10" fill="#1b0a3c" />
                      <rect x="76" y="8" width="32" height="8" fill="#1b0a3c" />
                      <rect x="75" y="9" width="34" height="6" fill="#1b0a3c" />
                      <rect x="77" y="8" width="30" height="8" fill="#cdd9ff" />
                      <rect x="76" y="9" width="32" height="6" fill="#cdd9ff" />
                      <rect x="78" y="23" width="28" height="22" fill="#1b0a3c" />
                      <rect x="77" y="24" width="30" height="20" fill="#1b0a3c" />
                      <rect x="76" y="25" width="32" height="18" fill="#1b0a3c" />
                      <rect x="78" y="24" width="28" height="20" fill="#c4b5fd" />
                      <rect x="77" y="25" width="30" height="18" fill="#c4b5fd" />
                    </g>
                    <g>
                      <image href="/landing/76c16370a6b059f0ee8fd86c9e89d6d2.png" x="82.89400921658986" y="24.89400921658986" width="18.211981566820278" height="17.400921658986174" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <text x="48" y="14.4" textAnchor="middle" fontSize="6" fill="#1b0a3c">Build first</text>
                    <text x="92" y="14.4" textAnchor="middle" fontSize="6" fill="#1b0a3c">Later</text>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-move_0.66s_cubic-bezier(0.6,_0,_0.2,_1)_0.09s_both]
                    ">
                      <g shapeRendering="crispEdges">
                        <rect x="34" y="38" width="28" height="7" fill="#1b0a3c" />
                        <rect x="33" y="39" width="30" height="5" fill="#1b0a3c" />
                        <rect x="34" y="39" width="28" height="5" fill="#fbf1dc" />
                        <rect x="33" y="21" width="28" height="21" fill="#1b0a3c" />
                        <rect x="32" y="22" width="30" height="19" fill="#1b0a3c" />
                        <rect x="31" y="23" width="32" height="17" fill="#1b0a3c" />
                        <rect x="33" y="22" width="28" height="19" fill="#d4f716" />
                        <rect x="32" y="23" width="30" height="17" fill="#d4f716" />
                      </g>
                      <g>
                        <image href="/landing/1dabfa7004c28a0dd2f0adb1413d1ba7.png" x="35.8235294117647" y="22.823529411764707" width="22.352941176470587" height="18.431372549019606" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/1ace99aed56ec85458fc35a5d3ae3b75.png" x="55.15492957746479" y="34.15492957746479" width="9.690140845070422" height="13.633802816901408" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.48s]
                    ">
                      <image href="/landing/4273cd5cdad7dd2a7761901be9706284.png" x="12.10958904109589" y="13.10958904109589" width="14.780821917808218" height="12.168949771689498" transform="translate(26 14) scale(-1 1) translate(-13 -14)" style={{ imageRendering: "pixelated" }} />
                    </g>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Prioritize what to build</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="
              v6-face v6-face-l [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [left:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="up" style={{ "--xn": "14", "--x": "14%", "--y": "74%", "--k": "0.82", "--d": "-5.6s", "--depth": "14", "--tag-r": "4deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
              " viewBox="0 0 18 17" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="6" y="0" width="6" height="1" fill="#f7f6f3" />
                <rect x="3" y="1" width="4" height="1" fill="#f7f6f3" />
                <rect x="7" y="1" width="4" height="1" fill="#10004a" />
                <rect x="11" y="1" width="4" height="1" fill="#f7f6f3" />
                <rect x="1" y="2" width="3" height="1" fill="#f7f6f3" />
                <rect x="4" y="2" width="3" height="1" fill="#10004a" />
                <rect x="7" y="2" width="4" height="1" fill="#253bdf" />
                <rect x="11" y="2" width="3" height="1" fill="#10004a" />
                <rect x="14" y="2" width="3" height="1" fill="#f7f6f3" />
                <rect x="1" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="3" width="2" height="1" fill="#10004a" />
                <rect x="4" y="3" width="10" height="1" fill="#253bdf" />
                <rect x="14" y="3" width="2" height="1" fill="#10004a" />
                <rect x="16" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="4" width="1" height="1" fill="#10004a" />
                <rect x="3" y="4" width="1" height="1" fill="#5c7dff" />
                <rect x="4" y="4" width="11" height="1" fill="#253bdf" />
                <rect x="15" y="4" width="1" height="1" fill="#10004a" />
                <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="5" width="1" height="1" fill="#10004a" />
                <rect x="3" y="5" width="1" height="1" fill="#5c7dff" />
                <rect x="4" y="5" width="4" height="1" fill="#253bdf" />
                <rect x="8" y="5" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="5" width="5" height="1" fill="#253bdf" />
                <rect x="15" y="5" width="1" height="1" fill="#10004a" />
                <rect x="16" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="6" width="1" height="1" fill="#10004a" />
                <rect x="3" y="6" width="1" height="1" fill="#5c7dff" />
                <rect x="4" y="6" width="3" height="1" fill="#253bdf" />
                <rect x="7" y="6" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="6" width="4" height="1" fill="#253bdf" />
                <rect x="15" y="6" width="1" height="1" fill="#10004a" />
                <rect x="16" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="7" width="1" height="1" fill="#10004a" />
                <rect x="3" y="7" width="1" height="1" fill="#5c7dff" />
                <rect x="4" y="7" width="3" height="1" fill="#253bdf" />
                <rect x="7" y="7" width="4" height="1" fill="#ffffff" />
                <rect x="11" y="7" width="4" height="1" fill="#253bdf" />
                <rect x="15" y="7" width="1" height="1" fill="#10004a" />
                <rect x="16" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="8" width="1" height="1" fill="#10004a" />
                <rect x="3" y="8" width="5" height="1" fill="#253bdf" />
                <rect x="8" y="8" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="8" width="5" height="1" fill="#253bdf" />
                <rect x="15" y="8" width="1" height="1" fill="#10004a" />
                <rect x="16" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="9" width="1" height="1" fill="#10004a" />
                <rect x="3" y="9" width="5" height="1" fill="#253bdf" />
                <rect x="8" y="9" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="9" width="5" height="1" fill="#253bdf" />
                <rect x="15" y="9" width="1" height="1" fill="#10004a" />
                <rect x="16" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="10" width="1" height="1" fill="#10004a" />
                <rect x="4" y="10" width="4" height="1" fill="#253bdf" />
                <rect x="8" y="10" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="10" width="4" height="1" fill="#253bdf" />
                <rect x="14" y="10" width="1" height="1" fill="#10004a" />
                <rect x="15" y="10" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="11" width="1" height="1" fill="#10004a" />
                <rect x="4" y="11" width="10" height="1" fill="#253bdf" />
                <rect x="14" y="11" width="1" height="1" fill="#10004a" />
                <rect x="15" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="12" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="12" width="1" height="1" fill="#10004a" />
                <rect x="5" y="12" width="8" height="1" fill="#253bdf" />
                <rect x="13" y="12" width="1" height="1" fill="#10004a" />
                <rect x="14" y="12" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="13" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="13" width="1" height="1" fill="#10004a" />
                <rect x="6" y="13" width="6" height="1" fill="#253bdf" />
                <rect x="12" y="13" width="1" height="1" fill="#10004a" />
                <rect x="13" y="13" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="6" y="14" width="2" height="1" fill="#10004a" />
                <rect x="8" y="14" width="2" height="1" fill="#253bdf" />
                <rect x="10" y="14" width="2" height="1" fill="#10004a" />
                <rect x="12" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="5" y="15" width="3" height="1" fill="#f7f6f3" />
                <rect x="8" y="15" width="2" height="1" fill="#10004a" />
                <rect x="10" y="15" width="3" height="1" fill="#f7f6f3" />
                <rect x="7" y="16" width="4" height="1" fill="#f7f6f3" />
              </svg>
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">Security</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>Security</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(162, 86, 175)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <g shapeRendering="crispEdges">
                      <rect x="0" y="0" width="60" height="60" fill="#a256af" />
                      <rect x="60" y="0" width="60" height="60" fill="#223ce2" />
                    </g>
                    <g>
                      <image href="/landing/5ecf65c299ede99a51b5ff0eb3c4ba2c.png" x="9.9375" y="0.9375" width="37.125" height="43.45" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/5ecf65c299ede99a51b5ff0eb3c4ba2c.png" x="69.9375" y="0.9375" width="37.125" height="43.45" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-shackle_0.3s_steps(3,_end)_0.24s_both]
                    ">
                      <image href="/landing/1aba7b630952756bb3cbf3d73be7462d.png" x="22.015151515151516" y="16.015151515151516" width="14.96969696969697" height="16.742424242424246" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-wiggle_0.18s_steps(2,_end)_0.18s_5_alternate_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[transform-origin:0%_100%]
                    ">
                      <image href="/landing/60d1f3735b62fd781b288480fcfdf77a.png" x="79.9237668161435" y="14.923766816143498" width="18.152466367713004" height="18.00896860986547" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g shapeRendering="crispEdges">
                      <rect x="10" y="43" width="38" height="13" fill="#1b0a3c" />
                      <rect x="9" y="44" width="40" height="11" fill="#1b0a3c" />
                      <rect x="8" y="45" width="42" height="9" fill="#1b0a3c" />
                      <rect x="10" y="44" width="38" height="11" fill="#fbf1dc" />
                      <rect x="9" y="45" width="40" height="9" fill="#fbf1dc" />
                      <rect x="70" y="43" width="38" height="13" fill="#1b0a3c" />
                      <rect x="69" y="44" width="40" height="11" fill="#1b0a3c" />
                      <rect x="68" y="45" width="42" height="9" fill="#1b0a3c" />
                      <rect x="70" y="44" width="38" height="11" fill="#fbf1dc" />
                      <rect x="69" y="45" width="40" height="9" fill="#fbf1dc" />
                    </g>
                    <text x="29" y="52.5" textAnchor="middle" fontSize="7" fill="#1b0a3c">View only</text>
                    <text x="89" y="52.5" textAnchor="middle" fontSize="7" fill="#1b0a3c">Can edit</text>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Control who can edit a file</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="
              v6-face v6-face-r [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [right:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="down" style={{ "--xn": "5", "--x": "5%", "--y": "5%", "--k": "0.92", "--d": "-1.2s", "--depth": "18", "--tag-r": "4deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
              " viewBox="0 0 18 16" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="1" y="0" width="16" height="1" fill="#f7f6f3" />
                <rect x="1" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="1" width="14" height="1" fill="#10004a" />
                <rect x="16" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="2" width="1" height="1" fill="#10004a" />
                <rect x="3" y="2" width="12" height="1" fill="#1f3473" />
                <rect x="15" y="2" width="1" height="1" fill="#10004a" />
                <rect x="16" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="3" width="1" height="1" fill="#10004a" />
                <rect x="3" y="3" width="1" height="1" fill="#1f3473" />
                <rect x="4" y="3" width="1" height="1" fill="#d9fa3e" />
                <rect x="5" y="3" width="1" height="1" fill="#1f3473" />
                <rect x="6" y="3" width="1" height="1" fill="#ff7b00" />
                <rect x="7" y="3" width="2" height="1" fill="#1f3473" />
                <rect x="9" y="3" width="5" height="1" fill="#aab3d6" />
                <rect x="14" y="3" width="1" height="1" fill="#1f3473" />
                <rect x="15" y="3" width="1" height="1" fill="#10004a" />
                <rect x="16" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="4" width="1" height="1" fill="#10004a" />
                <rect x="3" y="4" width="12" height="1" fill="#1f3473" />
                <rect x="15" y="4" width="1" height="1" fill="#10004a" />
                <rect x="16" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="5" width="14" height="1" fill="#10004a" />
                <rect x="16" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="6" width="1" height="1" fill="#10004a" />
                <rect x="3" y="6" width="12" height="1" fill="#1f3473" />
                <rect x="15" y="6" width="1" height="1" fill="#10004a" />
                <rect x="16" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="7" width="1" height="1" fill="#10004a" />
                <rect x="3" y="7" width="1" height="1" fill="#1f3473" />
                <rect x="4" y="7" width="1" height="1" fill="#d9fa3e" />
                <rect x="5" y="7" width="1" height="1" fill="#1f3473" />
                <rect x="6" y="7" width="1" height="1" fill="#d9fa3e" />
                <rect x="7" y="7" width="2" height="1" fill="#1f3473" />
                <rect x="9" y="7" width="5" height="1" fill="#aab3d6" />
                <rect x="14" y="7" width="1" height="1" fill="#1f3473" />
                <rect x="15" y="7" width="1" height="1" fill="#10004a" />
                <rect x="16" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="8" width="1" height="1" fill="#10004a" />
                <rect x="3" y="8" width="12" height="1" fill="#1f3473" />
                <rect x="15" y="8" width="1" height="1" fill="#10004a" />
                <rect x="16" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="9" width="14" height="1" fill="#10004a" />
                <rect x="16" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="10" width="1" height="1" fill="#10004a" />
                <rect x="3" y="10" width="12" height="1" fill="#1f3473" />
                <rect x="15" y="10" width="1" height="1" fill="#10004a" />
                <rect x="16" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="11" width="1" height="1" fill="#10004a" />
                <rect x="3" y="11" width="1" height="1" fill="#1f3473" />
                <rect x="4" y="11" width="1" height="1" fill="#ff7b00" />
                <rect x="5" y="11" width="1" height="1" fill="#1f3473" />
                <rect x="6" y="11" width="1" height="1" fill="#d9fa3e" />
                <rect x="7" y="11" width="2" height="1" fill="#1f3473" />
                <rect x="9" y="11" width="5" height="1" fill="#aab3d6" />
                <rect x="14" y="11" width="1" height="1" fill="#1f3473" />
                <rect x="15" y="11" width="1" height="1" fill="#10004a" />
                <rect x="16" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="12" width="1" height="1" fill="#10004a" />
                <rect x="3" y="12" width="12" height="1" fill="#1f3473" />
                <rect x="15" y="12" width="1" height="1" fill="#10004a" />
                <rect x="16" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="13" width="14" height="1" fill="#10004a" />
                <rect x="16" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="14" width="3" height="1" fill="#f7f6f3" />
                <rect x="4" y="14" width="2" height="1" fill="#10004a" />
                <rect x="6" y="14" width="6" height="1" fill="#f7f6f3" />
                <rect x="12" y="14" width="2" height="1" fill="#10004a" />
                <rect x="14" y="14" width="3" height="1" fill="#f7f6f3" />
                <rect x="3" y="15" width="4" height="1" fill="#f7f6f3" />
                <rect x="11" y="15" width="4" height="1" fill="#f7f6f3" />
              </svg>
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">Backend</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>Backend</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(251, 224, 196)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <g shapeRendering="crispEdges">
                      <rect x="10" y="9" width="38" height="44" fill="#1b0a3c" />
                      <rect x="9" y="10" width="40" height="42" fill="#1b0a3c" />
                      <rect x="8" y="11" width="42" height="40" fill="#1b0a3c" />
                      <rect x="10" y="10" width="38" height="42" fill="#fbf1dc" />
                      <rect x="9" y="11" width="40" height="40" fill="#fbf1dc" />
                      <rect x="72" y="9" width="38" height="44" fill="#1b0a3c" />
                      <rect x="71" y="10" width="40" height="42" fill="#1b0a3c" />
                      <rect x="70" y="11" width="42" height="40" fill="#1b0a3c" />
                      <rect x="72" y="10" width="38" height="42" fill="#fbf1dc" />
                      <rect x="71" y="11" width="40" height="40" fill="#fbf1dc" />
                    </g>
                    <g>
                      <image href="/landing/1dabfa7004c28a0dd2f0adb1413d1ba7.png" x="11.235294117647058" y="24.235294117647058" width="33.529411764705884" height="27.647058823529413" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/72a4227b07cc18813079e30e7f9883a8.png" x="19.967611336032387" y="13.96761133603239" width="19.06477732793522" height="13.97165991902834" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <text x="29.5" y="40" textAnchor="middle" fontSize="8" fill="#1b0a3c">1</text>
                    <g>
                      <image href="/landing/1dabfa7004c28a0dd2f0adb1413d1ba7.png" x="73.23529411764706" y="24.235294117647058" width="33.529411764705884" height="27.647058823529413" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-drop_0.36s_cubic-bezier(0.3,_0,_0.6,_1.4)_0.3s_both]
                    ">
                      <image href="/landing/72a4227b07cc18813079e30e7f9883a8.png" x="81.96761133603239" y="13.96761133603239" width="19.06477732793522" height="13.97165991902834" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <text x="91.5" y="40" textAnchor="middle" fontSize="8" fill="#1b0a3c">1</text>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-spin_0.54s_steps(8,_end)_0.09s_both]
                    ">
                      <image href="/landing/9dfac0d5553398be87f7419f49cb6b0e.png" x="50.94736842105263" y="20.94736842105263" width="18.105263157894736" height="18.45614035087719" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.48s]
                    ">
                      <image href="/landing/d48d088d1b9594472f1b6b973d88f737.png" x="100.1213389121339" y="2.1213389121338913" width="15.757322175732218" height="15.757322175732218" style={{ imageRendering: "pixelated" }} />
                    </g>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Save a shopping cart</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="
              v6-face v6-face-r [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [right:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="down" style={{ "--xn": "15", "--x": "15%", "--y": "28%", "--k": "0.82", "--d": "-3.3s", "--depth": "11", "--tag-r": "-3deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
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
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">AI / ML</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>AI / ML</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(167, 247, 237)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <image href="/landing/8112b2a6bdef7e7e13e1a338b6c103ec.png" x="28" y="4" width="64" height="53" style={{ imageRendering: "pixelated" }} />
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-snap_0.3s_steps(4,_end)_0.12s_both]
                    ">
                      <g>
                        <image href="/landing/d4cea33278910b039319a90f02c89073.png" x="27.067357512953368" y="3.067357512953368" width="13.865284974093264" height="14.176165803108809" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/d4cea33278910b039319a90f02c89073.png" x="79.06735751295336" y="3.067357512953368" width="13.865284974093264" height="14.176165803108809" transform="translate(92 4) scale(-1 1) translate(-80 -4)" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/d4cea33278910b039319a90f02c89073.png" x="27.067357512953368" y="44.067357512953365" width="13.865284974093264" height="14.176165803108809" transform="translate(28 57.310880829015545) scale(1 -1) translate(-28 -45)" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/d4cea33278910b039319a90f02c89073.png" x="79.06735751295336" y="44.067357512953365" width="13.865284974093264" height="14.176165803108809" transform="translate(92 57.310880829015545) scale(-1 -1) translate(-80 -45)" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.27s]
                    ">
                      <g>
                        <image href="/landing/3bd0ebc7f0e57d80cb39213566c8870f.png" x="68.7" y="-0.30000000000000004" width="28.6" height="14.906666666666666" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <text x="83" y="11" textAnchor="middle" fontSize="8" fill="#1b0a3c">Dog</text>
                    </g>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Recognize objects in photos</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="
              v6-face v6-face-r [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [right:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="up" style={{ "--xn": "4", "--x": "4%", "--y": "50%", "--k": "0.9", "--d": "-5s", "--depth": "24", "--tag-r": "3deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
              " viewBox="0 0 18 16" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="3" y="0" width="14" height="1" fill="#f7f6f3" />
                <rect x="2" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="1" width="12" height="1" fill="#10004a" />
                <rect x="16" y="1" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="2" width="2" height="1" fill="#f7f6f3" />
                <rect x="3" y="2" width="1" height="1" fill="#10004a" />
                <rect x="4" y="2" width="2" height="1" fill="#ffffff" />
                <rect x="6" y="2" width="2" height="1" fill="#10004a" />
                <rect x="8" y="2" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="2" width="2" height="1" fill="#10004a" />
                <rect x="12" y="2" width="2" height="1" fill="#ffffff" />
                <rect x="14" y="2" width="2" height="1" fill="#10004a" />
                <rect x="16" y="2" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="3" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="3" width="1" height="1" fill="#10004a" />
                <rect x="3" y="3" width="2" height="1" fill="#ffffff" />
                <rect x="5" y="3" width="2" height="1" fill="#10004a" />
                <rect x="7" y="3" width="2" height="1" fill="#ffffff" />
                <rect x="9" y="3" width="2" height="1" fill="#10004a" />
                <rect x="11" y="3" width="2" height="1" fill="#ffffff" />
                <rect x="13" y="3" width="2" height="1" fill="#10004a" />
                <rect x="15" y="3" width="2" height="1" fill="#f7f6f3" />
                <rect x="0" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="4" width="13" height="1" fill="#10004a" />
                <rect x="14" y="4" width="4" height="1" fill="#f7f6f3" />
                <rect x="0" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="5" width="16" height="1" fill="#10004a" />
                <rect x="17" y="5" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="6" width="1" height="1" fill="#10004a" />
                <rect x="2" y="6" width="2" height="1" fill="#ffffff" />
                <rect x="4" y="6" width="2" height="1" fill="#10004a" />
                <rect x="6" y="6" width="2" height="1" fill="#ffffff" />
                <rect x="8" y="6" width="2" height="1" fill="#10004a" />
                <rect x="10" y="6" width="2" height="1" fill="#ffffff" />
                <rect x="12" y="6" width="2" height="1" fill="#10004a" />
                <rect x="14" y="6" width="2" height="1" fill="#ffffff" />
                <rect x="16" y="6" width="1" height="1" fill="#10004a" />
                <rect x="17" y="6" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="16" height="1" fill="#10004a" />
                <rect x="17" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#10004a" />
                <rect x="2" y="8" width="14" height="1" fill="#1f3473" />
                <rect x="16" y="8" width="1" height="1" fill="#10004a" />
                <rect x="17" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#10004a" />
                <rect x="2" y="9" width="1" height="1" fill="#1f3473" />
                <rect x="3" y="9" width="3" height="1" fill="#ffffff" />
                <rect x="6" y="9" width="10" height="1" fill="#1f3473" />
                <rect x="16" y="9" width="1" height="1" fill="#10004a" />
                <rect x="17" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="1" height="1" fill="#10004a" />
                <rect x="2" y="10" width="14" height="1" fill="#1f3473" />
                <rect x="16" y="10" width="1" height="1" fill="#10004a" />
                <rect x="17" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="11" width="1" height="1" fill="#10004a" />
                <rect x="2" y="11" width="1" height="1" fill="#1f3473" />
                <rect x="3" y="11" width="5" height="1" fill="#ffffff" />
                <rect x="8" y="11" width="3" height="1" fill="#1f3473" />
                <rect x="11" y="11" width="2" height="1" fill="#ff3b30" />
                <rect x="13" y="11" width="3" height="1" fill="#1f3473" />
                <rect x="16" y="11" width="1" height="1" fill="#10004a" />
                <rect x="17" y="11" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="12" width="1" height="1" fill="#10004a" />
                <rect x="2" y="12" width="9" height="1" fill="#1f3473" />
                <rect x="11" y="12" width="2" height="1" fill="#ff3b30" />
                <rect x="13" y="12" width="3" height="1" fill="#1f3473" />
                <rect x="16" y="12" width="1" height="1" fill="#10004a" />
                <rect x="17" y="12" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="13" width="1" height="1" fill="#10004a" />
                <rect x="2" y="13" width="14" height="1" fill="#1f3473" />
                <rect x="16" y="13" width="1" height="1" fill="#10004a" />
                <rect x="17" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="14" width="16" height="1" fill="#10004a" />
                <rect x="17" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="15" width="18" height="1" fill="#f7f6f3" />
              </svg>
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">Video editing</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>Video editing</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(220, 217, 249)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <g shapeRendering="crispEdges">
                      <rect x="5" y="2" width="110" height="37" fill="#1b0a3c" />
                      <rect x="4" y="3" width="112" height="35" fill="#1b0a3c" />
                      <rect x="3" y="4" width="114" height="33" fill="#1b0a3c" />
                      <rect x="5" y="3" width="110" height="35" fill="#7b8ff0" />
                      <rect x="4" y="4" width="112" height="33" fill="#7b8ff0" />
                    </g>
                    <g>
                      <image href="/landing/69d974a58cac6f554c1b475d8b2117b1.png" x="9.178082191780822" y="6.178082191780822" width="13.643835616438356" height="7.342465753424657" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/69d974a58cac6f554c1b475d8b2117b1.png" x="47.31506849315068" y="29.315068493150687" width="11.36986301369863" height="6.1187214611872145" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/78743738fb863e7a4f47f5dec7f4300f.png" x="15.859315589353612" y="10.859315589353612" width="22.281368821292777" height="19.23954372623574" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/2c4214c43f9a3ac3bd41f302bd896922.png" x="76.2967032967033" y="3.2967032967032965" width="34.40659340659341" height="37.018315018315015" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-ball_0.66s_cubic-bezier(0.3,_0,_0.6,_1)_0.09s_both]
                    ">
                      <image href="/landing/21db44b8bb153c6b5be459b01b0d7456.png" x="36.81578947368421" y="4.815789473684211" width="17.36842105263158" height="17.842105263157894" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g shapeRendering="crispEdges">
                      <rect x="4" y="41" width="112" height="15" fill="#1b0a3c" />
                      <rect x="3" y="42" width="114" height="13" fill="#1b0a3c" />
                      <rect x="4" y="42" width="112" height="13" fill="#1b0a3c" />
                      <rect x="5" y="43" width="35" height="11" fill="#c4b2fb" />
                      <rect x="42" y="43" width="36" height="11" fill="#6db7ff" />
                      <rect x="80" y="43" width="35" height="11" fill="#c6f20f" />
                    </g>
                    <svg className="[display:inline] [vertical-align:baseline]" x="5" y="43" width="35" height="11" viewBox="5 43 35 11" overflow="hidden">
                      <g>
                        <image href="/landing/767ee80a0444becfccb0615bbe404e20.png" x="4.392857142857143" y="44.392857142857146" width="36.214285714285715" height="15.535714285714285" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </svg>
                    <svg className="[display:inline] [vertical-align:baseline]" x="42" y="43" width="36" height="11" viewBox="42 43 36 11" overflow="hidden">
                      <g>
                        <image href="/landing/69d974a58cac6f554c1b475d8b2117b1.png" x="51.31506849315068" y="44.31506849315068" width="11.36986301369863" height="6.1187214611872145" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </svg>
                    <svg className="[display:inline] [vertical-align:baseline]" x="80" y="43" width="35" height="11" viewBox="80 43 35 11" overflow="hidden">
                      <g>
                        <image href="/landing/bde2c09c3beb9755a7932d0ae3167ed0.png" x="79.26315789473684" y="45.26315789473684" width="36.473684210526315" height="14.010526315789473" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </svg>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-playhead_0.84s_steps(12,_end)_0.12s_both]
                    ">
                      <g shapeRendering="crispEdges">
                        <rect x="77" y="37" width="4" height="17" fill="#1b0a3c" />
                        <rect x="78" y="38" width="2" height="15" fill="#d4f716" />
                      </g>
                      <g>
                        <image href="/landing/10b0944baff2ee7a59b70dbba275e8d7.png" x="74.31428571428572" y="50.31428571428572" width="9.371428571428572" height="11.382857142857143" style={{ imageRendering: "pixelated" }} />
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Trim and assemble a video</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
            <div className="
              v6-face v6-face-r [--s:calc(clamp(88px,_9vw,_146px)_*_var(--k))] absolute [top:var(--y)]
              [width:var(--s)] [height:var(--s)]
              [transform:translate3d(calc(var(--mx,_0)_*_var(--depth,_0)_*_-1px),_calc(var(--my,_0)_*_var(--depth,_0)_*_-1px),_0)]
              pointer-events-auto [right:var(--x)]
              [animation:ld-v6-pop_0.6s_var(--ease)_calc(2.3s_+_var(--d)_*_-0.05)_both,_ld-v6-float_7s_ease-in-out_var(--d)_infinite_alternate]!
              hover:z-[2]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[opacity:0.3]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[filter:blur(1px)]
              [.v6-faces:has(.v6-face:hover)_&:not(:hover)_>_:is(.v6-face-art,_.v6-role)]:[transition-delay:0.09s]
              motion-reduce:[animation:none]!
            " data-open="up" style={{ "--xn": "14", "--x": "14%", "--y": "73%", "--k": "0.85", "--d": "-0.6s", "--depth": "16", "--tag-r": "-4deg" } as CSSProperties}>
              <svg className="
                v6-face-art [vertical-align:baseline] block [width:100%] [height:100%] overflow-visible
                [image-rendering:pixelated]
                [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
              " viewBox="0 0 18 18" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="7" y="0" width="4" height="1" fill="#f7f6f3" />
                <rect x="6" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="8" y="1" width="2" height="1" fill="#10004a" />
                <rect x="10" y="1" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="2" width="5" height="1" fill="#f7f6f3" />
                <rect x="7" y="2" width="1" height="1" fill="#10004a" />
                <rect x="8" y="2" width="2" height="1" fill="#ff7b00" />
                <rect x="10" y="2" width="1" height="1" fill="#10004a" />
                <rect x="11" y="2" width="5" height="1" fill="#f7f6f3" />
                <rect x="2" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="3" width="2" height="1" fill="#10004a" />
                <rect x="5" y="3" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="3" width="1" height="1" fill="#10004a" />
                <rect x="8" y="3" width="2" height="1" fill="#ff7b00" />
                <rect x="10" y="3" width="1" height="1" fill="#10004a" />
                <rect x="11" y="3" width="2" height="1" fill="#f7f6f3" />
                <rect x="13" y="3" width="2" height="1" fill="#10004a" />
                <rect x="15" y="3" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="4" width="1" height="1" fill="#10004a" />
                <rect x="4" y="4" width="1" height="1" fill="#ff7b00" />
                <rect x="5" y="4" width="3" height="1" fill="#10004a" />
                <rect x="8" y="4" width="2" height="1" fill="#ff7b00" />
                <rect x="10" y="4" width="3" height="1" fill="#10004a" />
                <rect x="13" y="4" width="1" height="1" fill="#ff7b00" />
                <rect x="14" y="4" width="1" height="1" fill="#10004a" />
                <rect x="15" y="4" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="5" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="5" width="1" height="1" fill="#10004a" />
                <rect x="5" y="5" width="8" height="1" fill="#ff7b00" />
                <rect x="13" y="5" width="1" height="1" fill="#10004a" />
                <rect x="14" y="5" width="2" height="1" fill="#f7f6f3" />
                <rect x="0" y="6" width="3" height="1" fill="#f7f6f3" />
                <rect x="3" y="6" width="1" height="1" fill="#10004a" />
                <rect x="4" y="6" width="4" height="1" fill="#ff7b00" />
                <rect x="8" y="6" width="2" height="1" fill="#10004a" />
                <rect x="10" y="6" width="4" height="1" fill="#ff7b00" />
                <rect x="14" y="6" width="1" height="1" fill="#10004a" />
                <rect x="15" y="6" width="3" height="1" fill="#f7f6f3" />
                <rect x="0" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="7" width="3" height="1" fill="#10004a" />
                <rect x="4" y="7" width="3" height="1" fill="#ff7b00" />
                <rect x="7" y="7" width="1" height="1" fill="#10004a" />
                <rect x="8" y="7" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="7" width="1" height="1" fill="#10004a" />
                <rect x="11" y="7" width="3" height="1" fill="#ff7b00" />
                <rect x="14" y="7" width="3" height="1" fill="#10004a" />
                <rect x="17" y="7" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="8" width="1" height="1" fill="#10004a" />
                <rect x="2" y="8" width="5" height="1" fill="#ff7b00" />
                <rect x="7" y="8" width="1" height="1" fill="#10004a" />
                <rect x="8" y="8" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="8" width="1" height="1" fill="#10004a" />
                <rect x="11" y="8" width="5" height="1" fill="#ff7b00" />
                <rect x="16" y="8" width="1" height="1" fill="#10004a" />
                <rect x="17" y="8" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="9" width="1" height="1" fill="#10004a" />
                <rect x="2" y="9" width="5" height="1" fill="#ff7b00" />
                <rect x="7" y="9" width="1" height="1" fill="#10004a" />
                <rect x="8" y="9" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="9" width="1" height="1" fill="#10004a" />
                <rect x="11" y="9" width="5" height="1" fill="#ff7b00" />
                <rect x="16" y="9" width="1" height="1" fill="#10004a" />
                <rect x="17" y="9" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="1" y="10" width="3" height="1" fill="#10004a" />
                <rect x="4" y="10" width="3" height="1" fill="#ff7b00" />
                <rect x="7" y="10" width="1" height="1" fill="#10004a" />
                <rect x="8" y="10" width="2" height="1" fill="#ffffff" />
                <rect x="10" y="10" width="1" height="1" fill="#10004a" />
                <rect x="11" y="10" width="3" height="1" fill="#ff7b00" />
                <rect x="14" y="10" width="3" height="1" fill="#10004a" />
                <rect x="17" y="10" width="1" height="1" fill="#f7f6f3" />
                <rect x="0" y="11" width="3" height="1" fill="#f7f6f3" />
                <rect x="3" y="11" width="1" height="1" fill="#10004a" />
                <rect x="4" y="11" width="4" height="1" fill="#ff7b00" />
                <rect x="8" y="11" width="2" height="1" fill="#10004a" />
                <rect x="10" y="11" width="4" height="1" fill="#ff7b00" />
                <rect x="14" y="11" width="1" height="1" fill="#10004a" />
                <rect x="15" y="11" width="3" height="1" fill="#f7f6f3" />
                <rect x="2" y="12" width="2" height="1" fill="#f7f6f3" />
                <rect x="4" y="12" width="1" height="1" fill="#10004a" />
                <rect x="5" y="12" width="8" height="1" fill="#ff7b00" />
                <rect x="13" y="12" width="1" height="1" fill="#10004a" />
                <rect x="14" y="12" width="2" height="1" fill="#f7f6f3" />
                <rect x="2" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="13" width="1" height="1" fill="#10004a" />
                <rect x="4" y="13" width="1" height="1" fill="#ff7b00" />
                <rect x="5" y="13" width="3" height="1" fill="#10004a" />
                <rect x="8" y="13" width="2" height="1" fill="#ff7b00" />
                <rect x="10" y="13" width="3" height="1" fill="#10004a" />
                <rect x="13" y="13" width="1" height="1" fill="#ff7b00" />
                <rect x="14" y="13" width="1" height="1" fill="#10004a" />
                <rect x="15" y="13" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="3" y="14" width="2" height="1" fill="#10004a" />
                <rect x="5" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="14" width="1" height="1" fill="#10004a" />
                <rect x="8" y="14" width="2" height="1" fill="#ff7b00" />
                <rect x="10" y="14" width="1" height="1" fill="#10004a" />
                <rect x="11" y="14" width="2" height="1" fill="#f7f6f3" />
                <rect x="13" y="14" width="2" height="1" fill="#10004a" />
                <rect x="15" y="14" width="1" height="1" fill="#f7f6f3" />
                <rect x="2" y="15" width="5" height="1" fill="#f7f6f3" />
                <rect x="7" y="15" width="1" height="1" fill="#10004a" />
                <rect x="8" y="15" width="2" height="1" fill="#ff7b00" />
                <rect x="10" y="15" width="1" height="1" fill="#10004a" />
                <rect x="11" y="15" width="5" height="1" fill="#f7f6f3" />
                <rect x="6" y="16" width="2" height="1" fill="#f7f6f3" />
                <rect x="8" y="16" width="2" height="1" fill="#10004a" />
                <rect x="10" y="16" width="2" height="1" fill="#f7f6f3" />
                <rect x="7" y="17" width="4" height="1" fill="#f7f6f3" />
              </svg>
              <span className="
                v6-role [transition:scale_0.5s_var(--ease),_opacity_0.15s_ease,_filter_0.15s_ease]
                absolute [left:50%] [bottom:-13px] [translate:-50%_0] [rotate:var(--tag-r,_-3deg)]
                [padding:5px_10px_4px] [border:1.5px_solid_var(--ink)] [border-radius:8px]
                [background:#fff] [box-shadow:0_3px_0_var(--ink)] [color:var(--ink)] [font-size:13px]
                [font-weight:700] [line-height:1] [letter-spacing:-0.005em] whitespace-nowrap
                [.v6-face:hover_&]:[opacity:0] [.v6-face:hover_&]:[transition:opacity_0.1s_ease_0.09s]
                after:[content:''] after:inline-block after:[margin-left:7px]
                after:[border-left:7px_solid_var(--ink)] after:[border-top:4.5px_solid_transparent]
                after:[border-bottom:4.5px_solid_transparent] after:[vertical-align:0]
              ">DevOps</span>
              <div className="
                absolute z-[5] [width:clamp(290px,_26cqw,_410px)] [padding:12px_12px_14px]
                [border:2px_solid_var(--ink)] [border-radius:18px] [background:#fffdf6]
                [box-shadow:0_6px_0_var(--ink)] [color:var(--ink)] [opacity:0] [scale:0.55] invisible
                [transition:opacity_0.08s_ease-in,_scale_0.1s_ease-in,_visibility_0s_linear_0.1s]
                [.v6-face-l_&]:[left:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-l_&]:[transform-origin:calc(var(--xn)_*_1cqw)_30%]
                [.v6-face-r_&]:[right:calc(18px_-_var(--xn)_*_1cqw)]
                [.v6-face-r_&]:[transform-origin:calc(100%_-_var(--xn)_*_1cqw)_30%]
                [.v6-face[data-open='down']_&]:[top:-14px] [.v6-face[data-open='up']_&]:[bottom:-18px]
                [.v6-face:hover_&]:[opacity:1] [.v6-face:hover_&]:[scale:1]
                [.v6-face:hover_&]:[visibility:visible]
                [.v6-face:hover_&]:[transition:opacity_0.3s_ease_0.09s,_scale_0.65s_var(--ease)_0.09s,_visibility_0s_0.09s]
                [&_svg_g]:[transform-box:fill-box] [&_svg_g]:[transform-origin:center]
              ">
                <div className="
                  flex items-center justify-between [padding:0_4px_10px] [&_b]:[font-size:19px]
                  [&_b]:[font-weight:800] [&_b]:[letter-spacing:-0.01em] [&_span]:[font-size:26px]
                  [&_span]:[font-weight:700] [&_span]:[line-height:0.6]
                ">
                  <b>DevOps</b>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="
                  overflow-hidden [border-radius:12px] [&_svg]:block [&_svg]:[width:100%]
                  [&_svg]:[height:auto] [&_svg]:overflow-hidden
                  [&_svg_text]:[font-family:var(--font-pixelify),_var(--ui)] [&_svg_text]:[font-weight:700]
                  [&_svg_text]:[font-variant-ligatures:none]
                " style={{ background: "rgb(255, 194, 122)" }}>
                  <svg className="[display:inline] [vertical-align:baseline]" viewBox="0 0 120 60">
                    <g shapeRendering="crispEdges">
                      <rect x="6" y="8" width="38" height="44" fill="#1b0a3c" />
                      <rect x="5" y="9" width="40" height="42" fill="#1b0a3c" />
                      <rect x="4" y="10" width="42" height="40" fill="#1b0a3c" />
                      <rect x="6" y="9" width="38" height="42" fill="#fbf1dc" />
                      <rect x="5" y="10" width="40" height="40" fill="#fbf1dc" />
                      <rect x="10" y="38" width="30" height="11" fill="#1b0a3c" />
                      <rect x="9" y="39" width="32" height="9" fill="#1b0a3c" />
                      <rect x="8" y="40" width="34" height="7" fill="#1b0a3c" />
                      <rect x="10" y="39" width="30" height="9" fill="#fbf1dc" />
                      <rect x="9" y="40" width="32" height="7" fill="#fbf1dc" />
                    </g>
                    <text x="25" y="46" textAnchor="middle" fontSize="7" fill="#1b0a3c">Publish</text>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-bob_0.24s_steps(2,_end)_0.12s_6_alternate_both]
                    ">
                      <image href="/landing/8c4c2c513b3572a995364ace4f39b1f2.png" x="10.517110266159696" y="11.517110266159696" width="28.96577946768061" height="21.551330798479086" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/6783c16fb9493df8b338f413abaaa4dc.png" x="48.34497816593886" y="23.344978165938866" width="11.31004366812227" height="9.344978165938864" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g shapeRendering="crispEdges">
                      <rect x="66" y="6" width="48" height="42" fill="#1b0a3c" />
                      <rect x="65" y="7" width="50" height="40" fill="#1b0a3c" />
                      <rect x="64" y="8" width="52" height="38" fill="#1b0a3c" />
                      <rect x="66" y="7" width="48" height="40" fill="#fbf1dc" />
                      <rect x="65" y="8" width="50" height="38" fill="#fbf1dc" />
                      <rect x="77" y="9" width="36" height="4" fill="#1b0a3c" />
                      <rect x="68" y="32" width="21" height="14" fill="#1b0a3c" />
                      <rect x="69" y="33" width="19" height="12" fill="#b4c2ff" />
                      <rect x="92" y="32" width="21" height="14" fill="#1b0a3c" />
                      <rect x="93" y="33" width="19" height="12" fill="#b4c2ff" />
                    </g>
                    <g>
                      <image href="/landing/84ccfa830bc4180d04284a932ce1506f.png" x="65.16976127320955" y="13.169761273209549" width="49.6604774535809" height="15.862068965517242" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/fb6de1c3cd8274379cd908d75996be29.png" x="72.33198380566802" y="32.83198380566802" width="12.336032388663966" height="12.246963562753036" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/72a4227b07cc18813079e30e7f9883a8.png" x="94.08906882591093" y="34.08906882591093" width="16.821862348178136" height="12.327935222672064" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g>
                      <image href="/landing/1a4259917f7a04e2c2522bdcc6206ca3.png" x="61.1875" y="1.1875" width="14.625" height="14.841666666666667" style={{ imageRendering: "pixelated" }} />
                    </g>
                    <g className="
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation:ld-pk-pop_0.27s_steps(4,_end)_both]
                      [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&]:[animation-delay:0.27s]
                    ">
                      <g>
                        <image href="/landing/4273cd5cdad7dd2a7761901be9706284.png" x="65.31506849315069" y="42.31506849315068" width="11.36986301369863" height="9.360730593607306" transform="translate(76 43) scale(-1 1) translate(-66 -43)" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/4273cd5cdad7dd2a7761901be9706284.png" x="107.31506849315069" y="42.31506849315068" width="11.36986301369863" height="9.360730593607306" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <g>
                        <image href="/landing/3bd0ebc7f0e57d80cb39213566c8870f.png" x="75.5" y="42.5" width="33" height="17.2" style={{ imageRendering: "pixelated" }} />
                      </g>
                      <text x="92" y="54" textAnchor="middle" fontSize="8" fill="#1b0a3c">Live</text>
                    </g>
                  </svg>
                </div>
                <div className="
                  flex items-center [gap:10px] [padding:12px_6px_0] [font-size:15px] [font-weight:700]
                  whitespace-nowrap
                ">
                  <i className="
                    [flex:none] [width:0] [height:0] [border-left:13px_solid_var(--ink)]
                    [border-top:8px_solid_transparent] [border-bottom:8px_solid_transparent]
                  " />
                  <span>Publish a website</span>
                  <span className="
                    [flex:1] [min-width:40px] [height:8px] overflow-hidden [border-radius:99px]
                    [background:var(--lavender,_#b9b3f0)] [&_b]:block [&_b]:[width:42%] [&_b]:[height:100%]
                    [&_b]:[border-radius:inherit] [&_b]:[background:var(--lime)]
                    [@media(prefers-reduced-motion:_no-preference)]:[.v6-face:hover_&_b]:[animation:ld-pk-bar_0.96s_var(--ease)_0.18s_both]
                  ">
                    <b />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="
            relative z-[1] [flex:1] [min-height:96px] [margin-top:clamp(14px,_2.6vh,_28px)]
            [animation:ld-v6-up_.9s_var(--ease)_2.05s_both]! motion-reduce:[animation:none]!
          " aria-hidden="true">
            <img alt="" className="
              v6-pose-laptop is-in [vertical-align:baseline] [display:inline] absolute [left:50%]
              [top:0] [height:clamp(250px,_132%,_520px)] [width:auto] [max-width:none]
              [translate:-50%_0]
              [filter:drop-shadow(var(--stk)_0_0_var(--paper))_drop-shadow(calc(var(--stk)_*_-1)_0_0_var(--paper))_drop-shadow(0_var(--stk)_0_var(--paper))_drop-shadow(0_calc(var(--stk)_*_-1)_0_var(--paper))]
              [opacity:0] [transform:translateY(10%)]
              [transition:opacity_0.2s_ease-in,_transform_0.25s_ease-in] [&.is-in]:[opacity:1]
              [&.is-in]:[transform:none]
              [&.is-in]:[transition:opacity_0.25s_ease-out_0.22s,_transform_0.6s_var(--ease)_0.22s]
            " src="/landing/2dcaaee12f1fb853f9885b4246016f7f.webp" />
            <img alt="" className="
              v6-pose-scientist [vertical-align:baseline] [display:inline] absolute [left:50%] [top:0]
              [height:clamp(250px,_132%,_520px)] [width:auto] [max-width:none] [translate:-50%_0]
              [filter:drop-shadow(var(--stk)_0_0_var(--paper))_drop-shadow(calc(var(--stk)_*_-1)_0_0_var(--paper))_drop-shadow(0_var(--stk)_0_var(--paper))_drop-shadow(0_calc(var(--stk)_*_-1)_0_var(--paper))]
              [opacity:0] [transform:translateY(10%)]
              [transition:opacity_0.2s_ease-in,_transform_0.25s_ease-in] [&.is-in]:[opacity:1]
              [&.is-in]:[transform:none]
              [&.is-in]:[transition:opacity_0.25s_ease-out_0.22s,_transform_0.6s_var(--ease)_0.22s]
            " src="/landing/a34861e34a2378cb0332043067d66d73.webp" />
          </div>
        </main>
      </div>
    </div>
  );
}
