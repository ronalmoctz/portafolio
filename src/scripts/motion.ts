import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const mm = gsap.matchMedia();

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

    tl.from(number, { yPercent: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out" })
      .from(kicker, { y: 8, autoAlpha: 0, duration: 0.5, ease: "power2.out" }, "<0.1");

    SplitText.create(title, {
      type: "lines",
      mask: "lines",
      onSplit(split) {
        tl.from(split.lines, {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.08,
          ease: "power4.out",
          // The language toggle rewrites textContent, so hand the plain text back once animated.
          onComplete: () => split.revert(),
        }, "<0.05");
      },
    });

    tl.from(subtitle, { y: 12, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, "-=0.5");
  });
});
