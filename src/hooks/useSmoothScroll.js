import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext({
  prefersReducedMotion: false,
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
