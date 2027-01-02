import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ROUNDS_META } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import type { AppRoute, RoundMeta } from '../../types/app';

interface Point {
  x: number;
  y: number;
}

interface OrbArc {
  d: string;
  index: number;
}

interface RoadmapGeometry {
  width: number;
  height: number;
  /** Single C1-tangent continuous S-curve path hugging Orb 1 -> Bridge -> Orb 2 -> Bridge -> Orb 3 -> Bridge -> Orb 4 */
  continuousPath: string;
  /** Individual rim arcs (used for mobile & menu where connector bridges are hidden) */
  relayArcs: OrbArc[];
  /** Signature to avoid redundant state updates */
  key: string;
}

interface RoadmapTimelineProps {
  /** 'page' shows English title + Vietnamese meaning; 'menu' is compact for mobile drawer with English title only */
  variant?: 'page' | 'menu';
  /** Controls ignition sequence when used inside mobile drawer */
  active?: boolean;
  /** Optional navigation interceptor (e.g. close mobile menu drawer on click) */
  onSelectRound?: (route: AppRoute) => void;
}

const TWO_PI = Math.PI * 2;

const ptOnCircle = (c: Point, r: number, angle: number): Point => ({
  x: c.x + r * Math.cos(angle),
  y: c.y + r * Math.sin(angle),
});

const fmt = (n: number) => n.toFixed(2);

/** Compute positive angular sweep delta in [0, 2π] and return SVG large-arc flag */
const getLargeArcFlag = (from: number, to: number, sweepCW: boolean): 0 | 1 => {
  const delta = sweepCW
    ? (((to - from) % TWO_PI) + TWO_PI) % TWO_PI
    : (((from - to) % TWO_PI) + TWO_PI) % TWO_PI;
  return delta > Math.PI ? 1 : 0;
};

/** Build a C1-smooth continuous belt-drive S-curve across all zigzag orbs + alternating relay arcs */
const buildRoadmapGeometry = (
  centers: Point[],
  radius: number,
  width: number,
  height: number
): RoadmapGeometry => {
  const count = centers.length;
  const r = Math.max(8, radius - 0.75);
  const entryAngles = new Array<number>(count).fill(0);
  const exitAngles = new Array<number>(count).fill(0);

  for (let i = 0; i < count - 1; i++) {
    const a = centers[i];
    const b = centers[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    const theta = Math.atan2(dy, dx);
    const isEven = i % 2 === 0; // Left orb sweeps CCW (0), Right orb sweeps CW (1)

    if (dist > 2 * r + 2) {
      const beta = Math.acos((2 * r) / dist);
      // Internal bitangent: tangent to BOTH circles with 0° kink
      exitAngles[i] = isEven ? theta + beta : theta - beta;
      entryAngles[i + 1] = exitAngles[i] + Math.PI;
    } else {
      exitAngles[i] = theta;
      entryAngles[i + 1] = theta + Math.PI;
    }
  }

  // Graceful open start on Orb 1 (right-side rim sweeping CCW over top → left → bottom)
  entryAngles[0] = 0.22;
  // Graceful finish on last Orb (wrapping CW over right → bottom → inner-left)
  exitAngles[count - 1] = (count - 1) % 2 === 1 ? Math.PI * 0.92 : Math.PI * 0.08;

  const pathParts: string[] = [];
  const relayArcs: OrbArc[] = [];

  for (let i = 0; i < count; i++) {
    const c = centers[i];
    const sweepCW = i % 2 === 1;
    const sweepFlag = sweepCW ? 1 : 0;
    const startA = entryAngles[i];
    const endA = exitAngles[i];
    const startPt = ptOnCircle(c, r, startA);
    const endPt = ptOnCircle(c, r, endA);
    const largeArc = getLargeArcFlag(startA, endA, sweepCW);

    if (i === 0) {
      pathParts.push(`M ${fmt(startPt.x)} ${fmt(startPt.y)}`);
    } else {
      pathParts.push(`L ${fmt(startPt.x)} ${fmt(startPt.y)}`);
    }

    const arcSegment = `A ${fmt(r)} ${fmt(r)} 0 ${largeArc} ${sweepFlag} ${fmt(endPt.x)} ${fmt(endPt.y)}`;
    pathParts.push(arcSegment);

    relayArcs.push({
      index: i,
      d: `M ${fmt(startPt.x)} ${fmt(startPt.y)} ${arcSegment}`,
    });
  }

  const key = `${Math.round(width)}x${Math.round(height)}:${Math.round(r)}:${centers
    .map((c) => `${Math.round(c.x)},${Math.round(c.y)}`)
    .join('|')}`;

  return {
    width,
    height,
    continuousPath: pathParts.join(' '),
    relayArcs,
    key,
  };
};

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
  const [geometry, setGeometry] = useState<RoadmapGeometry | null>(null);
  const [isLit, setIsLit] = useState<boolean>(false);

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

  const measureGeometry = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    if (containerRect.width === 0 || containerRect.height === 0) return;

    const centers: Point[] = [];
    let unscaledRadius = 0;

    for (let i = 0; i < ROUNDS_META.length; i++) {
      const node = nodeRefs.current[i];
      if (!node) return;
      const rect = node.getBoundingClientRect();
      // Center stays accurate under center-origin scale transform; offsetWidth gives exact final unscaled diameter
      centers.push({
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top + rect.height / 2,
      });
      if (i === 0) {
        unscaledRadius = (node.offsetWidth || rect.width) / 2;
      }
    }

    if (unscaledRadius <= 0) return;

    const next = buildRoadmapGeometry(
      centers,
      unscaledRadius,
      containerRect.width,
      containerRect.height
    );

    setGeometry((prev) => (prev?.key === next.key ? prev : next));
  }, []);

  useLayoutEffect(() => {
    measureGeometry();
    const container = containerRef.current;
    if (!container) return;

    const rafId = window.requestAnimationFrame(measureGeometry);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureGeometry) : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', measureGeometry);

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(measureGeometry).catch(() => {});
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measureGeometry);
    };
  }, [measureGeometry]);

  // Menu variant: wait until drawer visibly slides in, then ignite 1 -> 4 crisply
  useEffect(() => {
    if (!isMenu) return;

    if (!active) {
      setIsLit(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsLit(true);
      measureGeometry();
    }, 180);

    return () => window.clearTimeout(timer);
  }, [active, isMenu, measureGeometry]);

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

  const stepDelayMs = isMenu ? 120 : 260;
  const cardOffsetDelayMs = isMenu ? 65 : 110;
  const svgGradId = isMenu ? 'tys2-roadmap-stream-grad-menu' : 'tys2-roadmap-stream-grad-page';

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
        isMenu ? 'tys2-roadmap-stage-menu px-1.5 py-2' : 'max-w-[1140px] px-1.5 py-2 md:px-3 md:py-3'
      }`}
    >
      {/* Desktop/Tablet: single continuous C1-tangent rail base (behind orbs/cards) */}
      {!isMenu && geometry && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
        >
          <defs>
            <linearGradient id={svgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(217, 247, 233, 0.96)" />
              <stop offset="50%" stopColor="rgba(112, 242, 243, 0.95)" />
              <stop offset="100%" stopColor="rgba(111, 231, 201, 0.96)" />
            </linearGradient>
          </defs>

          <path
            d={geometry.continuousPath}
            fill="none"
            stroke="rgba(150, 213, 204, 0.16)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={geometry.continuousPath}
            fill="none"
            pathLength={100}
            stroke={`url(#${svgGradId})`}
            strokeWidth={2.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={100}
            strokeDashoffset={isLit ? 0 : 100}
            className="tys2-roadmap-continuous-base"
          />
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

      {/* Behind-the-disc blurred backlight spill (Desktop/Tablet continuous C1 circuit) */}
      {!isMenu && geometry && isLit && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          className="tys2-roadmap-backlight-svg pointer-events-none absolute inset-0 z-[5] hidden h-full w-full md:block"
        >
          <path
            d={geometry.continuousPath}
            fill="none"
            pathLength={100}
            stroke="rgba(112, 242, 243, 0.68)"
            strokeWidth={28}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="tys2-roadmap-comet tys2-roadmap-comet-spill"
          />
          <path
            d={geometry.continuousPath}
            fill="none"
            pathLength={100}
            stroke="rgba(225, 255, 248, 0.88)"
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="tys2-roadmap-comet tys2-roadmap-comet-bloom"
          />
        </svg>
      )}

      {/* Behind-the-disc blurred backlight spill (Mobile & Menu sequential relay) */}
      {geometry && isLit && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          className={`tys2-roadmap-backlight-svg pointer-events-none absolute inset-0 z-[5] h-full w-full ${
            isMenu ? 'block' : 'block md:hidden'
          }`}
        >
          {geometry.relayArcs.map((arc) => (
            <g key={`spill-${arc.index}`}>
              <path
                d={arc.d}
                fill="none"
                pathLength={100}
                stroke="rgba(112, 242, 243, 0.68)"
                strokeWidth={isMenu ? 15 : 19}
                strokeLinecap="round"
                className={`tys2-roadmap-relay tys2-roadmap-relay-spill tys2-relay-step-${arc.index}`}
              />
              <path
                d={arc.d}
                fill="none"
                pathLength={100}
                stroke="rgba(225, 255, 248, 0.88)"
                strokeWidth={isMenu ? 8 : 10}
                strokeLinecap="round"
                className={`tys2-roadmap-relay tys2-roadmap-relay-bloom tys2-relay-step-${arc.index}`}
              />
            </g>
          ))}
        </svg>
      )}

      {/* Crisp luminous rim crescent hugging the exact outer edge of each disc (Desktop/Tablet) */}
      {!isMenu && geometry && isLit && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          className="tys2-roadmap-rim-svg pointer-events-none absolute inset-0 z-30 hidden h-full w-full md:block"
        >
          <path
            d={geometry.continuousPath}
            fill="none"
            pathLength={100}
            stroke="rgba(112, 242, 243, 0.72)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="tys2-roadmap-comet tys2-roadmap-comet-mid"
          />
          <path
            d={geometry.continuousPath}
            fill="none"
            pathLength={100}
            stroke="rgba(244, 255, 253, 0.98)"
            strokeWidth={2.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="tys2-roadmap-comet tys2-roadmap-comet-core"
          />
        </svg>
      )}

      {/* Crisp luminous rim crescent hugging the exact outer edge of each disc (Mobile & Menu) */}
      {geometry && isLit && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          className={`tys2-roadmap-rim-svg pointer-events-none absolute inset-0 z-30 h-full w-full ${
            isMenu ? 'block' : 'block md:hidden'
          }`}
        >
          {geometry.relayArcs.map((arc) => (
            <g key={`rim-${arc.index}`}>
              <path
                d={arc.d}
                fill="none"
                pathLength={100}
                stroke="rgba(112, 242, 243, 0.72)"
                strokeWidth={isMenu ? 3.8 : 4.6}
                strokeLinecap="round"
                className={`tys2-roadmap-relay tys2-roadmap-relay-mid tys2-relay-step-${arc.index}`}
              />
              <path
                d={arc.d}
                fill="none"
                pathLength={100}
                stroke="rgba(244, 255, 253, 0.98)"
                strokeWidth={isMenu ? 2 : 2.3}
                strokeLinecap="round"
                className={`tys2-roadmap-relay tys2-roadmap-relay-core tys2-relay-step-${arc.index}`}
              />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

