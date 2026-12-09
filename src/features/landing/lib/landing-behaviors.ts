import { PALETTE, ROWS } from "./pixel-wordmark";

/* The landing page's motion, ported from the design draft's script. Everything is plain DOM work scoped to the
   sections Landing renders: each init registers listeners and pushes its clean-up onto `off`.
   initLanding() returns one function that undoes all of it (React StrictMode mounts twice in dev). */

type Off = Array<() => void>;

const qa = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));
const q = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const viewH = () => window.innerHeight || document.documentElement.clientHeight;
const bust = (url: string) => `${url}#${Date.now()}`;

/* hero: the word in the lime chip and Devy's pose turn over together; scroll and cursor depth */
function hero(off: Off) {
  const top = q(document, ".v6-top");
  const stage = q(document, ".v6-hero");
  const chip = q(document, ".v6-chip");
  if (!top || !stage || !chip) return;
  const words = qa(chip, ".v6-word");
  const laptop = q(document, ".v6-pose-laptop");
  const sci = q(document, ".v6-pose-scientist");
  const POSE = ["laptop", "laptop", "laptop", "scientist"];
  const reduced = reducedMotion();
  let beat = 0;
  let prev = -1;
  let widths: number[] = [];
  const fit = () => {
    if (widths[beat]) chip.style.width = `${widths[beat]}px`;
  };
  const measure = () => {
    widths = words.map((w) => Math.ceil(w.offsetWidth));
    fit();
  };
  const show = () => {
    words.forEach((w, i) => {
      w.classList.toggle("is-in", i === beat);
      w.classList.toggle("is-out", i === prev);
    });
    fit();
    if (laptop && sci) {
      laptop.classList.toggle("is-in", POSE[beat] === "laptop");
      sci.classList.toggle("is-in", POSE[beat] === "scientist");
    }
  };
  measure();
  let ro: ResizeObserver | null = null;
  if (window.ResizeObserver) {
    ro = new ResizeObserver(measure);
    words.forEach((w) => ro?.observe(w));
  }
  void document.fonts?.ready.then(measure);

  // advance only while the hero is on screen and the tab is visible; start once the intro has landed
  let onScreen = true;
  let timer = 0;
  let started = false;
  const tick = () => {
    prev = beat;
    beat = (beat + 1) % words.length;
    show();
  };
  const sync = () => {
    clearInterval(timer);
    if (started && !reduced && onScreen && document.visibilityState === "visible") timer = window.setInterval(tick, 3200);
  };
  const io = new IntersectionObserver((en) => {
    onScreen = en[0].isIntersecting;
    sync();
  });
  io.observe(stage);
  const startT = window.setTimeout(() => {
    started = true;
    sync();
  }, 2400);
  document.addEventListener("visibilitychange", sync);

  // scroll depth: the stickers rise a little faster than the stage
  let pv = 0;
  let praf = 0;
  const target = () => {
    const r = stage.getBoundingClientRect();
    return clamp01(-r.top / Math.max(1, r.height));
  };
  const pstep = () => {
    praf = 0;
    const t = target();
    pv += (t - pv) * 0.18;
    if (Math.abs(t - pv) < 0.0005 || reduced) pv = t;
    top.style.setProperty("--p", pv.toFixed(4));
    if (pv !== t) praf = requestAnimationFrame(pstep);
  };
  const onScroll = () => {
    if (!praf) praf = requestAnimationFrame(pstep);
  };
  window.addEventListener("scroll", onScroll, true);
  window.addEventListener("resize", onScroll);

  // cursor depth: each sticker drifts away from the pointer by its own amount
  let tx = 0;
  let ty = 0;
  let x = 0;
  let y = 0;
  let raf = 0;
  const step = () => {
    raf = 0;
    x += (tx - x) * 0.085;
    y += (ty - y) * 0.085;
    if (Math.abs(tx - x) < 0.001 && Math.abs(ty - y) < 0.001) {
      x = tx;
      y = ty;
    }
    stage.style.setProperty("--mx", x.toFixed(4));
    stage.style.setProperty("--my", y.toFixed(4));
    if (x !== tx || y !== ty) raf = requestAnimationFrame(step);
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onMove = (e: PointerEvent) => {
    const r = stage.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    kick();
  };
  const onLeave = () => {
    tx = 0;
    ty = 0;
    kick();
  };
  if (fine && !reduced) {
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
  }

  off.push(() => {
    clearInterval(timer);
    clearTimeout(startT);
    io.disconnect();
    ro?.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("scroll", onScroll, true);
    window.removeEventListener("resize", onScroll);
    stage.removeEventListener("pointermove", onMove);
    stage.removeEventListener("pointerleave", onLeave);
    cancelAnimationFrame(raf);
    cancelAnimationFrame(praf);
  });
}

/* the nearest ancestor that scrolls, if the page scrolls inside one rather than the window */
function scrollParent(from: HTMLElement) {
  let n = from.parentElement;
  while (n && n !== document.body) {
    const o = getComputedStyle(n).overflowY;
    if ((o === "auto" || o === "scroll") && n.scrollHeight > n.clientHeight) return n;
    n = n.parentElement;
  }
  return null;
}

/* product tour: each area's features turn over by themselves while on screen; picking one resets the turn.
   The Paths area is pinned: scroll position picks the feature, and the first one walks the path up through its card */
function tour(off: Off) {
  const reduced = reducedMotion();
  let devyT = 0;
  qa(document, ".pa").forEach((sec) => {
    const items = qa(sec, ".pa-feats > li");
    const uis = qa(sec, ".pa-ui");
    if (!items.length) return;
    let open = 0;
    let live = false;
    let t = 0;
    const set = (i: number) => {
      items.forEach((li, j) => {
        li.classList.remove("is-open");
        q(li, "button")?.setAttribute("aria-expanded", j === i ? "true" : "false");
      });
      uis.forEach((u) => u.classList.remove("is-on"));
      void sec.offsetWidth; // restart the card's animations and the timer
      items[i].classList.add("is-open");
      uis[i]?.classList.add("is-on");
      open = i;
      // the roadmap's Devy: play the jump-out once, then hand over to the idle loop
      const devy = uis[i] && q<HTMLImageElement>(uis[i], ".jx-devy-anim");
      if (devy) {
        clearTimeout(devyT);
        devy.src = bust(devy.dataset.intro ?? "");
        devyT = window.setTimeout(() => {
          devy.src = devy.dataset.idle ?? "";
        }, 7600);
      }
      // recorded one-shot animations (the practice Devy celebrating): replay from the start each time the panel opens
      if (uis[i]) {
        qa<HTMLImageElement>(uis[i], "img[data-replay]").forEach((img) => {
          const go = () => {
            img.src = bust(img.dataset.replay ?? "");
          };
          const wait = parseInt(img.dataset.delay ?? "0", 10);
          if (wait) window.setTimeout(go, wait);
          else go();
        });
      }
    };

    const track = sec.parentElement;
    if (track?.classList.contains("pa-track") && !reduced) {
      const panel = q(sec, ".pa-panel");
      const card = q(sec, ".pc-walk");
      const view = q(sec, ".pw-view");
      const col = q(sec, ".rw-col");
      const cur = q(sec, ".rw-stop.is-current");
      const pdevy = q<HTMLImageElement>(sec, ".rw-devy-anim");
      const cuts = [0, 0.6, 0.8, 1];
      let raf = 0;
      let above = false;
      let idleT = 0;
      sec.classList.add("is-scrub", "is-live");
      const draw = () => {
        raf = 0;
        const r = track.getBoundingClientRect();
        const p = clamp01(-r.top / Math.max(1, r.height - viewH()));
        let i = 0;
        while (i < 2 && p >= cuts[i + 1]) i++;
        const f = Math.min(1, (p - cuts[i]) / (cuts[i + 1] - cuts[i]));
        if (i !== open) set(i);
        items.forEach((li, j) => li.style.setProperty("--tp", j === i ? f.toFixed(3) : "0"));
        if (card && col && view && panel) {
          const pr = panel.getBoundingClientRect();
          const cr0 = card.getBoundingClientRect();
          card.style.setProperty("--ch", `${Math.round(pr.bottom - cr0.top + 8)}px`);
          const sc = Math.min(1, (card.clientWidth - 6) / 470);
          col.style.setProperty("--rs", sc.toFixed(3));
          const vH = Math.max(1, pr.bottom - cr0.top);
          const cH = col.offsetHeight * sc;
          const qv = i === 0 ? f : 1;
          const start = vH * 0.3;
          const end = -(cH - vH * 0.62);
          col.style.setProperty("--ty", `${(start + (end - start) * qv).toFixed(1)}px`);
          // Devy jumps out each time the current lesson rises past the middle of the card
          if (pdevy && cur) {
            const now = cur.getBoundingClientRect().top < cr0.top + vH * 0.62;
            if (now && !above) {
              pdevy.src = bust(pdevy.dataset.intro ?? "");
              clearTimeout(idleT);
              idleT = window.setTimeout(() => {
                pdevy.src = pdevy.dataset.idle ?? "";
              }, 7600);
            }
            above = now;
          }
        }
      };
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(draw);
      };
      // picking a feature scrolls to its part of the track
      const scroller = scrollParent(track);
      const clicks: Array<[HTMLElement, () => void]> = [];
      items.forEach((li, j) => {
        const b = q(li, "button");
        if (!b) return;
        const onClick = () => {
          const r = track.getBoundingClientRect();
          const dy = r.top + (r.height - viewH()) * (cuts[j] + (j ? 0.02 : 0)) + 1;
          (scroller ?? window).scrollBy({ top: dy, behavior: "smooth" });
        };
        b.addEventListener("click", onClick);
        clicks.push([b, onClick]);
      });
      window.addEventListener("scroll", kick, true);
      window.addEventListener("resize", kick);
      set(0);
      draw();
      off.push(() => {
        window.removeEventListener("scroll", kick, true);
        window.removeEventListener("resize", kick);
        clicks.forEach(([b, f]) => b.removeEventListener("click", f));
        cancelAnimationFrame(raf);
        clearTimeout(idleT);
        clearTimeout(devyT);
      });
      return;
    }

    const schedule = () => {
      clearTimeout(t);
      if (live && !reduced) {
        t = window.setTimeout(() => {
          set((open + 1) % items.length);
          schedule();
        }, 6500);
      }
    };
    const clicks: Array<[HTMLElement, () => void]> = [];
    items.forEach((li, i) => {
      const b = q(li, "button");
      if (!b) return;
      const onClick = () => {
        set(i);
        schedule();
      };
      b.addEventListener("click", onClick);
      clicks.push([b, onClick]);
    });
    const io = new IntersectionObserver(
      (en) => {
        const was = live;
        live = en[0].isIntersecting;
        sec.classList.toggle("is-live", live);
        if (live && !was) set(open);
        schedule();
      },
      { threshold: 0.4 },
    );
    io.observe(sec);
    off.push(() => {
      clearTimeout(t);
      clearTimeout(devyT);
      io.disconnect();
      clicks.forEach(([b, f]) => b.removeEventListener("click", f));
    });
  });
}

/* portfolio: a phone-sized recap; the cards turn over by themselves while it is on screen, the sides of the screen skip back and forward */
function portfolio(off: Off) {
  const sec = q(document, ".fp");
  if (!sec) return;
  const reduced = reducedMotion();
  const cards = qa(sec, ".fw-card");
  const ticks = qa(sec, ".fw-ticks i");
  const DUR = 4200;
  const screen = q(sec, ".fw-screen");
  let i = 0;
  let t = 0;
  let live = false;
  sec.style.setProperty("--dur", `${DUR}ms`);
  const schedule = () => {
    clearTimeout(t);
    if (live && !reduced && i < cards.length - 1) t = window.setTimeout(() => go(i + 1), DUR);
  };
  const go = (n: number) => {
    i = Math.max(0, Math.min(cards.length - 1, n));
    cards.forEach((c) => c.classList.remove("is-on"));
    ticks.forEach((tk) => tk.classList.remove("is-now"));
    void sec.offsetWidth; // restart the card's pieces and the tick
    cards[i].classList.add("is-on");
    ticks.forEach((tk, j) => tk.classList.toggle("is-past", j < i));
    ticks[i]?.classList.add("is-now");
    sec.classList.toggle("is-end", i === cards.length - 1);
    screen?.classList.toggle("is-light", cards[i].hasAttribute("data-light"));
    schedule();
  };
  const clicks: Array<[HTMLElement, () => void]> = [];
  const on = (sel: string, f: () => void) => {
    const b = q(sec, sel);
    if (!b) return;
    b.addEventListener("click", f);
    clicks.push([b, f]);
  };
  on(".fw-tap.is-prev", () => go(i - 1));
  on(".fw-tap.is-next", () => go(i + 1));
  on(".fw-replay", () => go(0));
  const io = new IntersectionObserver(
    (en) => {
      const was = live;
      live = en[0].isIntersecting;
      sec.classList.toggle("is-live", live);
      if (live) sec.classList.add("is-in");
      if (live && !was) go(i);
      else schedule();
    },
    { threshold: 0.35 },
  );
  io.observe(sec);
  off.push(() => {
    clearTimeout(t);
    io.disconnect();
    clicks.forEach(([b, f]) => b.removeEventListener("click", f));
  });
}

/* custom path: while the stage is pinned, the scroll types a goal, Devy asks one question, the answer is typed,
   a plan card is pressed and the route is laid out, with Devy climbing onto its first tile.
   The page turns dark once the section's top passes the middle of the screen, and light again above it. */
function customPath(off: Off) {
  const sec = q(document, ".cx");
  if (!sec) return;
  const reduced = reducedMotion();
  const track = q(sec, ".cx-track");
  const stage = q(sec, ".cx-stage");
  if (!track || !stage) return;
  const after = sec.closest<HTMLElement>(".v6-after");
  let dark = false;
  const timed = qa(sec, "[data-at]");
  const nodes = qa(sec, ".cx-steps li");
  const saved = q(sec, ".cx-route .cx-act");
  const climb = q<HTMLImageElement>(sec, ".cx-climb-anim");
  let tick = 0;
  let climbed = false;
  let idleT = 0;
  const draw = () => {
    tick = 0;
    const r = track.getBoundingClientRect();
    const p = reduced ? 1 : clamp01(-r.top / Math.max(1, r.height - viewH()));
    // the prompt: the goal types in, then (after Devy's question) the answer
    let say: string | null = null;
    let tk = 0;
    ([[0.05, 0.16, "0"], [0.27, 0.36, "1"]] as const).forEach(([a, b, k]) => {
      if (p >= a && p < b + 0.02) {
        say = k;
        tk = clamp01((p - a) / (b - a));
      }
    });
    if (say === null) stage.removeAttribute("data-say");
    else stage.setAttribute("data-say", say);
    // reveal the typed text; once it is wider than the box, slide it left so the newest letters stay in view
    const box = q(stage, ".cx-typed");
    qa(stage, ".cx-say").forEach((el) => {
      const inner = el.firstElementChild as HTMLElement | null;
      if (el.dataset.k !== say || !inner || !box) return;
      const full = inner.scrollWidth;
      const room = Math.max(40, box.clientWidth - 8);
      const shown = Math.round((full * Math.round(tk * 40)) / 40);
      el.style.width = `${Math.min(shown, room)}px`;
      inner.style.transform = `translateX(${-Math.max(0, shown - room)}px)`;
    });
    stage.classList.toggle("is-talk", p >= 0.17);
    timed.forEach((el) => el.classList.toggle("is-on", p >= parseFloat(el.dataset.at ?? "0")));
    // the plan card, its button pressed, then the route, step by step
    stage.classList.toggle("is-plan", p >= 0.43);
    stage.classList.toggle("is-press", p >= 0.56 && p < 0.6);
    stage.classList.toggle("is-route", p >= 0.6);
    nodes.forEach((n, k) => n.classList.toggle("is-on", p >= 0.6 + k * 0.025));
    saved?.classList.toggle("is-on", p >= 0.7);
    // Devy climbs onto the Start here tile as the route lands, then idles; scrolling back resets it
    const on = p >= 0.62;
    if (climb && on !== climbed) {
      climbed = on;
      clearTimeout(idleT);
      if (on) {
        climb.src = bust(climb.dataset.intro ?? "");
        idleT = window.setTimeout(() => {
          climb.src = climb.dataset.idle ?? "";
        }, 7600);
      } else climb.src = climb.dataset.idle ?? "";
    }
    const d = sec.getBoundingClientRect().top < viewH() * 0.55;
    if (d !== dark && after) {
      dark = d;
      after.classList.toggle("is-dark", d);
    }
  };
  const kick = () => {
    if (!tick) tick = requestAnimationFrame(draw);
  };
  const io = new IntersectionObserver((en) => {
    if (en[0].isIntersecting) sec.classList.add("is-in");
  }, { threshold: 0.05 });
  io.observe(sec);
  draw();
  window.addEventListener("scroll", kick, true);
  window.addEventListener("resize", kick);
  off.push(() => {
    io.disconnect();
    cancelAnimationFrame(tick);
    clearTimeout(idleT);
    after?.classList.remove("is-dark");
    window.removeEventListener("scroll", kick, true);
    window.removeEventListener("resize", kick);
  });
}

/* the footer wordmark, pixel by pixel, kept quiet: it rests dim. A narrow beam of columns follows the pointer
   across it, like a scanner reading the logo, and only colours what it passes (no movement); the colour fades
   out behind it. When the footer first arrives the beam reads the logo once, left to right, on its own */
function wordmark(off: Off) {
  const mark = q(document, ".ft .ft-mark");
  const cv = mark && q<HTMLCanvasElement>(mark, ".ft-cv");
  const ctx = cv?.getContext("2d");
  if (!mark || !cv || !ctx || reducedMotion()) return;
  const GW = 160;
  const GH = 26;
  const BEAM = 3.5;
  const FADE = 650;
  const SCAN = 1800;
  const rgb = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const pal = PALETTE.map(rgb);
  const cells: Array<{ x: number; y: number; c: number[]; h: number }> = [];
  ROWS.forEach((row, y) => {
    for (let x = 0; x < GW; x++) {
      const ch = row.charCodeAt(x) - 48;
      if (ch >= 0 && ch < 8) cells.push({ x, y, c: pal[ch], h: 0 });
    }
  });
  let W = 0;
  let H = 0;
  let s = 1;
  let top = 0;
  let dpr = 1;
  let raf = 0;
  let last = 0;
  let seen = false;
  let beam = -99;
  let scan = 0;
  const frame = (t: number) => {
    raf = 0;
    const dt = last ? Math.min(64, t - last) : 16;
    last = t;
    const cool = Math.exp(-dt / FADE);
    let col = beam;
    if (scan) {
      const k = (t - scan) / SCAN;
      if (k >= 1) scan = 0;
      else col = -BEAM + k * (GW + BEAM * 2);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let busy = scan > 0;
    const sz = s * 0.8;
    for (const c of cells) {
      c.h *= cool;
      const d = Math.abs(c.x + 0.5 - col);
      if (d < BEAM) c.h = Math.max(c.h, 1 - d / BEAM);
      if (c.h > 0.01) busy = true;
      const h = c.h;
      ctx.fillStyle = `rgba(${(255 + (c.c[0] - 255) * h) | 0},${(255 + (c.c[1] - 255) * h) | 0},${(255 + (c.c[2] - 255) * h) | 0},${(0.12 + h * 0.88).toFixed(3)})`;
      ctx.fillRect((c.x + 0.5) * s - sz / 2, top + (c.y + 0.5) * s - sz / 2, sz, sz);
    }
    if (busy || beam > -99) raf = requestAnimationFrame(frame);
  };
  const run = () => {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  };
  const size = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = mark.clientWidth;
    H = mark.clientHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    s = W / GW;
    top = H - GH * s - parseFloat(getComputedStyle(mark).paddingBottom || "0");
    run();
  };
  const io = new IntersectionObserver(
    (en) => {
      if (en[0].isIntersecting && !seen) {
        seen = true;
        scan = performance.now() + 300;
        run();
      }
    },
    { threshold: 0.5 },
  );
  io.observe(mark);
  const move = (e: PointerEvent) => {
    beam = (e.clientX - cv.getBoundingClientRect().left) / s;
    run();
  };
  const leave = () => {
    beam = -99;
    run();
  };
  cv.addEventListener("pointermove", move);
  cv.addEventListener("pointerleave", leave);
  window.addEventListener("resize", size);
  mark.classList.add("is-live");
  size();
  off.push(() => {
    io.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", size);
    cv.removeEventListener("pointermove", move);
    cv.removeEventListener("pointerleave", leave);
  });
}

/* closing CTA: plays once on arrival; every sticker can be picked up, thrown and bounced off the edges */
function closing(off: Off) {
  const block = q(document, ".v6-cta-block");
  if (!block) return;
  const io = new IntersectionObserver(
    (en) => {
      if (!en[0].isIntersecting) return;
      block.classList.add("is-in");
      io.disconnect();
    },
    { threshold: 0.3 },
  );
  io.observe(block);

  type Drag = {
    el: HTMLElement;
    id: number;
    down: boolean;
    sx: number;
    sy: number;
    bx: number;
    by: number;
    x: number;
    y: number;
    tx: number;
    ty: number;
    vx: number;
    vy: number;
    lean: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
  let drag: Drag | null = null;
  let raf = 0;
  let last = 0;
  let top = 3;
  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  const paint = (d: Drag) => {
    d.el.style.setProperty("--dx", `${d.x.toFixed(2)}px`);
    d.el.style.setProperty("--dy", `${d.y.toFixed(2)}px`);
    d.el.style.setProperty("--lean", `${d.lean.toFixed(2)}deg`);
  };
  const finish = () => {
    if (!drag) return;
    drag.el.classList.remove("is-dragging");
    drag.lean = 0;
    paint(drag);
    drag = null;
  };
  const step = (now: number) => {
    raf = 0;
    const d = drag;
    if (!d) return;
    const f = Math.min(2.5, (now - last) / 16.67);
    last = now;
    const px = d.x;
    const py = d.y;
    if (d.down) {
      const k = 1 - Math.pow(0.7, f);
      d.x += (d.tx - d.x) * k;
      d.y += (d.ty - d.y) * k;
      d.vx += ((d.x - px) / f - d.vx) * 0.35;
      d.vy += ((d.y - py) / f - d.vy) * 0.35;
    } else {
      d.vx = clamp(d.vx, -34, 34);
      d.vy = clamp(d.vy, -34, 34);
      d.x += d.vx * f;
      d.y += d.vy * f;
      const fr = Math.pow(0.91, f);
      d.vx *= fr;
      d.vy *= fr;
      if (d.x < d.minX || d.x > d.maxX) {
        d.x = clamp(d.x, d.minX, d.maxX);
        d.vx *= -0.45;
      }
      if (d.y < d.minY || d.y > d.maxY) {
        d.y = clamp(d.y, d.minY, d.maxY);
        d.vy *= -0.45;
      }
    }
    d.lean += (clamp(d.vx * 1.1, -14, 14) - d.lean) * 0.18;
    paint(d);
    const moving = Math.abs(d.vx) > 0.04 || Math.abs(d.vy) > 0.04 || Math.abs(d.lean) > 0.15;
    if (d.down || moving) raf = requestAnimationFrame(step);
    else finish();
  };
  const kick = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(step);
  };
  const down = (e: Event) => {
    const pe = e as PointerEvent;
    const el = (pe.target as Element | null)?.closest<HTMLElement>(".v6-px") ?? null;
    if (!el || !block.contains(el) || (pe.pointerType === "mouse" && pe.button !== 0)) return;
    cancelAnimationFrame(raf);
    raf = 0;
    finish();
    const r = el.getBoundingClientRect();
    const b = block.getBoundingClientRect();
    const bx = parseFloat(el.style.getPropertyValue("--dx")) || 0;
    const by = parseFloat(el.style.getPropertyValue("--dy")) || 0;
    drag = {
      el, id: pe.pointerId, down: true, sx: pe.clientX, sy: pe.clientY, bx, by, x: bx, y: by, tx: bx, ty: by, vx: 0, vy: 0, lean: 0,
      minX: bx + (b.left - r.left), maxX: bx + (b.right - r.right), minY: by + (b.top - r.top), maxY: by + (b.bottom - r.bottom),
    };
    try {
      el.setPointerCapture(pe.pointerId);
    } catch {
      /* the pointer may already be gone */
    }
    el.classList.add("is-dragging");
    el.style.zIndex = String(++top);
    pe.preventDefault();
    kick();
  };
  const move = (e: Event) => {
    const pe = e as PointerEvent;
    if (!drag || !drag.down || pe.pointerId !== drag.id) return;
    drag.tx = clamp(drag.bx + pe.clientX - drag.sx, drag.minX, drag.maxX);
    drag.ty = clamp(drag.by + pe.clientY - drag.sy, drag.minY, drag.maxY);
    kick();
  };
  const up = (e: Event) => {
    const pe = e as PointerEvent;
    if (!drag || !drag.down || pe.pointerId !== drag.id) return;
    drag.down = false;
    drag.el.classList.remove("is-dragging");
    kick();
  };
  block.addEventListener("pointerdown", down);
  block.addEventListener("pointermove", move);
  block.addEventListener("pointerup", up);
  block.addEventListener("pointercancel", up);
  off.push(() => {
    io.disconnect();
    cancelAnimationFrame(raf);
    block.removeEventListener("pointerdown", down);
    block.removeEventListener("pointermove", move);
    block.removeEventListener("pointerup", up);
    block.removeEventListener("pointercancel", up);
  });
}

/* the quick bar: shown only while scrolling UP and away from the top, hidden while scrolling down */
function stickyNav(off: Off) {
  const bar = q(document, ".stk");
  if (!bar) return;
  let last = window.scrollY;
  let shown = false;
  const onScroll = () => {
    const y = window.scrollY;
    const dy = y - last;
    if (Math.abs(dy) < 6) return;
    last = y;
    const show = y > 160 && dy < 0;
    if (show !== shown) {
      shown = show;
      bar.classList.toggle("on", show);
    }
  };
  window.addEventListener("scroll", onScroll, true);
  off.push(() => window.removeEventListener("scroll", onScroll, true));
}

export function initLanding() {
  const off: Off = [];
  for (const init of [stickyNav, hero, tour, portfolio, customPath, closing, wordmark]) {
    try {
      init(off);
    } catch (err) {
      // one section failing must not stop the others from coming alive
      console.error(err);
    }
  }
  return () => off.forEach((f) => f());
}
