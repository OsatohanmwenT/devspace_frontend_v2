import Link from "next/link";
import type { ReactNode } from "react";
import { company } from "~/config/landing";

const TBC = ({ v }: { v: string | null }) => (v ? <>{v}</> : <mark className="[background:#d9fa3e] [color:#10004a] [padding:0_4px] [border-radius:4px]">[to confirm]</mark>);

function Shell({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="
      [min-height:100vh] [background:#f7f6f3] [color:#10004a]
      [font-family:var(--font-rubik),system-ui,sans-serif]
    ">
      <header className="[padding:20px_clamp(20px,5vw,56px)]">
        <Link href="/" className="[&_img]:[height:30px] [&_img]:block">
          <img className="[display:inline] [vertical-align:baseline] [max-width:none]" src="/landing/3b25009b06d06abd6530b83ea9c96818.png" alt="Devspace" />
        </Link>
      </header>
      <main className="
        [max-width:680px] [margin:0_auto] [padding:32px_20px_96px] [line-height:1.65]
        [&_h1]:[font-family:var(--font-anton),Impact,sans-serif] [&_h1]:[font-weight:400]
        [&_h1]:[font-size:clamp(40px,7vw,64px)] [&_h1]:[line-height:1] [&_h1]:uppercase
        [&_h1]:[margin:0_0_16px] [&_h2]:[font-size:20px] [&_h2]:[margin:36px_0_8px]
        [&_a]:[color:#253bdf]
      ">
        <h1 className="[font-size:2em] [font-weight:700] [margin:.67em_0]">{title}</h1>
        {intro && <p className="[font-size:18px] [opacity:.75] [margin:0_0_24px]">{intro}</p>}
        {children}
        <p className="[margin:1em_0] [margin-top:48px]"><Link href="/">← Back to Devspace</Link></p>
      </main>
    </div>
  );
}

export function Privacy() {
  return (
    <Shell title="Privacy" intro={`How ${company.product} handles your information. Last updated ${company.lastUpdated}.`}>
      <p className="
        [margin:1em_0] [background:#d9fa3e] [border:2px_solid_#10004a] [border-radius:10px]
        [padding:10px_14px] [font-size:14px]
      ">Draft for review: the items marked [to confirm] need company facts, and a lawyer should review this page before launch.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">Who we are</h2>
      <p className="[margin:1em_0]">{company.product} is operated by <TBC v={company.legalName} />. Registration: <TBC v={company.registration} />. Address: <TBC v={company.address} />. Privacy questions: <TBC v={company.privacyEmail} />.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">What the website stores</h2>
      <p className="[margin:1em_0]">This landing page sets no cookies and runs no analytics or advertising trackers. It saves one small value in your browser&apos;s local storage (whether you chose Log in or Get started) so the app opens in the right mode. It stays on your device.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">What the app stores</h2>
      <p className="[margin:1em_0]">When you use the {company.product} app, we process the account details you give us, your learning progress, and the goals and messages you send to Devy, so we can build and update your path. Your data is stored in your browser&apos;s local storage unless the app tells you otherwise.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">AI and Devy</h2>
      <p className="[margin:1em_0]">Messages you send to Devy are processed by an AI model provider (<TBC v={company.llmProvider} />) to produce replies and paths. Devy can make mistakes: check anything important. Please don&apos;t share passwords or sensitive personal data in chat.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">Your rights</h2>
      <p className="[margin:1em_0]">You can ask to access, correct or delete your data. Contact <TBC v={company.privacyEmail} />. Where Nigerian data protection law (the NDPA) or other laws apply, you also have the rights they give you, including the right to complain to the regulator.</p>
    </Shell>
  );
}

export function Terms() {
  return (
    <Shell title="Terms of use" intro={`The rules for using ${company.product}. Last updated ${company.lastUpdated}.`}>
      <p className="
        [margin:1em_0] [background:#d9fa3e] [border:2px_solid_#10004a] [border-radius:10px]
        [padding:10px_14px] [font-size:14px]
      ">Draft for review: the items marked [to confirm] need company facts, and a lawyer should review this page before launch.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">Using Devspace</h2>
      <p className="[margin:1em_0]">{company.product}, run by <TBC v={company.legalName} />, offers learning paths, lessons and practice. You agree to use it lawfully, to give accurate details, and not to misuse, disrupt or copy the service.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">Your work</h2>
      <p className="[margin:1em_0]">What you build and write stays yours. You give us permission to store and display it as needed to run the service for you.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">AI content</h2>
      <p className="[margin:1em_0]">Paths and answers from Devy are generated by AI and can be wrong or out of date. They are guidance, not professional advice, and not a guarantee of any outcome or job.</p>
      <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]">Changes and contact</h2>
      <p className="[margin:1em_0]">We may update these terms and will change the date above when we do. Questions: <TBC v={company.contactEmail} />.</p>
    </Shell>
  );
}

export function Cookies() {
  return (
    <Shell title="Cookies and storage" intro={`What this site keeps on your device. Last updated ${company.lastUpdated}.`}>
      <p className="[margin:1em_0]">This site uses no cookies. It keeps one entry in local storage, <code>dsAuthMode</code>, which remembers whether you chose Log in or Get started so the app opens correctly. It is essential to that choice, never leaves your device, and isn&apos;t used for tracking.</p>
      <p className="[margin:1em_0]" id="settings">Because nothing non-essential is stored, there is no consent banner and nothing to switch off. If we add analytics later, we will ask first and add a cookie settings control here.</p>
    </Shell>
  );
}

export function About() {
  return (
    <Shell title="About" intro="Devspace turns a goal into a learning path that ends in work you can show.">
      <p className="[margin:1em_0]">Tell Devy where you want to go. Devspace skips what you already know, slows down where you get stuck, and finishes with real projects in a portfolio. Devspace won the Hult Prize Nigeria 2026.</p>
      <p className="[margin:1em_0]">Company details: <TBC v={company.legalName} />.</p>
    </Shell>
  );
}

export function Contact() {
  return (
    <Shell title="Contact" intro="We read everything.">
      <p className="[margin:1em_0]">Email: <TBC v={company.contactEmail} />.</p>
      <p className="[margin:1em_0]">Privacy requests: <TBC v={company.privacyEmail} />.</p>
    </Shell>
  );
}
