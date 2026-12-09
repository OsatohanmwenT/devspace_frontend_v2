import { APP_URL } from "~/config/landing";

const Arrow = () => (
  <svg className="[display:inline] [vertical-align:baseline]" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#10004a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l6-6M4 3h5v5" />
  </svg>
);

/* The compact bar that pops in when you scroll back up (behaviour: behaviors.ts, stickyNav). */
export function StickyNav() {
  return (
    <div className="sticky [top:16px] [height:0] z-[100] flex justify-center pointer-events-none">
      <nav className="
        stk [--ink:#10004a] pointer-events-auto flex items-center [gap:28px] [height:54px]
        box-border [padding:0_9px_0_18px] [border-radius:9px] [background:#10004a]
        [transform:translateY(-24px)] [opacity:0] invisible
        [transition:transform_.3s_ease-out,opacity_.3s_ease-out,visibility_0s_linear_.3s]
        [&.on]:[transform:none] [&.on]:[opacity:1] [&.on]:[visibility:visible]
        [&.on]:[transition:transform_.3s_ease-out,opacity_.3s_ease-out,visibility_0s]
        max-[761px]:[gap:20px] motion-reduce:[transform:none]
        motion-reduce:[transition:opacity_.2s_ease,visibility_0s_linear_.2s]
        motion-reduce:[&.on]:[transition:opacity_.2s_ease,visibility_0s]
      " aria-label="Quick navigation">
        <a className="inline-flex focus-visible:[outline:3px_solid_#2f5be8] focus-visible:[outline-offset:3px]" href="#top" aria-label="Devspace home">
          <img className="
            [max-width:none] [vertical-align:baseline] [display:inline] [.stk_&]:[height:27px]
            [.stk_&]:[width:auto] [.stk_&]:block
          " src="/landing/618b858228031d9dc2fc811138735b3e.png" alt="Devspace" />
        </a>
        <div className="[.stk_&]:flex [.stk_&]:[gap:16px] max-[761px]:[.stk_&]:hidden">
          <a className="
            [font:400_18px/1_var(--font-rubik),var(--font-inter),system-ui,sans-serif]
            [letter-spacing:-.04em] [color:var(--ink)] no-underline [padding:8px_2px]
            [border-radius:6px] [transition:opacity_.15s_ease] hover:[opacity:.6]
            focus-visible:[outline:3px_solid_#2f5be8] focus-visible:[outline-offset:3px]
            [.stk_&]:[color:#f3f5ff] [.stk_&]:[font-size:12.75px] [.stk_&]:[padding:6px_2px]
          " href="#inside">How it works</a>{" "}
          <a className="
            [font:400_18px/1_var(--font-rubik),var(--font-inter),system-ui,sans-serif]
            [letter-spacing:-.04em] [color:var(--ink)] no-underline [padding:8px_2px]
            [border-radius:6px] [transition:opacity_.15s_ease] hover:[opacity:.6]
            focus-visible:[outline:3px_solid_#2f5be8] focus-visible:[outline-offset:3px]
            [.stk_&]:[color:#f3f5ff] [.stk_&]:[font-size:12.75px] [.stk_&]:[padding:6px_2px]
          " href="#pa-paths">Learning Paths</a>{" "}
          <a className="
            [font:400_18px/1_var(--font-rubik),var(--font-inter),system-ui,sans-serif]
            [letter-spacing:-.04em] [color:var(--ink)] no-underline [padding:8px_2px]
            [border-radius:6px] [transition:opacity_.15s_ease] hover:[opacity:.6]
            focus-visible:[outline:3px_solid_#2f5be8] focus-visible:[outline-offset:3px]
            [.stk_&]:[color:#f3f5ff] [.stk_&]:[font-size:12.75px] [.stk_&]:[padding:6px_2px]
          " href="#">Pricing</a>
        </div>
        <a className="
          nb gs relative inline-flex items-center box-border [height:44px]
          [border:1.5px_solid_var(--ink)] [border-radius:9px] [box-shadow:0_2px_0_var(--ink)]
          [font:700_15px/1_var(--font-rubik),var(--font-inter),system-ui,sans-serif]
          [letter-spacing:-.04em] no-underline whitespace-nowrap
          [transition:transform_.15s_ease,box-shadow_.15s_ease]
          focus-visible:[outline:3px_solid_#2f5be8] focus-visible:[outline-offset:3px]
          hover:[transform:translateY(1px)] hover:[box-shadow:0_1px_0_var(--ink)]
          active:[transform:translateY(2px)] active:[box-shadow:none] [&.gs]:[gap:12px]
          [&.gs]:[padding:0_7px_0_14px] [&.gs]:[background:#253cdf] [&.gs]:[color:#fff]
          [.stk_&.gs]:[margin-left:4px] [.stk_&.gs]:[height:33px] [.stk_&.gs]:[gap:9px]
          [.stk_&.gs]:[padding:0_5px_0_11px] [.stk_&.gs]:[font-size:11.25px]
          [.stk_&.gs]:[border-radius:7px] [.stk_&.gs]:[box-shadow:0_1.5px_0_#dde7f9]
          [.stk_&.gs]:[border-color:#10004a] [.stk_&.gs]:overflow-hidden
          [.v6-nav_&.gs]:[margin-left:4px] [.v6-nav_&.gs]:[gap:9px]
          [.v6-nav_&.gs]:[padding:0_5px_0_11px] [.v6-nav_&.gs]:[border-radius:7px]
          [.v6-nav_&.gs]:[border-color:#10004a] [.v6-nav_&.gs]:overflow-hidden
          [.v6-nav_&.gs]:[height:38px] [.v6-nav_&.gs]:[font-size:12.5px]
          [.v6-nav_&.gs]:[box-shadow:0_1.5px_0_#10004a] [.v6-nav_&.gs]:[color:#fff]
        " href={APP_URL}>
          Get started
          <span className="
            grid [place-items:center] [flex:none] box-border [width:24px] [height:24px]
            [background:#dce7f9] [border:1.5px_solid_var(--ink)] [border-radius:6px]
            [.stk_&]:[width:18px] [.stk_&]:[height:18px] [.stk_&]:[border-radius:5px]
            [.stk_&]:[transition:transform_.45s_cubic-bezier(.7,0,.2,1),opacity_.2s_ease]
            [.stk_.nb.gs:hover_&]:[transform:translateX(34px)] [.stk_.nb.gs:hover_&]:[opacity:0]
            [.stk_.nb.gs:focus-visible_&]:[transform:translateX(34px)]
            [.stk_.nb.gs:focus-visible_&]:[opacity:0] motion-reduce:[.stk_&]:[transition:none]
            [.stk_&_svg]:[width:8px] [.stk_&_svg]:[height:8px] [.v6-nav_&]:[width:18px]
            [.v6-nav_&]:[height:18px] [.v6-nav_&]:[border-radius:5px]
            [.v6-nav_&]:[transition:transform_.45s_cubic-bezier(.7,0,.2,1),opacity_.2s_ease]
            [.v6-nav_.nb.gs:hover_&]:[transform:translateX(34px)] [.v6-nav_.nb.gs:hover_&]:[opacity:0]
            [.v6-nav_.nb.gs:focus-visible_&]:[transform:translateX(34px)]
            [.v6-nav_.nb.gs:focus-visible_&]:[opacity:0] motion-reduce:[.v6-nav_&]:[transition:none]
            [.v6-nav_&_svg]:[width:8px] [.v6-nav_&_svg]:[height:8px]
          " aria-hidden="true"><Arrow /></span>
          <img className="
            [max-width:none] [vertical-align:baseline] [display:inline] [.stk_&]:absolute
            [.stk_&]:[right:3px] [.stk_&]:[bottom:2px] [.stk_&]:[height:28px] [.stk_&]:[width:auto]
            [.stk_&]:block [.stk_&]:pointer-events-none [.stk_&]:[opacity:0]
            [.stk_&]:[transform:translateX(46px)]
            [.stk_&]:[transition:transform_.55s_cubic-bezier(.3,.6,.3,1),opacity_.15s_ease]
            [.stk_.nb.gs:hover_&]:[opacity:1] [.stk_.nb.gs:hover_&]:[transform:none]
            [.stk_.nb.gs:focus-visible_&]:[opacity:1] [.stk_.nb.gs:focus-visible_&]:[transform:none]
            motion-reduce:[.stk_&]:[transition:none] [.v6-nav_&]:absolute [.v6-nav_&]:[right:3px]
            [.v6-nav_&]:[bottom:2px] [.v6-nav_&]:[height:28px] [.v6-nav_&]:[width:auto]
            [.v6-nav_&]:block [.v6-nav_&]:pointer-events-none [.v6-nav_&]:[opacity:0]
            [.v6-nav_&]:[transform:translateX(46px)]
            [.v6-nav_&]:[transition:transform_.55s_cubic-bezier(.3,.6,.3,1),opacity_.15s_ease]
            [.v6-nav_.nb.gs:hover_&]:[opacity:1] [.v6-nav_.nb.gs:hover_&]:[transform:none]
            [.v6-nav_.nb.gs:focus-visible_&]:[opacity:1]
            [.v6-nav_.nb.gs:focus-visible_&]:[transform:none]
            motion-reduce:[.v6-nav_&]:[transition:none]
          " src="/landing/8691825acd2b7b249969dbdfa84e4255.webp" alt="" />
        </a>
      </nav>
    </div>
  );
}

/* The bar at the top of the page: small, bare type on the paper; it scrolls away with the page. */
export function Header() {
  return (
    <header className="
      v6-nav absolute z-[5] [inset:0_0_auto] flex items-center justify-between [gap:16px]
      [height:64px] [padding:0_calc(clamp(8px,1.1vw,16px)_+_8px)]
      [font-family:var(--font-inter),system-ui,sans-serif] [font-size:14px] [font-weight:500]
      [color:#10004a] [&_*]:[font-family:inherit] [&_*]:box-border [&_a]:[color:inherit]
      [&_a]:no-underline
    ">
      <div className="flex items-center [height:46px] [gap:36px] [padding:0_8px]">
        <a className="[&_img]:block" href="#top" aria-label="Devspace home">
          <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/logo-dark.svg" width="129" height="19" alt="Devspace" />
        </a>
        <nav className="
          flex [gap:28px] [&_a]:[opacity:.72] [&_a]:[transition:opacity_.15s_ease]
          [&_a:hover]:[opacity:1] max-[761px]:hidden
        " aria-label="Primary">
          <a href="#inside">How it works</a>
          <a href="#pa-paths">Learning paths</a>
          <a href="#">Pricing</a>
        </nav>
      </div>
      <div className="flex items-center [height:46px] [gap:20px]">
        <a className="[opacity:.72] [transition:opacity_.15s_ease] hover:[opacity:1]" href={APP_URL}>Log in</a>
        <a className="
          nb gs relative inline-flex items-center box-border [height:44px]
          [border:1.5px_solid_var(--ink)] [border-radius:9px] [box-shadow:0_2px_0_var(--ink)]
          [font:700_15px/1_var(--font-rubik),var(--font-inter),system-ui,sans-serif]
          [letter-spacing:-.04em] no-underline whitespace-nowrap
          [transition:transform_.15s_ease,box-shadow_.15s_ease]
          focus-visible:[outline:3px_solid_#2f5be8] focus-visible:[outline-offset:3px]
          hover:[transform:translateY(1px)] hover:[box-shadow:0_1px_0_var(--ink)]
          active:[transform:translateY(2px)] active:[box-shadow:none] [&.gs]:[gap:12px]
          [&.gs]:[padding:0_7px_0_14px] [&.gs]:[background:#253cdf] [&.gs]:[color:#fff]
          [.stk_&.gs]:[margin-left:4px] [.stk_&.gs]:[height:33px] [.stk_&.gs]:[gap:9px]
          [.stk_&.gs]:[padding:0_5px_0_11px] [.stk_&.gs]:[font-size:11.25px]
          [.stk_&.gs]:[border-radius:7px] [.stk_&.gs]:[box-shadow:0_1.5px_0_#dde7f9]
          [.stk_&.gs]:[border-color:#10004a] [.stk_&.gs]:overflow-hidden
          [.v6-nav_&.gs]:[margin-left:4px] [.v6-nav_&.gs]:[gap:9px]
          [.v6-nav_&.gs]:[padding:0_5px_0_11px] [.v6-nav_&.gs]:[border-radius:7px]
          [.v6-nav_&.gs]:[border-color:#10004a] [.v6-nav_&.gs]:overflow-hidden
          [.v6-nav_&.gs]:[height:38px] [.v6-nav_&.gs]:[font-size:12.5px]
          [.v6-nav_&.gs]:[box-shadow:0_1.5px_0_#10004a] [.v6-nav_&.gs]:[color:#fff]
        " href={APP_URL}>
          Get started
          <span className="
            grid [place-items:center] [flex:none] box-border [width:24px] [height:24px]
            [background:#dce7f9] [border:1.5px_solid_var(--ink)] [border-radius:6px]
            [.stk_&]:[width:18px] [.stk_&]:[height:18px] [.stk_&]:[border-radius:5px]
            [.stk_&]:[transition:transform_.45s_cubic-bezier(.7,0,.2,1),opacity_.2s_ease]
            [.stk_.nb.gs:hover_&]:[transform:translateX(34px)] [.stk_.nb.gs:hover_&]:[opacity:0]
            [.stk_.nb.gs:focus-visible_&]:[transform:translateX(34px)]
            [.stk_.nb.gs:focus-visible_&]:[opacity:0] motion-reduce:[.stk_&]:[transition:none]
            [.stk_&_svg]:[width:8px] [.stk_&_svg]:[height:8px] [.v6-nav_&]:[width:18px]
            [.v6-nav_&]:[height:18px] [.v6-nav_&]:[border-radius:5px]
            [.v6-nav_&]:[transition:transform_.45s_cubic-bezier(.7,0,.2,1),opacity_.2s_ease]
            [.v6-nav_.nb.gs:hover_&]:[transform:translateX(34px)] [.v6-nav_.nb.gs:hover_&]:[opacity:0]
            [.v6-nav_.nb.gs:focus-visible_&]:[transform:translateX(34px)]
            [.v6-nav_.nb.gs:focus-visible_&]:[opacity:0] motion-reduce:[.v6-nav_&]:[transition:none]
            [.v6-nav_&_svg]:[width:8px] [.v6-nav_&_svg]:[height:8px]
          " aria-hidden="true"><Arrow /></span>
          <img className="
            [max-width:none] [vertical-align:baseline] [display:inline] [.stk_&]:absolute
            [.stk_&]:[right:3px] [.stk_&]:[bottom:2px] [.stk_&]:[height:28px] [.stk_&]:[width:auto]
            [.stk_&]:block [.stk_&]:pointer-events-none [.stk_&]:[opacity:0]
            [.stk_&]:[transform:translateX(46px)]
            [.stk_&]:[transition:transform_.55s_cubic-bezier(.3,.6,.3,1),opacity_.15s_ease]
            [.stk_.nb.gs:hover_&]:[opacity:1] [.stk_.nb.gs:hover_&]:[transform:none]
            [.stk_.nb.gs:focus-visible_&]:[opacity:1] [.stk_.nb.gs:focus-visible_&]:[transform:none]
            motion-reduce:[.stk_&]:[transition:none] [.v6-nav_&]:absolute [.v6-nav_&]:[right:3px]
            [.v6-nav_&]:[bottom:2px] [.v6-nav_&]:[height:28px] [.v6-nav_&]:[width:auto]
            [.v6-nav_&]:block [.v6-nav_&]:pointer-events-none [.v6-nav_&]:[opacity:0]
            [.v6-nav_&]:[transform:translateX(46px)]
            [.v6-nav_&]:[transition:transform_.55s_cubic-bezier(.3,.6,.3,1),opacity_.15s_ease]
            [.v6-nav_.nb.gs:hover_&]:[opacity:1] [.v6-nav_.nb.gs:hover_&]:[transform:none]
            [.v6-nav_.nb.gs:focus-visible_&]:[opacity:1]
            [.v6-nav_.nb.gs:focus-visible_&]:[transform:none]
            motion-reduce:[.v6-nav_&]:[transition:none]
          " src="/landing/8691825acd2b7b249969dbdfa84e4255.webp" alt="" />
        </a>
      </div>
    </header>
  );
}
