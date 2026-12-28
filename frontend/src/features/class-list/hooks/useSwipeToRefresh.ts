import { useEffect, useLayoutEffect, useMemo, useRef } from "react";

/** How far the list has to travel for a release to refresh. */
export const TRIGGER_OFFSET = 72;
/** Where the list rests while refreshing: the height of iOS's own control. */
export const REST_OFFSET = 60;
/** How closely the list follows the finger, matching iOS's rubber-banding. */
const RUBBER_BAND = 0.55;
/** Finger travel before a touch is read as a pull, a scroll or a swipe. */
const SLOP = 5;

const SETTLE_MS = 350;
export const SETTLE_TRANSITION = `${SETTLE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;

/** Keeps a fast refresh from flashing the spinner. */
const MIN_REFRESH_MS = 500;
/** Guards against a refresh that never settles, e.g. a network hang. */
const MAX_REFRESH_MS = 10_000;

interface Options {
  refresh: () => Promise<void>;
  /** Ignores new pulls, e.g. while a drawer covers the list. */
  disabled?: boolean;
}

const getScrollTop = () =>
  document.documentElement.scrollTop || document.body.scrollTop;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Follows the finger closely at first, then resists the further it is pulled. */
const rubberBand = (distance: number) => {
  const height = window.innerHeight;
  return height * (1 - 1 / ((distance * RUBBER_BAND) / height + 1));
};

/**
 * iOS disables swipe-to-refresh on PWAs added to the home screen, so we have to compute it ourselves.
 *
 * `swipeRef` is the area that listens for pulls, `contentRef` the content that
 * moves with the finger, and `spinnerRef` the RefreshSpinner.
 */
export const useSwipeToRefresh = ({ refresh, disabled = false }: Options) => {
  const swipeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef({ refresh, disabled });
  useLayoutEffect(() => {
    optionsRef.current = { refresh, disabled };
  });

  const requiresSwipeToRefresh = useMemo(() => {
    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      !!(navigator as any).standalone ||
      window.matchMedia("(display-mode: standalone)").matches ||
      process.env.NODE_ENV === "development"
    );
  }, []);

  useEffect(() => {
    const area = swipeRef.current;
    const content = contentRef.current;
    const spinner = spinnerRef.current;
    if (!requiresSwipeToRefresh || !area || !content || !spinner) return;

    /** Where the current touch began, or null if it can't become a pull. */
    let start: { x: number; y: number } | null = null;
    let pulling = false;
    let refreshing = false;
    let offset = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const moveTo = (nextOffset: number, animated: boolean) => {
      offset = nextOffset;
      const progress = refreshing ? 1 : Math.min(offset / TRIGGER_OFFSET, 1);
      content.style.transition = animated
        ? `transform ${SETTLE_TRANSITION}`
        : "none";
      content.style.transform = offset > 0 ? `translateY(${offset}px)` : "";
      spinner.toggleAttribute("data-settling", animated);
      spinner.style.setProperty("--pull-offset", `${offset}px`);
      spinner.style.setProperty("--pull-progress", String(progress));
    };

    const stopSpinning = () => {
      clearTimeout(settleTimer);
      spinner.removeAttribute("data-spinning");
    };

    const startRefresh = async () => {
      refreshing = true;
      spinner.setAttribute("data-spinning", "");
      moveTo(REST_OFFSET, true);
      await Promise.race([
        Promise.allSettled([
          optionsRef.current.refresh(),
          wait(MIN_REFRESH_MS),
        ]),
        wait(MAX_REFRESH_MS),
      ]);
      refreshing = false;
      moveTo(0, true);
      // Keep turning until the spinner has faded out.
      settleTimer = setTimeout(stopSpinning, SETTLE_MS);
    };

    const release = (canRefresh: boolean) => {
      start = null;
      if (!pulling) return;
      pulling = false;
      if (canRefresh && offset >= TRIGGER_OFFSET) {
        void startRefresh();
      } else {
        moveTo(0, true);
      }
    };

    const touchStart = (e: TouchEvent) => {
      // A second finger turns the gesture into something else
      release(false);
      if (e.touches.length > 1 || refreshing || optionsRef.current.disabled) {
        return;
      }
      // Only engage pull-to-refresh when the page is scrolled to the very top
      if (getScrollTop() > 0) return;
      const { clientX, clientY } = e.touches[0];
      start = { x: clientX, y: clientY };
    };

    const touchMove = (e: TouchEvent) => {
      if (!start) return;
      const dx = Math.abs(e.touches[0].clientX - start.x);
      const dy = e.touches[0].clientY - start.y;

      if (!pulling) {
        // Once the browser starts its own scroll or bounce it can't be stopped
        if (!e.cancelable) {
          start = null;
          return;
        }
        // so claim downward drags before it does.
        if (dy > dx) e.preventDefault();
        if (Math.max(dx, Math.abs(dy)) < SLOP) return;
        if (dy <= dx) {
          start = null;
          return;
        }
        pulling = true;
        stopSpinning();
      }

      if (e.cancelable) e.preventDefault();
      moveTo(rubberBand(Math.max(dy, 0)), false);
    };

    const touchEnd = () => release(true);
    const touchCancel = () => release(false);

    area.addEventListener("touchstart", touchStart, { passive: true });
    area.addEventListener("touchmove", touchMove, { passive: false });
    area.addEventListener("touchend", touchEnd, { passive: true });
    area.addEventListener("touchcancel", touchCancel, { passive: true });

    return () => {
      clearTimeout(settleTimer);
      area.removeEventListener("touchstart", touchStart);
      area.removeEventListener("touchmove", touchMove);
      area.removeEventListener("touchend", touchEnd);
      area.removeEventListener("touchcancel", touchCancel);
    };
  }, [requiresSwipeToRefresh]);

  return { swipeRef, contentRef, spinnerRef };
};
