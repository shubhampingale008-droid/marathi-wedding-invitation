import {useEffect, useRef} from 'react';

const SECTION_ORDER = [
  'ganesh',
  'scroll',
  'blessings',
  'families',
  'celebrations',
  'venue',
  'rsvp',
  'pre-wedding',
  'send-wishes',
  'share-photos',
] as const;

type SectionId = (typeof SECTION_ORDER)[number];

const DWELL_MS: Record<SectionId, number> = {
  ganesh: 4700,
  scroll: 4800,
  blessings: 3800,
  families: 3900,
  celebrations: 3800,
  venue: 3800,
  rsvp: 3800,
  'pre-wedding': 0, // handled by carousel choreography or fallback dwell
  'send-wishes': 3800,
  'share-photos': 0,
};

const VERTICAL_SCROLL_DURATION_MS = 1300;
const HORIZONTAL_SCROLL_DURATION_MS = 850;
const IDLE_RESUME_MS = 4500;

const NAV_KEYS = new Set([
  'ArrowDown',
  'ArrowUp',
  'ArrowLeft',
  'ArrowRight',
  'PageDown',
  'PageUp',
  ' ',
  'Home',
  'End',
]);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getCardSnapOffsets(container: HTMLElement): number[] {
  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
  if (maxScroll <= 12) return [];

  const offsets: number[] = [];
  Array.from(container.children).forEach((child) => {
    if (!(child instanceof HTMLElement)) return;
    const centered = Math.round(
      Math.max(0, Math.min(maxScroll, child.offsetLeft - (container.clientWidth - child.offsetWidth) / 2)),
    );
    if (offsets.length === 0 || Math.abs(centered - offsets[offsets.length - 1]) > 18) {
      offsets.push(centered);
    }
  });

  const roundedMax = Math.round(maxScroll);
  if (offsets.length > 0 && roundedMax - offsets[offsets.length - 1] > 16) {
    offsets.push(roundedMax);
  }
  return offsets;
}

function isBlockingInteractionActive(): boolean {
  if (document.hidden) return true;
  if (document.querySelector('[role="dialog"]')) return true;
  const active = document.activeElement;
  if (active instanceof HTMLElement) {
    const tag = active.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable) {
      return true;
    }
  }
  return false;
}

function findCurrentSectionIndex(): number {
  const anchorY = window.scrollY + window.innerHeight * 0.34;
  let bestIdx = 0;
  let bestDist = Number.POSITIVE_INFINITY;

  SECTION_ORDER.forEach((id, idx) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const bottom = top + el.offsetHeight;
    if (anchorY >= top && anchorY <= bottom) {
      bestIdx = idx;
      bestDist = -1;
    } else if (bestDist >= 0) {
      const dist = Math.abs(anchorY - top);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    }
  });

  return bestIdx;
}

interface UseAutoScrollOptions {
  onArriveScrollSection: () => void;
}

export function useAutoScroll({onArriveScrollSection}: UseAutoScrollOptions) {
  const onArriveScrollRef = useRef(onArriveScrollSection);
  onArriveScrollRef.current = onArriveScrollSection;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let unmounted = false;
    let activeRunId = 0;
    let activeRaf: number | null = null;
    let activeTimer: number | null = null;
    let resumeTimer: number | null = null;
    let activeSnapRestore: (() => void) | null = null;

    const clearPending = () => {
      activeRunId += 1;
      if (activeRaf !== null) {
        window.cancelAnimationFrame(activeRaf);
        activeRaf = null;
      }
      if (activeTimer !== null) {
        window.clearTimeout(activeTimer);
        activeTimer = null;
      }
      if (activeSnapRestore) {
        activeSnapRestore();
        activeSnapRestore = null;
      }
    };

    const waitMs = (ms: number, runId: number): Promise<boolean> =>
      new Promise((resolve) => {
        if (unmounted || runId !== activeRunId) {
          resolve(false);
          return;
        }
        activeTimer = window.setTimeout(() => {
          activeTimer = null;
          resolve(!unmounted && runId === activeRunId);
        }, ms);
      });

    const animateVerticalScrollTo = (targetY: number, runId: number): Promise<boolean> =>
      new Promise((resolve) => {
        const startY = window.scrollY;
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const clampedTarget = Math.max(0, Math.min(maxY, targetY));
        const delta = clampedTarget - startY;

        if (Math.abs(delta) < 6) {
          resolve(!unmounted && runId === activeRunId);
          return;
        }

        const startTime = performance.now();
        const step = (now: number) => {
          if (unmounted || runId !== activeRunId) {
            activeRaf = null;
            resolve(false);
            return;
          }
          const progress = Math.min(1, (now - startTime) / VERTICAL_SCROLL_DURATION_MS);
          const eased = easeInOutCubic(progress);
          window.scrollTo({top: startY + delta * eased, behavior: 'auto'});

          if (progress < 1) {
            activeRaf = window.requestAnimationFrame(step);
          } else {
            activeRaf = null;
            resolve(true);
          }
        };

        activeRaf = window.requestAnimationFrame(step);
      });

    const animateHorizontalScrollTo = (
      container: HTMLElement,
      targetLeft: number,
      runId: number,
    ): Promise<boolean> =>
      new Promise((resolve) => {
        const startLeft = container.scrollLeft;
        const delta = targetLeft - startLeft;
        if (Math.abs(delta) < 6) {
          resolve(!unmounted && runId === activeRunId);
          return;
        }

        const previousSnap = container.style.scrollSnapType;
        const restore = () => {
          container.style.scrollSnapType = previousSnap;
        };
        activeSnapRestore = restore;
        container.style.scrollSnapType = 'none';

        const startTime = performance.now();
        const step = (now: number) => {
          if (unmounted || runId !== activeRunId) {
            restore();
            if (activeSnapRestore === restore) activeSnapRestore = null;
            activeRaf = null;
            resolve(false);
            return;
          }
          const progress = Math.min(1, (now - startTime) / HORIZONTAL_SCROLL_DURATION_MS);
          const eased = easeInOutCubic(progress);
          container.scrollLeft = startLeft + delta * eased;

          if (progress < 1) {
            activeRaf = window.requestAnimationFrame(step);
          } else {
            restore();
            if (activeSnapRestore === restore) activeSnapRestore = null;
            activeRaf = null;
            resolve(true);
          }
        };

        activeRaf = window.requestAnimationFrame(step);
      });

    const runCarousel = async (container: HTMLElement, runId: number): Promise<boolean> => {
      const offsets = getCardSnapOffsets(container);
      if (offsets.length === 0) {
        return waitMs(3800, runId);
      }

      const nextIdx = offsets.findIndex((offset) => offset > container.scrollLeft + 28);
      if (nextIdx === -1) {
        return waitMs(1600, runId);
      }

      // Initial pause before gliding horizontally
      if (!(await waitMs(1400, runId))) return false;

      for (let i = nextIdx; i < offsets.length; i++) {
        if (!(await animateHorizontalScrollTo(container, offsets[i], runId))) return false;
        const hold = i === offsets.length - 1 ? 1700 : 1800;
        if (!(await waitMs(hold, runId))) return false;
      }

      return true;
    };

    const startSequence = async (startIdx: number) => {
      if (unmounted || isBlockingInteractionActive()) return;
      clearPending();
      const runId = activeRunId;

      for (let i = startIdx; i < SECTION_ORDER.length; i++) {
        if (unmounted || runId !== activeRunId || isBlockingInteractionActive()) return;

        const id = SECTION_ORDER[i];
        const el = document.getElementById(id);
        if (!el) continue;

        if (i !== startIdx || Math.abs(el.getBoundingClientRect().top) > 120) {
          const targetY = el.getBoundingClientRect().top + window.scrollY;
          if (!(await animateVerticalScrollTo(targetY, runId))) return;
        }

        if (isBlockingInteractionActive()) {
          clearPending();
          return;
        }

        if (id === 'scroll') {
          onArriveScrollRef.current();
        }

        if (id === 'pre-wedding') {
          const carousel = document.getElementById('gallery-carousel');
          if (carousel && carousel.scrollWidth - carousel.clientWidth > 12) {
            if (!(await runCarousel(carousel, runId))) return;
          } else {
            if (!(await waitMs(3800, runId))) return;
          }
          continue;
        }

        const dwell = DWELL_MS[id];
        if (dwell <= 0) return;
        if (!(await waitMs(dwell, runId))) return;
      }
    };

    const scheduleResume = () => {
      if (resumeTimer !== null) {
        window.clearTimeout(resumeTimer);
      }
      resumeTimer = window.setTimeout(() => {
        resumeTimer = null;
        if (unmounted || isBlockingInteractionActive()) {
          scheduleResume();
          return;
        }
        const currentIdx = findCurrentSectionIndex();
        if (currentIdx < SECTION_ORDER.length - 1 || SECTION_ORDER[currentIdx] === 'pre-wedding') {
          void startSequence(currentIdx);
        }
      }, IDLE_RESUME_MS);
    };

    const onUserInteraction = () => {
      clearPending();
      scheduleResume();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (NAV_KEYS.has(e.key)) {
        onUserInteraction();
      }
    };

    window.addEventListener('wheel', onUserInteraction, {passive: true});
    window.addEventListener('touchstart', onUserInteraction, {passive: true});
    window.addEventListener('pointerdown', onUserInteraction, {passive: true});
    window.addEventListener('keydown', onKeyDown, {passive: true});

    const carouselEl = document.getElementById('gallery-carousel');
    carouselEl?.addEventListener('touchstart', onUserInteraction, {passive: true});

    // Kick off guided scroll experience from the top section
    void startSequence(0);

    return () => {
      unmounted = true;
      clearPending();
      if (resumeTimer !== null) {
        window.clearTimeout(resumeTimer);
      }
      window.removeEventListener('wheel', onUserInteraction);
      window.removeEventListener('touchstart', onUserInteraction);
      window.removeEventListener('pointerdown', onUserInteraction);
      window.removeEventListener('keydown', onKeyDown);
      carouselEl?.removeEventListener('touchstart', onUserInteraction);
    };
  }, []);
}
