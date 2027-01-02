import { useEffect, useState, type RefObject } from 'react';

interface UseSectionInViewOptions {
  /** Margin around the viewport to start animations slightly before entering */
  rootMargin?: string;
  /** Intersection threshold (default 0.01) */
  threshold?: number;
  /** Initial value before observer resolves */
  initialInView?: boolean;
}

/**
 * Lightweight IntersectionObserver hook used to pause off-screen animations
 * so desktop only runs visual effects for the section currently in view.
 */
export function useSectionInView(
  ref: RefObject<HTMLElement | null>,
  {
    rootMargin = '80px 0px',
    threshold = 0.01,
    initialInView = true,
  }: UseSectionInViewOptions = {}
): boolean {
  const [inView, setInView] = useState<boolean>(initialInView);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return inView;
}
