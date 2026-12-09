/* FAQ: plain <details> rows, so it works with the keyboard and without JS. Sits on the page's dark turn. */
const ITEMS: Array<{ q: string; a: string }> = [
  {
    q: "How does Devspace work?",
    a: "Tell Devy what you want to do. Devspace turns it into a path: lessons in the order you need them, practice that checks itself, and projects that end up in your portfolio.",
  },
  {
    q: "Do I need experience to start?",
    a: "No. Your path starts at your level, skips what you already know, and slows down where you get stuck.",
  },
  {
    q: "What if my goal isn't on the list?",
    a: "Describe it. Devy asks one question, then lays out a custom path for you. You can adjust the route before you start.",
  },
  {
    q: "Is Devy always right?",
    a: "No. Devy is AI and can make mistakes, so check anything important. Your lessons and practice are there to back it up.",
  },
  {
    q: "What do I have at the end?",
    a: "A portfolio of real projects you built, which you can show to people. Not just a list of completed lessons.",
  },
  {
    q: "What happens to my data?",
    a: "This website sets no cookies and runs no analytics. See the Privacy page for what the app stores and how Devy's messages are handled.",
  },
];

export default function Faq() {
  return (
    <section className="
      grid [grid-template-columns:minmax(0,5fr)_minmax(0,7fr)] [gap:clamp(32px,6vw,96px)]
      [align-items:start] [max-width:1080px] [margin:0_auto] [padding:96px_20px_40px]
      [color:#fff] [&_h2]:[margin:0] [&_h2]:[max-width:9em] [&_h2]:[font-family:var(--display)]
      [&_h2]:[font-size:clamp(32px,3.6vw,52px)] [&_h2]:[font-weight:400] [&_h2]:[line-height:1]
      [&_h2]:uppercase max-[801px]:[grid-template-columns:1fr] max-[801px]:[gap:28px]
      max-[801px]:[padding-top:64px] max-[761px]:[grid-template-columns:1fr]
      max-[761px]:[gap:28px] max-[761px]:[padding-top:64px]
    " id="faq" aria-labelledby="faq-title">
      <div className="[position:static] max-[801px]:[position:static] max-[761px]:[position:static]">
        <h2 className="[font-size:1.5em] [font-weight:700] [margin:.83em_0]" id="faq-title">Frequently Asked Questions</h2>
        <p className="
          [margin:16px_0_0] [max-width:22em] [font-family:var(--font-rubik),system-ui,sans-serif]
          [font-size:16px] [line-height:1.5] [color:rgb(255_255_255_/_.75)]
        ">Curious about Devspace and how it works? Get some answers.</p>
      </div>
      <div className="grid [gap:10px]">
        {ITEMS.map((it) => (
          <details key={it.q} className="
            [border-radius:20px] [background:rgb(255_255_255_/_.07)]
            [transition:background-color_.25s_ease] [&[open]]:[background:rgb(0_0_0_/_.4)]
            [&_summary]:flex [&_summary]:items-center [&_summary]:justify-between
            [&_summary]:[gap:20px] [&_summary]:[padding:24px_28px] [&_summary]:cursor-pointer
            [&_summary]:[list-style:none]
            [&_summary]:[font-family:var(--font-rubik),system-ui,sans-serif]
            [&_summary]:[font-size:16px] [&_summary]:[font-weight:500]
            [&_summary]:[color:rgb(255_255_255_/_.8)] [&[open]_summary]:[color:#fff]
            [&[open]_summary]:[padding-bottom:14px] [&_summary::-webkit-details-marker]:hidden
            [&_summary_i]:relative [&_summary_i]:[flex:none] [&_summary_i]:[width:14px]
            [&_summary_i]:[height:14px] [&_summary_i::before]:[content:'']
            [&_summary_i::before]:absolute [&_summary_i::before]:[left:0]
            [&_summary_i::before]:[top:6px] [&_summary_i::before]:[width:14px]
            [&_summary_i::before]:[height:2px] [&_summary_i::before]:[border-radius:2px]
            [&_summary_i::before]:[background:#fff]
            [&_summary_i::before]:[transition:transform_.25s_ease] [&_summary_i::after]:[content:'']
            [&_summary_i::after]:absolute [&_summary_i::after]:[left:0] [&_summary_i::after]:[top:6px]
            [&_summary_i::after]:[width:14px] [&_summary_i::after]:[height:2px]
            [&_summary_i::after]:[border-radius:2px] [&_summary_i::after]:[background:#fff]
            [&_summary_i::after]:[transition:transform_.25s_ease]
            [&_summary_i::after]:[transform:rotate(90deg)]
            [&[open]_summary_i::after]:[transform:rotate(0)] [&_summary:hover]:[color:#fff]
            [&_summary:focus-visible]:[outline:2px_solid_#fff]
            [&_summary:focus-visible]:[outline-offset:-2px]
            [&_summary:focus-visible]:[border-radius:20px] [&_p]:[margin:0]
            [&_p]:[padding:0_56px_26px_28px]
            [&_p]:[font-family:var(--font-rubik),system-ui,sans-serif] [&_p]:[font-size:15px]
            [&_p]:[line-height:1.6] [&_p]:[color:rgb(255_255_255_/_.72)]
            motion-reduce:[&_summary_i::before]:[transition:none]
            motion-reduce:[&_summary_i::after]:[transition:none]
          ">
            <summary>
              <span>{it.q}</span>
              <i aria-hidden="true" />
            </summary>
            <p className="[margin:1em_0]">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
