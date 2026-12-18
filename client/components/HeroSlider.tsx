import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface HeroSlide {
  id: string;
  title: string;
  caption?: string;
  image?: string;
  href: string;
  cta?: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  interval?: number;
  className?: string;
}

export default function HeroSlider({ slides, interval = 5200, className = "" }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const timerRef = useRef<number | null>(null);

  const count = slides.length;

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (count <= 1 || paused || reduceMotion) return;
    timerRef.current = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, interval);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [count, paused, interval, reduceMotion]);

  if (count === 0) return null;

  const slide = slides[index];

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured ministry highlights"
    >
      <div className="relative aspect-[16/9] md:aspect-[16/6.6] w-full overflow-hidden rounded-sm bg-navy">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.02 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to={slide.href} className="group block h-full w-full">
              {slide.image ? (
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[6000ms] ease-out group-hover:scale-105"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              ) : (
                <div className="asi-dots absolute inset-0 bg-gradient-to-br from-[#172b45] via-[#2e4a67] to-[#5b7e99]/80" />
              )}

              {/* Readability gradients */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#172b45]/90 via-[#172b45]/45 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#172b45] via-[#172b45]/60 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 lg:p-12">
                <h2 className="asi-display max-w-3xl text-xl text-white drop-shadow-[0_2px_12px_rgba(23,43,69,0.75)] md:text-[1.75rem] lg:text-[2.05rem]">
                  {slide.title}
                </h2>
                {slide.caption && (
                  <p className="asi-body mt-2 max-w-2xl text-sm text-white/90 drop-shadow-[0_1px_8px_rgba(23,43,69,0.8)] md:text-base">
                    {slide.caption}
                  </p>
                )}
                <span className="asi-gold-btn mt-5 !px-5 !py-2.5 !text-[0.72rem]">
                  {slide.cta || "Learn More"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots — ASI style wide bars */}
      {count > 1 && (
        <div className="flex items-center justify-center gap-2 py-4">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-[5px] w-12 rounded-full transition-all duration-300 md:w-20 ${
                i === index ? "bg-sky" : "bg-white/30 hover:bg-white/55"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
