import { APP_URL, company, consentRequired, social } from "~/config/landing";

/* The footer: brand, real links only, and the pixel wordmark (drawn on the canvas by behaviors.ts). */
export default function Footer() {
  const follow = social.filter((s) => s.href);
  return (
    <footer className="
      ft relative [margin-top:clamp(40px,8vh,90px)]
      [padding:clamp(48px,7vh,80px)_clamp(20px,4vw,60px)_0] [background:#0b0624] [color:#f4f1ff]
      overflow-hidden
    " aria-label="Site footer">
      <div className="
        grid [grid-template-columns:minmax(0,.9fr)_minmax(0,1.4fr)] [gap:clamp(36px,6vw,100px)]
        [max-width:1320px] [margin:0_auto] max-[861px]:[grid-template-columns:1fr]
      ">
        <div className="">
          <img className="
            [max-width:none] [vertical-align:baseline] block [width:clamp(150px,13vw,200px)]
            [height:auto]
          " src="/landing/b81e255ae9cec14b456d6c3c81913fcd.webp" alt="Devspace" />
          <p className="
            [margin:20px_0_0] [font-size:clamp(20px,1.7vw,26px)] [line-height:1.02] uppercase
            [color:#fff]
          ">
            Learn with direction.
            <br />
            Build work you can show.
          </p>
          <div className="flex items-center [gap:18px] [margin-top:26px]">
            <a className="
              [background:#fff] [color:var(--ink)]! [box-shadow:0_4px_0_#000] inline-flex items-center
              [height:44px] [padding:0_22px] [border:1.5px_solid_var(--ink)] [border-radius:999px]
              [font-size:15px] [font-weight:600] [letter-spacing:-0.01em] whitespace-nowrap
              [transition:transform_0.12s_ease,_box-shadow_0.12s_ease,_background-color_0.15s_ease]
              [.v6-cta-block_&]:[margin-top:36px]
            " href={APP_URL}>Get started</a>
            <a className="
              [font-size:15px] [font-weight:600] [text-underline-offset:4px]
              [text-decoration-color:rgb(255_255_255_/_.35)] hover:[color:#fff]
              hover:[text-decoration:underline] hover:[text-underline-offset:4px]
            " href={APP_URL}>Log in</a>
          </div>
        </div>
        <nav className="
          grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:24px] [padding-top:6px]
          max-[861px]:[grid-template-columns:1fr_1fr] max-[861px]:[row-gap:32px]
        " aria-label="Footer">
          <div className="
            [&_p]:[margin:0_0_16px] [&_p]:[font-family:var(--font-rubik),system-ui,sans-serif]
            [&_p]:[font-size:12px] [&_p]:[font-weight:700] [&_p]:[letter-spacing:.12em]
            [&_p]:uppercase [&_p]:[color:rgb(255_255_255_/_.45)] [&_ul]:grid [&_ul]:[gap:11px]
            [&_ul]:[margin:0] [&_ul]:[padding:0] [&_ul]:[list-style:none]
            [&_a]:[font-family:var(--font-rubik),system-ui,sans-serif] [&_a]:[font-size:15px]
            [&_a]:[transition:color_.2s_ease] [&_a:hover]:[color:#fff]
            [&_a:hover]:[text-decoration:underline] [&_a:hover]:[text-underline-offset:4px]
          ">
            <p className="[margin:1em_0]">Product</p>
            <ul className="[margin:1em_0] [padding-left:40px] [list-style-type:disc]">
              <li><a href="#pa-paths">Learning paths</a></li>
              <li><a href="#pa-lessons">Lessons</a></li>
              <li><a href="#pa-practice">Practice</a></li>
              <li><a href="#custom-path">Custom path</a></li>
            </ul>
          </div>
          <div className="
            [&_p]:[margin:0_0_16px] [&_p]:[font-family:var(--font-rubik),system-ui,sans-serif]
            [&_p]:[font-size:12px] [&_p]:[font-weight:700] [&_p]:[letter-spacing:.12em]
            [&_p]:uppercase [&_p]:[color:rgb(255_255_255_/_.45)] [&_ul]:grid [&_ul]:[gap:11px]
            [&_ul]:[margin:0] [&_ul]:[padding:0] [&_ul]:[list-style:none]
            [&_a]:[font-family:var(--font-rubik),system-ui,sans-serif] [&_a]:[font-size:15px]
            [&_a]:[transition:color_.2s_ease] [&_a:hover]:[color:#fff]
            [&_a:hover]:[text-decoration:underline] [&_a:hover]:[text-underline-offset:4px]
          ">
            <p className="[margin:1em_0]">Company</p>
            <ul className="[margin:1em_0] [padding-left:40px] [list-style-type:disc]">
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="
            [&_p]:[margin:0_0_16px] [&_p]:[font-family:var(--font-rubik),system-ui,sans-serif]
            [&_p]:[font-size:12px] [&_p]:[font-weight:700] [&_p]:[letter-spacing:.12em]
            [&_p]:uppercase [&_p]:[color:rgb(255_255_255_/_.45)] [&_ul]:grid [&_ul]:[gap:11px]
            [&_ul]:[margin:0] [&_ul]:[padding:0] [&_ul]:[list-style:none]
            [&_a]:[font-family:var(--font-rubik),system-ui,sans-serif] [&_a]:[font-size:15px]
            [&_a]:[transition:color_.2s_ease] [&_a:hover]:[color:#fff]
            [&_a:hover]:[text-decoration:underline] [&_a:hover]:[text-underline-offset:4px]
          ">
            <p className="[margin:1em_0]">Legal</p>
            <ul className="[margin:1em_0] [padding-left:40px] [list-style-type:disc]">
              <li><a href="/privacy">Privacy</a></li>
              <li><a href="/terms">Terms</a></li>
              <li><a href="/cookies">Cookies</a></li>
              {consentRequired && (
                <li><a href="/cookies#settings">Cookie settings</a></li>
              )}
            </ul>
          </div>
          {follow.length > 0 && (
            <div className="
              [&_p]:[margin:0_0_16px] [&_p]:[font-family:var(--font-rubik),system-ui,sans-serif]
              [&_p]:[font-size:12px] [&_p]:[font-weight:700] [&_p]:[letter-spacing:.12em]
              [&_p]:uppercase [&_p]:[color:rgb(255_255_255_/_.45)] [&_ul]:grid [&_ul]:[gap:11px]
              [&_ul]:[margin:0] [&_ul]:[padding:0] [&_ul]:[list-style:none]
              [&_a]:[font-family:var(--font-rubik),system-ui,sans-serif] [&_a]:[font-size:15px]
              [&_a]:[transition:color_.2s_ease] [&_a:hover]:[color:#fff]
              [&_a:hover]:[text-decoration:underline] [&_a:hover]:[text-underline-offset:4px]
            ">
              <p className="[margin:1em_0]">Follow</p>
              <ul className="[margin:1em_0] [padding-left:40px] [list-style-type:disc]">
                {follow.map((s) => (
                  <li key={s.label}><a href={s.href!} rel="noopener noreferrer" target="_blank">{s.label}</a></li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </div>
      <div className="
        flex justify-between [gap:20px] [max-width:1320px] [margin:clamp(48px,8vh,90px)_auto_0]
        [padding-top:20px] [border-top:1px_solid_rgb(255_255_255_/_.1)] [font-size:13px]
        [color:rgb(255_255_255_/_.5)] max-[861px]:flex-col
      ">
        <span>© 2026 {company.legalName ?? "Devspace"}. All rights reserved.</span>
      </div>
      <div className="
        ft-mark [margin:clamp(24px,4vh,40px)_calc(-1_*_clamp(4px,1vw,14px))_0]
        [padding:clamp(30px,4vw,60px)_0_clamp(12px,1.8vw,26px)] [line-height:0] relative
        [&_img]:block [&_img]:[width:100%]
      " aria-hidden="true">
        <img className="
          [max-width:none] [vertical-align:baseline] [display:inline] [height:auto]
          [aspect-ratio:160/26] [image-rendering:pixelated] [opacity:.12]
          [.ft-mark.is-live_&]:invisible
        " src="/landing/0d6a13765e2214c572871bec08bfb38d.png" alt="" />
        <canvas className="ft-cv absolute [left:0] [top:0] [width:100%] [height:100%] [touch-action:pan-y]" />
      </div>
    </footer>
  );
}
