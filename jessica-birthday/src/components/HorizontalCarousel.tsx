"use client";

import {
  useState,
  useRef,
  useCallback,
  useEffect,
  forwardRef,
  useImperativeHandle,
  type ReactNode,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: string;
  label: string;
  content: ReactNode;
}

interface HorizontalCarouselProps {
  slides: Slide[];
}

export interface CarouselHandle {
  goToSlide: (index: number) => void;
}

const SWIPE_THRESHOLD = 60;

const variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
  }),
  center: {
    x: 0,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-100%" : "100%",
  }),
};

const HorizontalCarousel = forwardRef<CarouselHandle, HorizontalCarouselProps>(
  function HorizontalCarousel({ slides }, ref) {
    const [[currentIndex, direction], setSlide] = useState([0, 0]);
    const isAnimating = useRef(false);

    // Circular index wrap
    const wrap = useCallback(
      (i: number) => ((i % slides.length) + slides.length) % slides.length,
      [slides.length]
    );

    const paginate = useCallback(
      (dir: number) => {
        if (isAnimating.current) return;
        setSlide(([prev]) => [wrap(prev + dir), dir]);
      },
      [wrap]
    );

    // Expose goToSlide via ref
    useImperativeHandle(
      ref,
      () => ({
        goToSlide(index: number) {
          if (isAnimating.current) return;
          setSlide(([prev]) => {
            if (index === prev) return [prev, 0];
            const dir = index > prev ? 1 : -1;
            return [index, dir];
          });
        },
      }),
      []
    );

    // Keyboard navigation
    useEffect(() => {
      function handleKey(e: KeyboardEvent) {
        // Don't navigate if user is typing
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          paginate(1);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          paginate(-1);
        }
      }
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }, [paginate]);

    // Mouse wheel → horizontal navigation
    useEffect(() => {
      let cooldown = false;
      function handleWheel(e: WheelEvent) {
        // Don't hijack scroll when user is interacting with form inputs
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

        const delta =
          Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (cooldown || Math.abs(delta) < 30) return;
        cooldown = true;
        setTimeout(() => (cooldown = false), 800);
        e.preventDefault();
        paginate(delta > 0 ? 1 : -1);
      }
      window.addEventListener("wheel", handleWheel, { passive: false });
      return () => window.removeEventListener("wheel", handleWheel);
    }, [paginate]);

    // Drag end handler
    function handleDragEnd(event: any, info: any) {
      const x = info.offset.x;
      if (x < -SWIPE_THRESHOLD) {
        paginate(1);
      } else if (x > SWIPE_THRESHOLD) {
        paginate(-1);
      }
    }

    // Jump to specific slide (for dots)
    function dotNavigate(index: number) {
      if (isAnimating.current || index === currentIndex) return;
      const dir = index > currentIndex ? 1 : -1;
      setSlide([index, dir]);
    }

    return (
      <div className="relative w-screen h-screen overflow-hidden">
        {/* Slide content */}
        <AnimatePresence
          initial={false}
          custom={direction}
          mode="popLayout"
          onExitComplete={() => (isAnimating.current = false)}
        >
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              type: "spring", stiffness: 280, damping: 30, mass: 0.8
            }}
            onAnimationStart={() => (isAnimating.current = true)}
            onAnimationComplete={() => (isAnimating.current = false)}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 w-screen h-screen overflow-y-auto bg-slate-deep"
          >
            {slides[currentIndex].content}
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        <button
          onClick={() => paginate(-1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full glass flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300 group"
          aria-label="Previous slide"
        >
          <ChevronLeft
            size={24}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
        </button>
        <button
          onClick={() => paginate(1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full glass flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300 group"
          aria-label="Next slide"
        >
          <ChevronRight
            size={24}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => dotNavigate(i)}
              className="group relative flex items-center justify-center p-1"
              aria-label={`Go to ${slide.label}`}
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  i === currentIndex
                    ? "w-8 h-2.5 bg-gradient-to-r from-rose-primary to-champagne"
                    : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
              {/* Label tooltip */}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-slate-deep/90 text-[10px] text-white/60 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {slide.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }
);

export default HorizontalCarousel;
