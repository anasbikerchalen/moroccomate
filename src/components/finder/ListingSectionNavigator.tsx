import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../utils/cn';
import {
  computeActiveSectionId,
  filterAvailableNavItems,
  type ListingNavSection,
} from './listingNavUtils';
import logoImg from '../../assets/images/logo.png';
import { playTactileSound, prefersReducedMotion } from '../../utils/playfulFeedback';

export interface ListingNavigatorItem extends ListingNavSection {
  icon: React.ReactNode;
}

interface ListingSectionNavigatorProps {
  items: ListingNavigatorItem[];
  /** Optional externally triggered active ID (e.g., when clicking an in-page tab button) */
  activeSectionOverride?: string;
  className?: string;
}

export const ListingSectionNavigator: React.FC<ListingSectionNavigatorProps> = ({
  items,
  activeSectionOverride,
  className,
}) => {
  const visibleItems = useMemo(() => filterAvailableNavItems(items), [items]);
  const visibleItemsRef = useRef(visibleItems);
  visibleItemsRef.current = visibleItems;

  const visibleItemsSignature = useMemo(
    () =>
      visibleItems
        .map(
          (item) =>
            `${item.id}:${item.targetId}:${item.fallbackTargetId || ''}:${item.isSideColumnDesktop ? '1' : '0'}`
        )
        .join('|'),
    [visibleItems]
  );

  const [activeId, setActiveId] = useState<string>(() => visibleItems[0]?.id || '');
  const [stickyTopPx, setStickyTopPx] = useState<number>(0);
  const [isStuck, setIsStuck] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [camelHop, setCamelHop] = useState<boolean>(false);

  const navRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const scrollLockUntilRef = useRef<number>(0);

  // Keep activeId synced when available section IDs change
  useEffect(() => {
    const currentItems = visibleItemsRef.current;
    if (currentItems.length === 0) return;
    setActiveId((prev) =>
      currentItems.some((item) => item.id === prev) ? prev : currentItems[0].id
    );
  }, [visibleItemsSignature]);

  // Sync activeId when an external tab button explicitly switches sections
  useEffect(() => {
    if (!activeSectionOverride) return;
    const currentItems = visibleItemsRef.current;
    if (currentItems.some((item) => item.id === activeSectionOverride)) {
      setActiveId((prev) => (prev === activeSectionOverride ? prev : activeSectionOverride));
    }
  }, [activeSectionOverride, visibleItemsSignature]);

  // Measure enclosing sticky <header> height so the navigator sticks directly beneath it
  useEffect(() => {
    const updateStickyTop = () => {
      const header = document.querySelector('header');
      if (!header) {
        setStickyTopPx((prev) => (prev === 0 ? prev : 0));
        return;
      }
      const pos = window.getComputedStyle(header).position;
      const nextTop =
        pos === 'sticky' || pos === 'fixed'
          ? Math.round(header.getBoundingClientRect().height)
          : 0;
      setStickyTopPx((prev) => (prev === nextTop ? prev : nextTop));
    };

    updateStickyTop();

    const header = document.querySelector('header');
    let resizeObserver: ResizeObserver | null = null;
    if (header && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateStickyTop);
      resizeObserver.observe(header);
    }
    window.addEventListener('resize', updateStickyTop, { passive: true });
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateStickyTop);
    };
  }, []);

  // Scroll-spy, stuck visual shadow & Camel Trail scroll progress tracking
  const syncScrollSpy = useCallback(() => {
    const navEl = navRef.current;
    if (navEl) {
      const navRect = navEl.getBoundingClientRect();
      const nextStuck = navRect.top <= stickyTopPx + 2;
      setIsStuck((prev) => (prev === nextStuck ? prev : nextStuck));
    }

    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    setScrollProgress((prev) => (Math.abs(prev - pct) < 0.001 ? prev : pct));

    if (Date.now() < scrollLockUntilRef.current) return;

    const navHeight = navEl?.getBoundingClientRect().height || 56;
    const threshold = stickyTopPx + navHeight + 36;

    const isDesktop = window.innerWidth >= 1024;
    const mountedPositions = visibleItemsRef.current
      .map((item) => {
        if (isDesktop && item.isSideColumnDesktop) return null;
        const el = document.getElementById(item.targetId);
        if (!el) return null;
        return { id: item.id, top: el.getBoundingClientRect().top };
      })
      .filter((entry): entry is { id: string; top: number } => entry !== null);

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28;

    const nextActive = computeActiveSectionId(mountedPositions, threshold, atBottom);
    if (nextActive) {
      setActiveId((prev) => (prev === nextActive ? prev : nextActive));
    }
  }, [stickyTopPx]);

  useEffect(() => {
    if (visibleItemsRef.current.length === 0) return;

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncScrollSpy();
      });
    };

    syncScrollSpy();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [visibleItemsSignature, syncScrollSpy]);

  // Smoothly keep the active pill centered horizontally inside narrow mobile tracks
  useEffect(() => {
    const track = trackRef.current;
    const btn = buttonRefs.current[activeId];
    if (!track || !btn || track.scrollWidth <= track.clientWidth) return;

    const targetLeft = btn.offsetLeft - track.clientWidth / 2 + btn.clientWidth / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeId]);

  if (visibleItems.length < 2) {
    return null;
  }

  const reduceMotion = prefersReducedMotion();

  const handleSelectItem = (item: ListingNavigatorItem) => {
    setActiveId(item.id);
    scrollLockUntilRef.current = Date.now() + 750;
    playTactileSound('tick');

    if (!reduceMotion) {
      setCamelHop(true);
      window.setTimeout(() => setCamelHop(false), 380);
    }

    const performScroll = () => {
      const targetEl =
        document.getElementById(item.targetId) ||
        (item.fallbackTargetId ? document.getElementById(item.fallbackTargetId) : null);
      if (!targetEl) return;

      const navHeight = navRef.current?.getBoundingClientRect().height || 56;
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - stickyTopPx - navHeight - 16;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    };

    if (item.onBeforeScroll) {
      item.onBeforeScroll();
      // Wait for conditional tab content to mount before measuring target top
      window.setTimeout(() => {
        window.requestAnimationFrame(performScroll);
      }, 60);
    } else {
      performScroll();
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Section navigator"
      style={{ top: `${stickyTopPx}px` }}
      className={cn(
        'sticky z-[15] w-full border-b border-[#E6DCCB] bg-[#FFFDF9]/94 backdrop-blur-md transition-shadow duration-200',
        isStuck && 'shadow-[0_8px_24px_-12px_rgba(31,36,29,0.12)]',
        className
      )}
      data-testid="listing-section-navigator"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        <div
          ref={trackRef}
          role="tablist"
          aria-label="Jump to listing section"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-1"
        >
          {visibleItems.map((item) => {
            const isActive = activeId === item.id;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  buttonRefs.current[item.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={item.targetId}
                onClick={() => handleSelectItem(item)}
                className={cn(
                  'relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold leading-none whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6D3B]',
                  isActive
                    ? 'text-[#1F241D]'
                    : 'text-[#615B52] hover:text-[#1F241D] hover:bg-[#FAF7F2]'
                )}
              >
                <span
                  className={cn(
                    'shrink-0 transition-colors',
                    isActive ? 'text-[#5E6D3B]' : 'text-[#7A6F62]'
                  )}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-full bg-[#5E6D3B]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Camel Trail Scroll Progress Track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-[#EFE7DA] overflow-visible"
      >
        <div
          className="h-full bg-gradient-to-r from-[#5E6D3B] via-[#C9A84C] to-[#B77431] origin-left rtl:origin-right will-change-transform"
          style={{
            transform: `scaleX(${Math.max(0.02, scrollProgress)})`,
          }}
        />
        {isStuck && !reduceMotion && (
          <motion.div
            animate={camelHop ? { y: [-2, -9, -2] } : { y: 0 }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
            style={{
              insetInlineStart: `calc(${Math.min(97, Math.max(2, scrollProgress * 100))}% - 10px)`,
            }}
            className="hidden sm:flex absolute -top-[14px] w-5 h-5 rounded-full bg-[#FFFDF9] border border-[#C9A84C] shadow-xs items-center justify-center transition-[inset-inline-start] duration-75"
          >
            <img
              src={logoImg}
              alt=""
              className="w-3.5 h-3.5 object-contain select-none"
            />
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default ListingSectionNavigator;
