import type { Demo } from './types';

/** Keys are entry ids, in the order the home page lists them. Lazy, so each page loads only its own demo. */
export const demos: Record<string, () => Promise<Demo>> = {
  'it-feels-slow': () => import('./response-time').then((m) => m.responseTime),
  'they-stall-at-a-choice': () => import('./choice').then((m) => m.choice),
  'they-miss-the-control': () => import('./touch').then((m) => m.touch),
  'they-quit-partway': () => import('./progress').then((m) => m.progress),
  'they-forget-between-screens': () => import('./carry-over').then((m) => m.carryOver),
  'they-didnt-notice-the-change': () => import('./change').then((m) => m.change),
  'it-isnt-clear-what-belongs-together': () => import('./grouping').then((m) => m.grouping),
  'they-accept-whats-preset': () => import('./preset').then((m) => m.preset),
  'they-click-through-the-warning': () => import('./warning').then((m) => m.warning),
  'it-isnt-clear-whats-tappable': () => import('./tappable').then((m) => m.tappable),
};
