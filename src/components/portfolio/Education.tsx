'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const coursework = [
  'Data Structures',
  'OOP',
  'Web Development',
  'Algorithms',
  'DLD',
  'Computer Organization',
  'ICT',
];

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const timelineInView = useInView(timelineRef, { once: true, margin: '-40px' });

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section-padding animated-bg relative"
    >
      <div className="max-w-4xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Where I Studied
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            Academic Background
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
          />
        </div>

        {/* ── Timeline ── */}
        <div ref={timelineRef} className="relative">
          {/* Vertical Line */}
          <div className="timeline-line" />

          {/* Timeline Entry */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={timelineInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 mb-12"
          >
            {/* Timeline Dot */}
            <div className="timeline-dot top-6 md:top-8" />

            {/* Left Side (empty on desktop for centering) */}
            <div className="hidden md:block" />

            {/* Right Side — Content Card */}
            <div className="glass gradient-border rounded-2xl p-6 md:p-8 card-hover">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold-accent/10 border border-gold/20 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-foreground">
                    Islamia University of Bahawalpur
                  </h3>
                  <p className="font-[family-name:var(--font-poppins)] text-base font-semibold text-gold/90 mt-1">
                    Bachelor of Computer Science
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-5 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gold/70" />
                  <span className="font-medium">2024 — 2028</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold/70" />
                  <span className="font-medium">Bahawalpur, Pakistan</span>
                </span>
              </div>

              <div>
                <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border border-gold/25 text-gold/90 bg-gold/5 transition-colors duration-200 hover:bg-gold/10 hover:border-gold/40"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}