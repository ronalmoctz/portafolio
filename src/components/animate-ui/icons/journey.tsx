'use client';

import * as React from 'react';
import { motion, type Variants } from 'motion/react';

import {
  getVariants,
  useAnimateIconContext,
  IconWrapper,
  type IconProps,
} from '@animate-ui/react/icons';

// Lucide glyphs for the journey nodes, animate-ui style: `still` stays put, `moving` gets the hover variant.
const ease = { duration: 0.5, ease: 'easeInOut' } as const;

function makeIcon(still: React.ReactNode, moving: React.ReactNode, move: Variants) {
  const animations = { default: { group: move } } as const;
  function IconComponent({ size, ...props }: IconProps<'default'>) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(animations);
    return (
      <motion.svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
        {still}
        <motion.g variants={variants.group} initial="initial" animate={controls}>{moving}</motion.g>
      </motion.svg>
    );
  }
  return (props: IconProps<'default'>) => <IconWrapper icon={IconComponent} {...props} />;
}

const lift = { initial: { y: 0, rotate: 0 }, animate: { y: [0, -3, 0], rotate: [0, -8, 0], transition: ease } };
const blink = { initial: { opacity: 1 }, animate: { opacity: [1, 0.2, 1, 0.2, 1], transition: { duration: 0.8 } } };
const drift = { initial: { x: 0 }, animate: { x: [0, 2, -2, 0], transition: ease } };
const grow = { initial: { scaleY: 1 }, animate: { scaleY: [1, 0.4, 1], transition: ease } };

export const GraduationCap = makeIcon(
  <><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></>,
  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />,
  lift,
);

export const Server = makeIcon(
  <><rect width="20" height="8" x="2" y="2" rx="2" /><rect width="20" height="8" x="2" y="14" rx="2" /></>,
  <><path d="M6 6h.01" /><path d="M6 18h.01" /></>,
  blink,
);

export const Cloud = makeIcon(<></>, <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />, drift);

export const Landmark = makeIcon(
  <><path d="M10 18v-7" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" /></>,
  <path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z" />,
  { initial: { y: 0 }, animate: { y: [0, -2, 0], transition: ease } },
);

export const Shield = makeIcon(
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />,
  <path d="m9 12 2 2 4-4" />,
  { initial: { pathLength: 1 }, animate: { pathLength: [0, 1], transition: ease } },
);

export const ChartBar = makeIcon(
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />,
  <><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></>,
  { ...grow, initial: { ...grow.initial, originY: 1 } },
);

export const BookOpen = makeIcon(
  <path d="M12 7v14" />,
  <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />,
  { initial: { scaleX: 1 }, animate: { scaleX: [1, 0.8, 1], transition: ease } },
);

export const TrendingUp = makeIcon(
  <></>,
  <><path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" /></>,
  { initial: { pathLength: 1 }, animate: { pathLength: [0, 1], transition: ease } },
);

export const Bot = makeIcon(
  <><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /></>,
  <><path d="M15 13v2" /><path d="M9 13v2" /></>,
  { initial: { scaleY: 1 }, animate: { scaleY: [1, 0.1, 1], transition: { duration: 0.4 } } },
);

export const Code = makeIcon(<></>, <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>, drift);

export const Network = makeIcon(
  <><rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /></>,
  <><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /><path d="M12 12V8" /></>,
  blink,
);

export const Lightbulb = makeIcon(
  <><path d="M9 18h6" /><path d="M10 22h4" /></>,
  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />,
  blink,
);

export const Cpu = makeIcon(
  <><rect width="16" height="16" x="4" y="4" rx="2" /><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" /></>,
  <rect width="6" height="6" x="9" y="9" rx="1" />,
  { initial: { scale: 1 }, animate: { scale: [1, 0.6, 1], transition: ease } },
);

export const Wrench = makeIcon(
  <></>,
  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
  { initial: { rotate: 0 }, animate: { rotate: [0, -20, 10, 0], transition: ease } },
);

export const Database = makeIcon(
  <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /></>,
  <path d="M3 12A9 3 0 0 0 21 12" />,
  { initial: { y: 0 }, animate: { y: [0, 3, -3, 0], transition: ease } },
);
