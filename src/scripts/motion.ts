import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const mm = gsap.matchMedia();
const EXTRA = 0.055; // extra delay added to every step and stagger, so the sequence reads calmly

// Reduced motion: nothing is registered, so every element stays in its natural, visible state.
mm.add("(prefers-reduced-motion: no-preference)", () => {
  document.querySelectorAll<HTMLElement>(".section-heading").forEach((heading) => {
    const title = heading.querySelector("h2");
    const number = heading.querySelector(".section-heading-number");
    const kicker = heading.querySelector(".section-heading-kicker");
    const subtitle = heading.querySelector(".section-heading-subtitle");
    if (!title) return;

    const tl = gsap.timeline({
      scrollTrigger: { trigger: heading, start: "top 82%", once: true },
    });

    tl.from(number, { yPercent: 30, autoAlpha: 0, duration: 0.7, ease: "power3.out" })
      .from(kicker, { y: 8, autoAlpha: 0, duration: 0.5, ease: "power2.out" }, `<${0.1 + EXTRA}`);

    // Each line's green block wipes in from the left, then its text fades in inside it.
    SplitText.create(title, {
      type: "lines",
      linesClass: "heading-line",
      onSplit(split) {
        // Each line keeps the space it broke on; with nowrap that space widens the green block past the word.
        split.lines.forEach((line) => {
          const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
          let last: Node | null = null;
          while (walker.nextNode()) last = walker.currentNode;
          if (last?.nodeValue) last.nodeValue = last.nodeValue.trimEnd();
        });
        tl.from(split.lines, { clipPath: "inset(0 100% 0 0)", duration: 0.55, stagger: 0.12 + EXTRA, ease: "power3.inOut" }, `<${0.05 + EXTRA}`)
          .from(split.lines, {
            color: "rgba(198, 232, 214, 0)",
            duration: 0.4,
            stagger: 0.12 + EXTRA,
            ease: "power2.out",
            // The language toggle rewrites textContent, so hand the plain markup back once animated.
            onComplete: () => split.revert(),
          }, `-=${0.3 - EXTRA}`);
      },
    });

    // The language toggle writes the full title into every split line's copy of the span; finish the
    // animation (which reverts the split) and write the new language into the restored span instead.
    document.addEventListener("portfolio:languagechange", () => {
      if (!title.querySelector(".heading-line")) return;
      tl.progress(1);
      const mark = title.querySelector<HTMLElement>("[data-copy-es]");
      if (mark) mark.textContent = (document.documentElement.lang === "en" ? mark.dataset.copyEn : mark.dataset.copyEs) ?? "";
    });

    tl.from(subtitle,{ y: 12, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, `-=${0.5 - EXTRA}`);
  });
});
