import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ChevronLeft } from "./icons/chevron-left";
import { ChevronRight } from "./icons/chevron-right";
import { Download } from "./icons/download";
import { Globe } from "./icons/globe";
import { Layers } from "./icons/layers";
import { X } from "./icons/x";
import { BookOpen, Bot, ChartBar, Cloud, Code, Cpu, Database, GraduationCap, Landmark, Lightbulb, Network, Server, Shield, TrendingUp, Wrench } from "./icons/journey";

// Astro islands can't receive components as props, so icons are picked by name.
const icons = {
  "chevron-left": ChevronLeft, "chevron-right": ChevronRight, download: Download, globe: Globe, layers: Layers, x: X,
  "graduation-cap": GraduationCap, server: Server, cloud: Cloud, landmark: Landmark, shield: Shield,
  "chart-bar": ChartBar, "book-open": BookOpen, "trending-up": TrendingUp, bot: Bot,
  code: Code, network: Network, lightbulb: Lightbulb, cpu: Cpu, wrench: Wrench, database: Database,
};

type Props = { name: keyof typeof icons; size?: number; className?: string };

// Animates while the enclosing button/link is hovered or keyboard-focused, not just the glyph itself.
export default function AnimatedIcon({ name, size = 16, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const host = ref.current?.closest<HTMLElement>("button, a");
    if (!host) return;
    const on = () => setActive(true);
    const off = () => setActive(false);
    const onFocus = () => setActive(host.matches(":focus-visible"));
    host.addEventListener("pointerenter", on);
    host.addEventListener("pointerleave", off);
    host.addEventListener("focus", onFocus);
    host.addEventListener("blur", off);
    return () => {
      host.removeEventListener("pointerenter", on);
      host.removeEventListener("pointerleave", off);
      host.removeEventListener("focus", onFocus);
      host.removeEventListener("blur", off);
    };
  }, []);

  const Icon = icons[name];
  return (
    <span ref={ref} className={className} aria-hidden="true" style={{ display: "inline-grid", placeItems: "center" }}>
      <Icon size={size} animate={active && !reduceMotion} />
    </span>
  );
}
