'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Trophy,
  Clock,
  Target,
  GitBranch,
  Zap,
  Puzzle,
} from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: 'First Portfolio',
    description: 'Built my first responsive portfolio website — a milestone that marked the beginning of my professional web presence.',
    gradient: 'from-amber-500 to-yellow-400',
  },
  {
    icon: Clock,
    title: '1000+ Coding Hours',
    description: 'Dedicated over 1000 hours to coding practice — consistently sharpening skills across multiple languages and domains.',
    gradient: 'from-yellow-400 to-amber-300',
  },
  {
    icon: Target,
    title: '15+ Projects Completed',
    description: 'Successfully delivered 15+ web projects ranging from simple pages to complex interactive applications.',
    gradient: 'from-amber-400 to-gold',
  },
  {
    icon: GitBranch,
    title: 'Open Source Contributor',
    description: 'Active contributor on GitHub — learning from real codebases and participating in collaborative development.',
    gradient: 'from-gold to-yellow-500',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    description: 'Mastered 10+ technologies in under 2 years — demonstrating rapid adoption and deep understanding.',
    gradient: 'from-yellow-500 to-amber-400',
  },
  {
    icon: Puzzle,
    title: 'Problem Solver',
    description: 'Solved 100+ coding challenges — building strong analytical thinking and algorithmic problem-solving skills.',
    gradient: 'from-amber-500 to-gold-light',
  },
];

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-40px' });

  return (
    <section
      id="achievements"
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
            Milestones & Recognition
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            Achievements
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
          />
        </div>

        {/* ── Achievement Cards Grid ── */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={gridInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="glass gradient-border rounded-2xl p-6 card-hover h-full flex flex-col items-center text-center group relative overflow-hidden">
                  {/* Hover Glow Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-gold/5 to-gold-accent/5" />

                  {/* Icon with Glow on Hover */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${achievement.gradient} flex items-center justify-center mb-4 shadow-lg transition-shadow duration-300 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]`}
                  >
                    <Icon className="w-7 h-7 text-background" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-foreground mb-2 relative z-10">
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground leading-relaxed relative z-10">
                    {achievement.description}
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