import { gsap } from "gsap";
import { CANVAS, CARD, connector, steps } from "../data/ai-flow";

const DWELL = 7; // seconds each window stays open so it can be read
const EXTRA = 0.025; // 30ms tighter than the section headings' pacing

const root = document.querySelector<HTMLElement>("[data-ai-flow]");
const frame = root?.querySelector<HTMLElement>(".flow-frame");
const canvas = root?.querySelector<HTMLElement>(".flow-canvas");
const card = root?.querySelector<HTMLElement>(".flow-card");
const link = root?.querySelector<SVGLineElement>(".flow-link");

if (root && frame && canvas && card && link) {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const markers = [...root.querySelectorAll<HTMLButtonElement>(".flow-marker")];
  const chapterButtons = [...root.querySelectorAll<HTMLButtonElement>(".flow-chapter")];
  const toggle = root.querySelector<HTMLButtonElement>(".flow-toggle")!;
  const counter = root.querySelector<HTMLElement>(".flow-counter")!;
  const title = card.querySelector<HTMLElement>(".flow-card-title")!;
  const lines = [...card.querySelectorAll<HTMLLIElement>(".flow-card-lines li")];
  const cells = [...card.querySelectorAll<HTMLElement>(".flow-card-art span")];
  const progress = card.querySelector<HTMLElement>(".flow-card-progress")!;
  const language = () => (document.documentElement.lang === "en" ? "en" : "es");

  let current = -1;
  let playing = !reduceMotion;
  let inView = false;
  let held = false; // pointer over the diagram or focus inside it
  let timer: gsap.core.Tween | null = null;
  let flicker: gsap.core.Tween | null = null;
  let transition: gsap.core.Timeline | null = null; // one open/close at a time, even with fast clicks
  let started = false;

  // Fit the 940px design to the frame width.
  new ResizeObserver(() => {
    const scale = Math.min(1, frame.clientWidth / CANVAS.width);
    canvas.style.transform = `scale(${scale})`;
    frame.style.height = `${CANVAS.height * scale}px`;
    // On phones the scaled-down window would be unreadable: dock it below the diagram at full size.
    const compact = scale < 0.6;
    if (compact !== root.classList.contains("is-compact")) {
      root.classList.toggle("is-compact", compact);
      if (compact) frame.after(card); else canvas.append(card);
    }
  }).observe(frame);

  const fillText = () => {
    if (current < 0) return;
    const step = steps[current], locale = language();
    title.textContent = step.title[locale];
    lines.forEach((li, i) => { li.textContent = step.lines[locale][i]; });
  };

  const relabel = () => {
    const locale = language();
    markers.forEach((m) => m.setAttribute("aria-label", m.dataset[locale === "en" ? "labelEn" : "labelEs"] ?? ""));
    toggle.textContent = (playing ? toggle.dataset[locale === "en" ? "labelEn" : "labelEs"] : toggle.dataset[locale === "en" ? "playEn" : "playEs"]) ?? "";
    fillText();
  };

  const randomizeArt = () => cells.forEach((cell) => { cell.dataset.on = String(Math.floor(Math.random() * 3)); });

  // Auto-advance: the progress bar is the clock, so pausing it pauses the sequence.
  const syncTimer = () => {
    if (!timer) return;
    if (playing && inView && !held) timer.play(); else timer.pause();
  };
  const restartTimer = () => {
    timer?.kill();
    gsap.set(progress, { scaleX: 0 });
    if (reduceMotion) return;
    timer = gsap.to(progress, { scaleX: 1, duration: DWELL, ease: "none", paused: true, onComplete: () => go(current + 1) });
    syncTimer();
  };

  function open(index: number) {
    current = index;
    const step = steps[index];
    const c = connector(step);
    fillText();
    randomizeArt();
    card.style.left = `${step.card.x}px`;
    card.style.top = `${step.card.y}px`;
    link.setAttribute("x1", String(c.x1)); link.setAttribute("y1", String(c.y1));
    link.setAttribute("x2", String(c.x2)); link.setAttribute("y2", String(c.y2));
    markers.forEach((m, i) => m.setAttribute("aria-expanded", String(i === index)));
    chapterButtons.forEach((b, i) => (i === step.chapter ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    root!.querySelectorAll(".flow-box.is-active").forEach((b) => b.classList.remove("is-active"));
    root!.querySelector(`[data-box="${step.id}"]`)?.classList.add("is-active");
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}`;

    if (reduceMotion) {
      gsap.set(card, { autoAlpha: 1 });
      gsap.set(link, { strokeDashoffset: 0 });
      return;
    }
    // The connector draws from the marker out, then the window unfolds from the corner it is tied to.
    const originX = c.x1 <= step.card.x ? "0%" : c.x1 >= step.card.x + CARD.width ? "100%" : "50%";
    const originY = c.y1 >= step.card.y + CARD.height ? "100%" : c.y1 <= step.card.y ? "0%" : "50%";
    flicker?.kill();
    transition?.kill();
    transition = gsap.timeline()
      .fromTo(link, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut" })
      .fromTo(card, { autoAlpha: 0, scale: 0.6, transformOrigin: `${originX} ${originY}` }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.4)" }, `-=${0.1 - EXTRA}`)
      .from(cells, { opacity: 0, duration: 0.2, stagger: { each: 0.012, from: "random" } }, `<${0.1 + EXTRA}`)
      .from([title, ...lines], { opacity: 0, x: -6, duration: 0.35, stagger: 0.08 + EXTRA, ease: "power2.out" }, `<${0.1 + EXTRA}`)
      .add(() => {
        // Keep the pixel art alive while the window is open.
        flicker = gsap.to({}, { duration: 0.6, repeat: -1, onRepeat: () => {
          const cell = cells[Math.floor(Math.random() * cells.length)];
          cell.dataset.on = String(Math.floor(Math.random() * 3));
        } });
      });
    restartTimer();
  }

  function go(index: number) {
    const next = (index + steps.length) % steps.length;
    if (current < 0 || reduceMotion) return open(next);
    timer?.kill();
    flicker?.kill();
    transition?.kill();
    transition = gsap.timeline({ onComplete: () => open(next) })
      .to(card, { autoAlpha: 0, scale: 0.96, duration: 0.25, ease: "power2.in" })
      .to(link, { strokeDashoffset: 1, duration: 0.25, ease: "power2.in" }, "<");
  }

  // Entrance: panel and boxes settle in, wires draw, markers pop, then the first window opens.
  const shells = root.querySelectorAll(".flow-panel, .flow-group");
  const boxes = root.querySelectorAll(".flow-box");
  const wires = root.querySelectorAll(".flow-wire");
  const labels = root.querySelectorAll(".flow-wire-label");
  if (!reduceMotion) {
    gsap.set([shells, labels], { autoAlpha: 0 });
    gsap.set(boxes, { autoAlpha: 0, y: 10 });
    gsap.set(wires, { strokeDasharray: 1, strokeDashoffset: 1, autoAlpha: 0 }); // arrowheads render even when undrawn
    gsap.set(markers, { scale: 0 });
  }
  function start() {
    started = true;
    if (reduceMotion) return open(0);
    gsap.timeline({ onComplete: () => open(0) })
      .to(shells, { autoAlpha: 1, duration: 0.6, stagger: 0.08 + EXTRA, ease: "power2.out" })
      .to(boxes, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.06 + EXTRA, ease: "power3.out" }, `<${0.2 + EXTRA}`)
      .to(wires, { strokeDashoffset: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1 + EXTRA, ease: "power2.inOut" }, `-=${0.3 - EXTRA}`)
      .to(labels, { autoAlpha: 1, duration: 0.3, stagger: 0.05 + EXTRA }, "<0.2")
      .to(markers, { scale: 1, duration: 0.3, stagger: 0.05 + EXTRA, ease: "back.out(2)" }, `-=${0.2 - EXTRA}`);
  }

  markers.forEach((m, i) => m.addEventListener("click", () => { if (i !== current) go(i); }));
  chapterButtons.forEach((b) => b.addEventListener("click", () => go(steps.findIndex((s) => s.chapter === Number(b.dataset.chapter)))));
  toggle.addEventListener("click", () => {
    playing = !playing;
    toggle.setAttribute("aria-pressed", String(!playing));
    relabel();
    syncTimer();
  });

  // Hold the window open while someone is reading or pointing at the diagram.
  frame.addEventListener("pointerenter", () => { held = true; syncTimer(); });
  frame.addEventListener("pointerleave", () => { held = false; syncTimer(); });
  root.addEventListener("focusin", () => { held = true; syncTimer(); });
  root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget as Node)) { held = false; syncTimer(); } });

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView && !started) start();
    syncTimer();
  }, { threshold: 0.35 }).observe(frame);

  if (reduceMotion) { toggle.hidden = true; playing = false; }
  document.addEventListener("portfolio:languagechange", relabel);
  relabel();
}
