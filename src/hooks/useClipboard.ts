"use client";

import { useState, useCallback, useRef, useEffect } from "react";

export interface UseClipboardOptions {
  timeout?: number;
  enableConfetti?: boolean;
}

export interface UseClipboardReturn {
  copied: boolean;
  error: boolean;
  copy: (text: string) => Promise<boolean>;
}

function legacyCopyText(text: string): boolean {
  if (typeof document === "undefined") return false;
  const previousActive = document.activeElement as HTMLElement | null;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
    previousActive?.focus({ preventScroll: true });
  }
}

/**
 * Single Responsibility Hook: Manages clipboard copying with legacy fallback,
 * error/copied feedback state, and lazy-loaded confetti feedback.
 */
export function useClipboard(options: UseClipboardOptions = {}): UseClipboardReturn {
  const { timeout = 2000, enableConfetti = true } = options;
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef<boolean>(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const scheduleReset = useCallback(() => {
    if (!isMountedRef.current) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (!isMountedRef.current) return;
      setCopied(false);
      setError(false);
      timeoutRef.current = null;
    }, timeout);
  }, [timeout]);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      if (typeof window === "undefined") {
        return false;
      }

      let success = false;

      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          success = true;
        } else {
          success = legacyCopyText(text);
        }
      } catch {
        success = legacyCopyText(text);
      }

      if (!isMountedRef.current) {
        return success;
      }

      if (!success) {
        setCopied(false);
        setError(true);
        scheduleReset();
        return false;
      }

      setError(false);
      setCopied(true);
      scheduleReset();

      if (enableConfetti) {
        try {
          const [{ default: confetti }, { getSeasonalPaletteById, resolveClientSeasonalTheme }] =
            await Promise.all([
              import("canvas-confetti"),
              import("@/config/seasonal"),
            ]);
          confetti({
            particleCount: 28,
            spread: 60,
            origin: { y: 0.85 },
            colors: getSeasonalPaletteById(resolveClientSeasonalTheme()).confettiColors,
            ticks: 120,
            disableForReducedMotion: true,
          });
        } catch {
          // Graceful fallback if canvas is unsupported
        }
      }

      return true;
    },
    [enableConfetti, scheduleReset]
  );

  return { copied, error, copy };
}
