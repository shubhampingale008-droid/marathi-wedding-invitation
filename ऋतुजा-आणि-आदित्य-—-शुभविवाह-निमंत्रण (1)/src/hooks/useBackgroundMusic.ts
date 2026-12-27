import {type RefObject, useCallback, useEffect, useRef, useState} from 'react';

const TARGET_VOLUME = 0.55;
const FADE_DURATION_MS = 1100;

export function useBackgroundMusic(audioRef: RefObject<HTMLAudioElement | null>) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const userMutedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const fadeFallbackRef = useRef<number | null>(null);

  const safeSetVolume = useCallback((el: HTMLAudioElement, value: number) => {
    try {
      el.volume = Math.max(0, Math.min(1, value));
    } catch {
      // iOS Safari exposes read-only audio.volume; ignore safely
    }
  }, []);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (fadeFallbackRef.current !== null) {
      window.clearTimeout(fadeFallbackRef.current);
      fadeFallbackRef.current = null;
    }
  }, []);

  const fadeToVolume = useCallback(
    (el: HTMLAudioElement, target: number) => {
      clearFade();
      let start = TARGET_VOLUME;
      try {
        start = el.volume;
      } catch {
        return;
      }

      const steps = 16;
      const stepMs = Math.max(25, Math.round(FADE_DURATION_MS / steps));
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const ratio = Math.min(1, currentStep / steps);
        safeSetVolume(el, start + (target - start) * ratio);
        if (currentStep >= steps) {
          clearFade();
        }
      }, stepMs);

      // Safety fallback so volume never gets stuck low in throttled tabs
      fadeFallbackRef.current = window.setTimeout(() => {
        safeSetVolume(el, target);
        clearFade();
      }, FADE_DURATION_MS + 450);
    },
    [clearFade, safeSetVolume],
  );

  const attemptPlay = useCallback(
    async (options?: {force?: boolean}) => {
      const el = audioRef.current;
      if (!el) return false;
      if (userMutedRef.current && !options?.force) return false;

      try {
        safeSetVolume(el, 0.08);
        await el.play();
        isPlayingRef.current = true;
        setIsPlaying(true);
        fadeToVolume(el, TARGET_VOLUME);
        return true;
      } catch {
        isPlayingRef.current = false;
        setIsPlaying(false);
        return false;
      }
    },
    [audioRef, fadeToVolume, safeSetVolume],
  );

  const toggleMusic = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;

    if (isPlayingRef.current && !el.paused) {
      clearFade();
      el.pause();
      userMutedRef.current = true;
      isPlayingRef.current = false;
      setUserMuted(true);
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      setUserMuted(false);
      void attemptPlay({force: true});
    }
  }, [attemptPlay, audioRef, clearFade]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const handlePlay = () => {
      isPlayingRef.current = true;
      setIsPlaying(true);
    };
    const handlePause = () => {
      isPlayingRef.current = false;
      setIsPlaying(false);
    };

    el.addEventListener('play', handlePlay);
    el.addEventListener('pause', handlePause);

    // Attempt autoplay on initial load
    void attemptPlay();

    // Unlock on first real user gesture (capture phase), ignoring MusicToggle button clicks
    const onFirstGesture = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-music-control="true"]')) {
        return;
      }
      if (userMutedRef.current || isPlayingRef.current) {
        return;
      }
      void attemptPlay();
    };

    const events: Array<keyof WindowEventMap> = ['click', 'touchend', 'pointerup', 'keydown'];
    events.forEach((evt) => window.addEventListener(evt, onFirstGesture, {capture: true, passive: true}));

    return () => {
      clearFade();
      el.removeEventListener('play', handlePlay);
      el.removeEventListener('pause', handlePause);
      events.forEach((evt) => window.removeEventListener(evt, onFirstGesture, {capture: true}));
    };
  }, [attemptPlay, audioRef, clearFade]);

  return {
    isPlaying,
    userMuted,
    toggleMusic,
    attemptPlay,
  };
}
