import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ROUNDS_META } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import type { AppRoute, RoundMeta } from '../../types/app';

interface Point {
  x: number;
  y: number;
}

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  length: number;
}

interface RoadmapTimelineProps {
  /** 'page' shows English title + Vietnamese meaning; 'menu' is compact for mobile drawer with English title only */
  variant?: 'page' | 'menu';
  /** Controls ignition sequence when used inside mobile drawer */
  active?: boolean;
  /** Optional navigation interceptor (e.g. close mobile menu drawer on click) */
  onSelectRound?: (route: AppRoute) => void;
}

const renderRoundTitle = (round: RoundMeta) => {
  if (round.id === 'r1') {
    return (
      <>
        <span className="whitespace-nowrap">CV Application</span>{' '}
        <span className="whitespace-nowrap">&amp; Aptitude Test</span>
      </>
    );
  }
  return round.title;
};

export const RoadmapTimeline: React.FC<RoadmapTimelineProps> = ({
  variant = 'page',
  active = true,
  onSelectRound,
}) => {
  const isMenu = variant === 'menu';
  const { route, navigate } = useAppState();
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [segments, setSegments] = useState<Segment[]>([]);
  const [isLit, setIsLit] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return isMenu ? reduced && active : reduced;
  });

  const handleSelect = (
    target: AppRoute,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    if (onSelectRound) {
      onSelectRound(target);
      return;
    }
    navigate(target);
  };

  const measureConnectors = useCallback(() => {
    if (isMenu) return;
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    if (containerRect.width === 0 || containerRect.height === 0) return;
    const centers: Point[] = [];

    for (let i = 0; i < ROUNDS_META.length; i++) {
      const node = nodeRefs.current[i];
      if (!node) return;
      const rect = node.getBoundingClientRect();
      centers.push({
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top + rect.height / 2,
      });
    }

    const nextSegments: Segment[] = [];
    for (let i = 0; i < centers.length - 1; i++) {
      const a = centers[i];
      const b = centers[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      nextSegments.push({
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y,
        length: Math.hypot(dx, dy),
      });
    }

    setSegments((prev) => {
      if (
        prev.length === nextSegments.length &&
        prev.every(
          (s, idx) =>
            Math.abs(s.x1 - nextSegments[idx].x1) < 0.5 &&
            Math.abs(s.y1 - nextSegments[idx].y1) < 0.5 &&
            Math.abs(s.x2 - nextSegments[idx].x2) < 0.5 &&
            Math.abs(s.y2 - nextSegments[idx].y2) < 0.5
        )
      ) {
        return prev;
      }
      return nextSegments;
    });
  }, [isMenu]);

  useLayoutEffect(() => {
    if (isMenu) return;
    measureConnectors();
    const container = containerRef.current;
    if (!container) return;

    const rafId = window.requestAnimationFrame(measureConnectors);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureConnectors) : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', measureConnectors);

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(measureConnectors).catch(() => {});
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measureConnectors);
    };
  }, [isMenu, measureConnectors]);

  // Menu variant: wait until drawer visibly slides in, then ignite 1 -> 4 crisply
  useEffect(() => {
    if (!isMenu) return;
    const reduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (!active) {
      setIsLit(false);
      return;
    }

    if (reduced) {
      setIsLit(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsLit(true);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [active, isMenu]);

  // Page variant: ignite sequentially 1 -> 4 once scrolled into view
  useEffect(() => {
    if (isMenu || isLit) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsLit(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -10px 0px' }
    );

    observer.observe(el);

    // Safety fallback so roadmap is never stuck hidden if observer misses in nested iframes
    const fallbackTimer = window.setTimeout(() => {
      setIsLit(true);
      observer.disconnect();
    }, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [isLit, isMenu]);

  const stepDelayMs = isMenu ? 120 : 280;
  const cardOffsetDelayMs = isMenu ? 65 : 110;
  const lineOffsetDelayMs = 180;

  const renderCard = (round: RoundMeta, isLeft: boolean, cardDelayMs: number) => {
    const isActive = isMenu && route === round.route;

    return (
      <div
        data-lit={isLit ? 'true' : 'false'}
        style={{
          transitionDelay: isLit ? `${cardDelayMs}ms` : '0ms',
        }}
        className={`tys2-hug-card-shell pointer-events-auto relative z-10 group min-w-0 flex-1 ${
          isLeft ? 'tys2-hug-shell-left' : 'tys2-hug-shell-right'
        }`}
      >
        <button
          type="button"
          onClick={(e) => handleSelect(round.route, e)}
          data-side={isLeft ? 'left' : 'right'}
          data-active={isActive ? 'true' : 'false'}
          className={`tys2-timeline-card tys2-hug-card flex h-full w-full cursor-pointer touch-manipulation flex-col justify-center ${
            isMenu
              ? isLeft
                ? 'min-h-[60px] rounded-l-[var(--radius-card)] rounded-r-none border-r-0 py-2.5 pl-3.5 pr-[30px] text-right'
                : 'min-h-[60px] rounded-r-[var(--radius-card)] rounded-l-none border-l-0 py-2.5 pr-3.5 pl-[30px] text-left'
              : isLeft
              ? 'min-h-[82px] md:min-h-[96px] lg:min-h-[108px] xl:min-h-[118px] rounded-l-[var(--radius-card)] rounded-r-none border-r-0 py-3 pl-4 pr-[38px] text-right md:pl-5 md:pr-[42px] lg:py-3.5 lg:pl-6 lg:pr-[46px] xl:py-4 xl:pl-7 xl:pr-[50px]'
              : 'min-h-[82px] md:min-h-[96px] lg:min-h-[108px] xl:min-h-[118px] rounded-r-[var(--radius-card)] rounded-l-none border-l-0 py-3 pr-4 pl-[38px] text-left md:pr-5 md:pl-[42px] lg:py-3.5 lg:pr-6 lg:pl-[46px] xl:py-4 xl:pr-7 xl:pl-[50px]'
          }`}
        >
          <span
            className={`relative z-[3] block w-full font-display font-extrabold leading-[1.16] tracking-tight text-[#071936] ${
              isLeft ? 'text-right' : 'text-left'
            } ${
              isMenu
                ? 'text-[15px]'
                : 'text-[16.5px] min-[400px]:text-[17.5px] sm:text-[18.5px] md:text-[18.5px] lg:text-[21.5px] xl:text-[24px]'
            }`}
          >
            {renderRoundTitle(round)}
          </span>
          {!isMenu && (
            <span
              className={`relative z-[3] mt-1 block w-full text-[12px] min-[400px]:text-[12.5px] sm:text-[13.5px] lg:text-[14.5px] xl:text-[15.5px] font-medium leading-snug text-[#1b3a5c] ${
                isLeft ? 'text-right' : 'text-left'
              }`}
            >
              {round.titleVi}
            </span>
          )}
        </button>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className={`tys2-roadmap-stage relative mx-auto w-full ${
        isMenu ? 'tys2-roadmap-stage-menu' : 'max-w-[1140px]'
      }`}
    >
      {/* Desktop/Tablet diagonal luminous connectors (hidden on mobile & inside mobile menu) */}
      {!isMenu && segments.length > 0 && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible md:block"
        >
          <defs>
            <linearGradient id="tys2-roadmap-line-grad-page" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(217, 247, 233, 0.96)" />
              <stop offset="50%" stopColor="rgba(112, 242, 243, 0.94)" />
              <stop offset="100%" stopColor="rgba(111, 231, 201, 0.96)" />
            </linearGradient>
          </defs>

          {segments.map((seg, idx) => {
            const lineDelayMs = idx * stepDelayMs + lineOffsetDelayMs;
            return (
              <g key={`seg-${idx}`}>
                <line
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                  stroke="rgba(150, 213, 204, 0.16)"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
                <line
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                  stroke="url(#tys2-roadmap-line-grad-page)"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeDasharray={seg.length}
                  strokeDashoffset={isLit ? 0 : seg.length}
                  className="tys2-roadmap-diag-line"
                  style={{
                    transitionDelay: isLit ? `${lineDelayMs}ms` : '0ms',
                  }}
                />
              </g>
            );
          })}
        </svg>
      )}

      {/* Alternating Staggered Zigzag Rows with equal-width cards & large glowing number orbs */}
      <ol
        className={`relative z-10 flex flex-col ${
          isMenu ? 'gap-4' : 'gap-5 sm:gap-6 md:gap-5 lg:gap-4 xl:gap-5'
        }`}
      >
        {ROUNDS_META.map((round, index) => {
          const isLeft = index % 2 === 0;
          const displayNumber = index + 1;
          const nodeDelayMs = index * stepDelayMs;
          const cardDelayMs = nodeDelayMs + cardOffsetDelayMs;
          const isActive = isMenu && route === round.route;

          const orbButton = (
            <button
              ref={(el) => {
                nodeRefs.current[index] = el;
              }}
              type="button"
              onClick={(e) => handleSelect(round.route, e)}
              aria-label={`Vòng ${displayNumber}: ${round.title}`}
              aria-current={isActive ? 'page' : undefined}
              data-lit={isLit ? 'true' : 'false'}
              data-active={isActive ? 'true' : 'false'}
              style={{
                ['--ignite-delay' as string]: `${nodeDelayMs}ms`,
                ['--pulse-delay' as string]: `${nodeDelayMs + 560}ms`,
              }}
              className={`tys2-roadmap-orb pointer-events-auto relative z-20 flex h-[var(--node-d)] w-[var(--node-d)] shrink-0 cursor-pointer touch-manipulation items-center justify-center font-display font-extrabold leading-none tracking-[-0.03em] text-[#f4fffb] ${
                isLeft ? '-ml-[var(--hug-overlap)]' : '-mr-[var(--hug-overlap)]'
              } ${
                isMenu
                  ? 'text-[32px]'
                  : 'text-[40px] md:text-[48px] lg:text-[60px] xl:text-[68px]'
              }`}
            >
              <span className="tys2-roadmap-orb-num relative z-10">{displayNumber}</span>
            </button>
          );

          return (
            <li
              key={round.id}
              className={`relative flex w-full items-center ${
                isMenu
                  ? isLeft
                    ? 'justify-end'
                    : 'justify-start'
                  : isLeft
                  ? 'justify-end md:w-[49%] lg:w-[46%] xl:w-[44%] md:self-start'
                  : 'justify-start md:w-[49%] lg:w-[46%] xl:w-[44%] md:self-end'
              }`}
            >
              {isLeft ? (
                <>
                  {renderCard(round, true, cardDelayMs)}
                  {orbButton}
                </>
              ) : (
                <>
                  {orbButton}
                  {renderCard(round, false, cardDelayMs)}
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
};
