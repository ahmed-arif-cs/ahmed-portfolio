'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechStart',
    quote:
      'Ahmed delivered an exceptional website that exceeded our expectations. His attention to detail and modern design approach is remarkable.',
    rating: 5,
    initials: 'SJ',
  },
  {
    name: 'Michael Chen',
    role: 'Project Manager',
    quote:
      'Working with Ahmed was a fantastic experience. He understood our requirements perfectly and delivered on time.',
    rating: 5,
    initials: 'MC',
  },
  {
    name: 'Emily Davis',
    role: 'Freelance Designer',
    quote:
      'The portfolio website Ahmed built for me is stunning. Clean code, fast loading, and beautiful animations.',
    rating: 4,
    initials: 'ED',
  },
  {
    name: 'James Wilson',
    role: 'Startup Founder',
    quote:
      "Ahmed's front-end skills are impressive. He created a responsive design that works flawlessly across all devices.",
    rating: 5,
    initials: 'JW',
  },
  {
    name: 'Ayesha Khan',
    role: 'Business Owner',
    quote:
      'Professional, creative, and dedicated. Ahmed transformed our vision into a beautiful digital experience.',
    rating: 5,
    initials: 'AK',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'star-filled fill-current' : 'star-empty'
          }`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current],
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  }, []);

  // Auto-play with 5s interval
  useEffect(() => {
    if (isPaused) return;

    intervalRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-padding animated-bg relative"
    >
      <div className="max-w-4xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Client Feedback
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            What People Say
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
          />
        </div>

        {/* ── Carousel ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Glass Card Container */}
          <div className="glass gradient-border rounded-2xl p-8 md:p-10 min-h-[280px] flex items-center relative overflow-hidden">
            {/* Subtle glow behind quote */}
            <div className="absolute top-4 right-6 opacity-10 pointer-events-none">
              <Quote className="w-24 h-24 text-gold" />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
                className="w-full"
              >
                {/* Stars */}
                <div className="mb-6">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Quote Text */}
                <p className="font-[family-name:var(--font-inter)] text-base md:text-lg text-foreground/90 leading-relaxed mb-8 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shrink-0 shadow-lg">
                    <span className="text-sm font-bold text-background">
                      {testimonial.initials}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="absolute left-[-18px] md:left-[-22px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-gold hover:bg-gold hover:text-background transition-all duration-300 shadow-md hover:shadow-[var(--gold-glow)] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={goNext}
            aria-label="Next testimonial"
            className="absolute right-[-18px] md:right-[-22px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-gold hover:bg-gold hover:text-background transition-all duration-300 shadow-md hover:shadow-[var(--gold-glow)] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* ── Dot Indicators ── */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                index === current
                  ? 'w-8 h-2.5 bg-gradient-to-r from-gold to-gold-light'
                  : 'w-2.5 h-2.5 bg-gold/30 hover:bg-gold/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}