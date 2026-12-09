import Closing from "./closing";
import CustomPath from "./custom-path";
import Faq from "./faq";
import Footer from "./footer";
import Hero from "./hero";
import LandingMotion from "./landing-motion";
import Lessons from "./lessons";
import { Header, StickyNav } from "./nav";
import Opener from "./opener";
import Paths from "./paths";
import Portfolio from "./portfolio";
import Practice from "./practice";
import Proof from "./proof";
import Question from "./question";

/* The landing page: server-rendered markup, brought to life by LandingMotion (lib/landing-behaviors.ts). */
export default function Landing() {
  return (
    <div className="[overflow-x:clip]" id="top">
      <LandingMotion />
      <StickyNav />
      <div className="v6-navwrap relative">
        <Header />
        <Hero />
        <Proof />
      </div>
      <Question />
      <div className="
        v6-after [transition:background-color_.8s_var(--ease)] [--ink:#10004a] [--blue:#253bdf]
        [--paper:#f7f6f3] [--lime:#d9fa3e]
        [--ui:var(--font-stack-sans),_var(--font-inter),_system-ui,_-apple-system,_'Segoe_UI',_sans-serif]
        [--body:var(--font-rubik),_var(--font-inter),_system-ui,_sans-serif]
        [--ease:cubic-bezier(0.16,_1,_0.3,_1)] [--inset:clamp(8px,_1.1vw,_16px)] [--nav-h:64px]
        [--stk:3px] [--display:var(--font-anton),_'Impact',_sans-serif] [--d-weight:400]
        [--d-case:uppercase] [--d-size:clamp(44px,_6.1vw,_110px)] [--d-lh:1.02] [--d-track:0]
        [--p:0] relative [background:var(--paper)] [color:var(--ink)] [font-family:var(--ui)]
        [font-size:16px] [-webkit-font-smoothing:antialiased] [padding-bottom:1px]
        [&.is-dark]:[background-color:#0b0624] motion-reduce:[transition:none]
        [&_*]:box-border [&_a]:[color:inherit] [&_a]:no-underline
        [&_:focus-visible]:[outline:2px_solid_var(--lime)] [&_:focus-visible]:[outline-offset:3px]
        [&_:focus-visible]:[border-radius:999px]
        [@media(max-height:_760px)_and_(min-width:_721px)]:[--d-size:clamp(44px,_5.5vw,_94px)]
        max-[721px]:[--d-size:clamp(40px,_13.4vw,_96px)] max-[721px]:[--nav-h:56px]
        motion-reduce:[&_*]:[animation:none]! motion-reduce:[&_*]:[transition:none]!
      ">
        <div className="
          [padding:clamp(150px,_24vh,_280px)_clamp(20px,_4vw,_60px)_clamp(120px,_20vh,_240px)]
          [.v6-after_&]:[padding-top:0] motion-reduce:[&_*]:[animation:none]!
          motion-reduce:[&_*::before]:[animation:none]!
        " id="inside">
          <Opener />
          <Paths />
          <Lessons />
          <Practice />
          <Portfolio />
          <CustomPath />
        </div>
        <Faq />
        <Closing />
        <Footer />
      </div>
    </div>
  );
}
