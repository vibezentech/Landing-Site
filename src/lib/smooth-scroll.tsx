import Lenis from "lenis";
import { useReducedMotion } from "motion/react-sync";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { easeInOut } from "./math";

/** Height of the fixed header in px. Mirrors --nav-h (5rem) in index.css. */
export const navHeight = () =>
  5 * parseFloat(getComputedStyle(document.documentElement).fontSize);

/** Pass `focusId` when focus should land somewhere other than the target. */
type ScrollTo = (id: string, focusId?: string) => void;

const ScrollContext = createContext<ScrollTo>(() => {});

/** Scroll smoothly to a section by id, then move keyboard focus there. */
export const useScrollTo = () => useContext(ScrollContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Overlays (e.g. the holiday promo) can lock page scrolling while open.
  useEffect(() => {
    const onLock = (event: Event) => {
      if ((event as CustomEvent<boolean>).detail) lenisRef.current?.stop();
      else lenisRef.current?.start();
    };
    window.addEventListener("vibezen:scroll-lock", onLock);
    return () => window.removeEventListener("vibezen:scroll-lock", onLock);
  }, []);

  const scrollTo = useCallback<ScrollTo>((id, focusId = id) => {
    const target = document.getElementById(id);
    if (!target) return;

    const moveFocus = () => {
      const receiver = document.getElementById(focusId);
      if (!receiver) return;
      if (!receiver.hasAttribute("tabindex")) {
        receiver.setAttribute("tabindex", "-1");
      }
      receiver.focus({ preventScroll: true });
    };

    // Align the section's top with the top of the viewport; the fixed header
    // floats over the section's own top padding.
    const clearance =
      parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      ) || navHeight();
    const offset = clearance;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        duration: 1.5,
        easing: easeInOut,
        offset,
        onComplete: moveFocus,
      });
    } else {
      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: targetTop });
      moveFocus();
    }
  }, []);

  // Every in-page link gets the same behavior without extra wiring.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      scrollTo(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollTo]);

  return (
    <ScrollContext.Provider value={scrollTo}>{children}</ScrollContext.Provider>
  );
}
