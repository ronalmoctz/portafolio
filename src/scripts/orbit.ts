import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EARTH_MASK, EARTH_MASK_HEIGHT, EARTH_MASK_WIDTH } from "../data/earth-mask";
import { decodeMask, isOccluded, orbitPosition, rubberband, toLonLat, viewToWorld, worldToView, type Orbit } from "./orbit-math";

gsap.registerPlugin(ScrollTrigger);

const EARTH_COLOR = "#f3f7fb"; // same ink as the page headings
const LAND_CHARS = "+*#%@";
const OCEAN_CHARS = " ..·";
const SCRAMBLE_CHARS = "01<>/\\|#%&$";
const PITCH_LIMIT = 0.65;
const LIGHT = (() => { const l = { x: -0.45, y: 0.5, z: 0.75 }; const n = Math.hypot(l.x, l.y, l.z); return { x: l.x / n, y: l.y / n, z: l.z / n }; })();

const stage = document.querySelector<HTMLElement>("[data-orbit]");
const canvas = stage?.querySelector("canvas");
const ctx = canvas?.getContext("2d");

if (stage && canvas && ctx) {
  const isLand = decodeMask(EARTH_MASK, EARTH_MASK_WIDTH, EARTH_MASK_HEIGHT);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const buttons = [...stage.querySelectorAll<HTMLButtonElement>(".satellite")];

  // Spread the satellites over three tilted shells so labels rarely overlap.
  const orbits: Orbit[] = buttons.map((_, i) => {
    const shell = i % 3;
    return {
      radius: 1.38 + shell * 0.24,
      inclination: [0.35, -0.55, 0.9][shell] + (i % 2) * 0.12,
      node: (i * 2.39996) % (Math.PI * 2), // golden angle keeps nodes apart
      phase: (i * 1.7) % (Math.PI * 2),
      speed: (0.11 - shell * 0.025) * (i % 2 ? 1 : -1),
    };
  });

  const state = {
    yaw: -0.6, pitch: 0.25, yawVelocity: 0, pitchVelocity: 0,
    reveal: reduceMotion ? 1 : 0, orbitScale: reduceMotion ? 1 : 2.4, stars: reduceMotion ? 1 : 0,
    time: 0, dragging: false, hovering: false, keyboardFocus: false, visible: false,
  };
  const appear = buttons.map(() => ({ value: reduceMotion ? 1 : 0 }));

  let width = 0, height = 0, cellW = 0, cellH = 0, fontSize = 12, radius = 0, centerX = 0, centerY = 0;
  let stars: { x: number; y: number; char: string; phase: number }[] = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = stage!.clientWidth;
    height = stage!.clientHeight;
    canvas!.width = Math.round(width * dpr);
    canvas!.height = Math.round(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    fontSize = width < 640 ? 9 : 12;
    cellW = fontSize * 0.62;
    cellH = fontSize * 1.05;
    // Narrow stages: shrink the planet a little so the middle shell stays on screen. Fitting the outer
    // shell (1.86x) entirely crowds the labels, so it may still graze the edge at its widest point.
    radius = Math.min(Math.min(width, height) * 0.36, (width / 2 - 20) / 1.6);
    centerX = width / 2;
    centerY = height / 2;
    ctx!.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx!.textAlign = "center";
    ctx!.textBaseline = "middle";
    stars = Array.from({ length: Math.round((width * height) / 5200) }, () => ({
      x: Math.random(), y: Math.random(), char: Math.random() > 0.86 ? (Math.random() > 0.5 ? "+" : "*") : ".", phase: Math.random() * Math.PI * 2,
    }));
  }

  function drawStars() {
    // Stars drift a little with the yaw so the sky feels attached to the camera.
    const drift = (state.yaw * 0.04) % 1;
    for (const s of stars) {
      const x = (((s.x + drift) % 1) + 1) % 1 * width, y = s.y * height;
      if (Math.hypot(x - centerX, y - centerY) < radius * 1.02) continue;
      const twinkle = reduceMotion ? 0.6 : 0.35 + 0.35 * Math.sin(state.time * 1.6 + s.phase);
      ctx!.globalAlpha = twinkle * state.stars;
      ctx!.fillStyle = s.char === "." ? "#8aa2ff" : "#dfe6ff";
      ctx!.fillText(s.char, x, y);
    }
    ctx!.globalAlpha = 1;
  }

  function drawEarth() {
    ctx!.fillStyle = EARTH_COLOR;
    const cols = Math.ceil((radius * 2) / cellW), rows = Math.ceil((radius * 2) / cellH);
    const revealEdge = -1 + state.reveal * 2.3; // scanline sweeping top → bottom
    for (let r = 0; r <= rows; r++) {
      const sy = centerY - radius + r * cellH;
      const ny = (sy - centerY) / radius;
      if (ny > revealEdge) break;
      for (let c = 0; c <= cols; c++) {
        const sx = centerX - radius + c * cellW;
        const nx = (sx - centerX) / radius;
        const d = nx * nx + ny * ny;
        if (d > 1) continue;
        const nz = Math.sqrt(1 - d);
        // Fresh glyphs right behind the scanline read as the planet being "typed in".
        if (revealEdge - ny < 0.12 && state.reveal < 1) {
          ctx!.fillText(SCRAMBLE_CHARS[(Math.random() * SCRAMBLE_CHARS.length) | 0], sx, sy);
          continue;
        }
        const view = { x: nx, y: -ny, z: nz };
        const { lon, lat } = toLonLat(viewToWorld(view, state.yaw, state.pitch));
        const light = Math.max(0, view.x * LIGHT.x + view.y * LIGHT.y + view.z * LIGHT.z);
        const land = isLand(lon, lat);
        // Land always reads solid; the ocean stays a faint dotted ground so continents stand out.
        const shade = Math.min(0.999, (land ? 0.3 : 0.1) + light * (land ? 0.7 : 0.9));
        const chars = land ? LAND_CHARS : OCEAN_CHARS;
        const char = chars[Math.floor(shade * chars.length)];
        if (char === " ") continue;
        ctx!.globalAlpha = land ? 0.75 + shade * 0.25 : 0.18 + shade * 0.32;
        ctx!.fillText(char, sx, sy);
      }
    }
    ctx!.globalAlpha = 1;
  }

  function placeSatellites() {
    buttons.forEach((button, i) => {
      const world = orbitPosition({ ...orbits[i], radius: orbits[i].radius * state.orbitScale }, state.time);
      const v = worldToView(world, state.yaw, state.pitch);
      const hidden = isOccluded(v);
      const depth = (v.z + 2) / 4; // 0 (far) .. 1 (near)
      const scale = 0.78 + depth * 0.32;
      const opacity = hidden ? 0 : (v.z < 0 ? 0.5 : 1) * appear[i].value;
      button.style.transform = `translate3d(${centerX + v.x * radius}px, ${centerY - v.y * radius}px, 0) translate(-50%, -50%) scale(${scale})`;
      button.style.opacity = String(opacity);
      button.style.zIndex = String(Math.round(depth * 100));
      // A hidden satellite can't be clicked or tabbed to.
      const interactive = opacity > 0.05;
      button.tabIndex = interactive ? 0 : -1;
      button.style.pointerEvents = interactive ? "auto" : "none";
    });
  }

  let last = performance.now();
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const moving = !reduceMotion && !state.hovering && !state.keyboardFocus;
    if (moving) state.time += dt;

    if (!state.dragging) {
      // Momentum after a drag, decaying like scroll deceleration, then a slow idle spin.
      state.yaw += state.yawVelocity * dt;
      state.yawVelocity *= Math.pow(0.04, dt);
      if (moving && Math.abs(state.yawVelocity) < 0.05) state.yaw += 0.08 * dt;
      state.pitch += state.pitchVelocity * dt;
      state.pitchVelocity *= Math.pow(0.04, dt);
      // Spring the tilt back inside its limits.
      const clamped = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, state.pitch));
      state.pitch += (clamped - state.pitch) * Math.min(1, dt * 10);
    }

    ctx!.clearRect(0, 0, width, height);
    drawStars();
    drawEarth();
    placeSatellites();
    if (state.visible) requestAnimationFrame(frame);
  }

  function start() {
    if (state.visible) return;
    state.visible = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  // Drag to rotate: 1:1 tracking with pointer capture, velocity handed off on release.
  let lastX = 0, lastY = 0, lastT = 0, dragPitch = 0;
  canvas.addEventListener("pointerdown", (event) => {
    canvas.setPointerCapture(event.pointerId);
    state.dragging = true;
    state.yawVelocity = state.pitchVelocity = 0;
    lastX = event.clientX; lastY = event.clientY; lastT = event.timeStamp;
    dragPitch = state.pitch;
    stage.dataset.dragging = "true";
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!state.dragging) return;
    const k = Math.PI / Math.max(320, radius * 2.2);
    const dx = event.clientX - lastX, dy = event.clientY - lastY;
    const dtMove = Math.max(1, event.timeStamp - lastT) / 1000;
    state.yaw += dx * k;
    dragPitch += dy * k;
    state.pitch = rubberband(dragPitch, -PITCH_LIMIT, PITCH_LIMIT);
    state.yawVelocity = (dx * k) / dtMove;
    state.pitchVelocity = (dy * k) / dtMove;
    lastX = event.clientX; lastY = event.clientY; lastT = event.timeStamp;
  });
  const release = () => {
    state.dragging = false;
    delete stage.dataset.dragging;
  };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  // Keyboard alternative to dragging.
  stage.addEventListener("keydown", (event) => {
    if (event.target !== stage) return;
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!step) return;
    event.preventDefault();
    state.yawVelocity += step[0] * 2.2;
    state.pitchVelocity += step[1] * 1.4;
  });

  // Freeze the orbits while a satellite is pointed at, or reached by keyboard, so it is easy to hit.
  // Programmatic focus (the modal handing focus back on close) is not :focus-visible, so it doesn't pause.
  buttons.forEach((button) => {
    button.addEventListener("pointerenter", () => { state.hovering = true; });
    button.addEventListener("pointerleave", () => { state.hovering = false; });
    button.addEventListener("focus", () => { state.keyboardFocus = button.matches(":focus-visible"); });
    button.addEventListener("blur", () => { state.keyboardFocus = false; });
    button.addEventListener("click", () => {
      // The modal covers the satellite, so pointerleave may never fire: resume when it closes.
      state.hovering = false;
      state.keyboardFocus = false;
      document.dispatchEvent(new CustomEvent("portfolio:open-project", {
        detail: { index: Number(button.dataset.projectIndex), trigger: button },
      }));
    });
  });

  // Only render while the section is on screen.
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) start();
    else state.visible = false;
  }, { rootMargin: "120px" }).observe(stage);

  new ResizeObserver(resize).observe(stage);
  resize();

  // Entrance: stars fade in, the planet is typed in top to bottom, satellites fall into orbit.
  if (!reduceMotion) {
    const tl = gsap.timeline({ paused: true });
    tl.to(state, { stars: 1, duration: 1.2, ease: "power1.out" })
      .to(state, { reveal: 1, duration: 1.8, ease: "power2.inOut" }, 0.2)
      .to(state, { orbitScale: 1, duration: 2.2, ease: "expo.out" }, 0.9)
      .to(appear, { value: 1, duration: 0.7, stagger: 0.07, ease: "power2.out" }, 1.0);
    ScrollTrigger.create({ trigger: stage, start: "top 75%", once: true, onEnter: () => tl.play() });
  }
}
