import type { Transition } from 'motion/react';
import { ROOT_SCORE_TOKENS } from './tokens';

export const MOTION_EASE = ROOT_SCORE_TOKENS.motion.easeOut;

export const MOTION_DURATIONS = {
  micro: ROOT_SCORE_TOKENS.motion.durationsMs.micro / 1000,
  card: ROOT_SCORE_TOKENS.motion.durationsMs.card / 1000,
  overlay: ROOT_SCORE_TOKENS.motion.durationsMs.overlay / 1000,
  page: ROOT_SCORE_TOKENS.motion.durationsMs.page / 1000,
  story: ROOT_SCORE_TOKENS.motion.durationsMs.story / 1000,
} as const;

export const MOTION_TRANSITION_CARD: Transition = {
  duration: MOTION_DURATIONS.card,
  ease: MOTION_EASE,
};

export const MOTION_TRANSITION_OVERLAY: Transition = {
  duration: MOTION_DURATIONS.overlay,
  ease: MOTION_EASE,
};

export const MOTION_TRANSITION_PAGE: Transition = {
  duration: MOTION_DURATIONS.page,
  ease: MOTION_EASE,
};

export const MOTION_TRANSITION_STORY: Transition = {
  duration: MOTION_DURATIONS.story,
  ease: MOTION_EASE,
};

export const SECTION_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const;
