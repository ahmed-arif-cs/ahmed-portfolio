'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, FolderCheck, Layers, Clock, GitCommitHorizontal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CounterItem {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
}

const counters: CounterItem[] = [
  {
    icon: Heart,
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
  },
  {
    icon: FolderCheck,
    value: 15,
    suffix: '+',
    label: 'Projects Completed',
  },
  {
    icon: Layers,
    value: 10,
    suffix: '+',
    label: 'Technologies Learned',
  },
  {
    icon: Clock,
    value: 1000,
    suffix: '+',
    label: 'Hours of Coding',
  },
  {
    icon: GitCommitHorizontal,
    value: 50,
    suffix: '+',
    label: 'GitHub Contributions',
  },
];

/** easeOutExpo: fast start, smooth deceleration to target */
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 2200; // ms
    const startTime = performance.now();

    let rafId: number;

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      setDisplay(Math.round(eased * value));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span className="counter-value">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Ratings() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-40px' });

  return (
    <section
      id="ratings"
      ref={sectionRef}
      className="section-padding animated-bg relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Proven Track Record
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            By The Numbers
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
          />
        </div>

        {/* ── Counter Cards Grid ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6"
        >
          {counters.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={gridInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <div className="glass gradient-border rounded-2xl p-6 card-hover h-full flex flex-col items-center text-center group relative overflow-hidden">
                  {/* Hover Glow Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-gold/5 to-gold-accent/5" />

                  {/* Icon */}
                  <div className="relative z-10 w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold-light/20 flex items-center justify-center mb-4 group-hover:shadow-[var(--gold-glow)] transition-shadow duration-300">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>

                  {/* Animated Number */}
                  <div className="relative z-10 font-[family-name:var(--font-poppins)] text-3xl md:text-4xl font-bold gradient-text-gold mb-2">
                    <AnimatedCounter
                      value={item.value}
                      suffix={item.suffix}
                      inView={gridInView}
                    />
                  </div>

                  {/* Label */}
                  <p className="relative z-10 font-[family-name:var(--font-inter)] text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}