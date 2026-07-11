'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FolderOpen, User, BookOpen, GitBranch, DollarSign } from 'lucide-react';

const experiences = [
  {
    icon: FolderOpen,
    title: 'Academic Projects',
    description:
      'Built university coursework projects spanning algorithms, data structures, web applications, and systems programming — applying classroom theory to real code.',
    duration: '2024 — Present',
  },
  {
    icon: User,
    title: 'Personal Projects',
    description:
      'Designed and developed personal web projects including portfolios, landing pages, and interactive tools to sharpen my front-end craft and experiment with new technologies.',
    duration: '2024 — Present',
  },
  {
    icon: BookOpen,
    title: 'Self Learning',
    description:
      'Committed to continuous self-education through online courses, documentation deep-dives, coding challenges, and hands-on experimentation across multiple languages and frameworks.',
    duration: '2024 — Present',
  },
  {
    icon: GitBranch,
    title: 'Open Source Learning',
    description:
      'Exploring and studying open-source repositories on GitHub to understand real-world codebases, contribution workflows, and collaborative development practices.',
    duration: '2025 — Present',
  },
  {
    icon: DollarSign,
    title: 'Freelance Ready',
    description:
      'Equipping myself with the skills, processes, and professionalism needed to deliver high-quality freelance web development projects for real clients.',
    duration: '2025 — Present',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-40px' });

  return (
    <section
      id="experience"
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
            What I&apos;ve Been Doing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            Experience
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
          />
        </div>

        {/* ── Experience Cards Grid ── */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                animate={gridInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                className={
                  index === experiences.length - 1 && experiences.length % 3 !== 0
                    ? 'sm:col-span-2 lg:col-span-1'
                    : ''
                }
              >
                <div className="glass gradient-border rounded-2xl p-6 card-hover h-full flex flex-col group">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold-accent/10 border border-gold/20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                    <Icon className="w-6 h-6 text-gold" />
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-foreground mb-2">
                    {exp.title}
                  </h3>

                  {/* Description */}
                  <p className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground leading-relaxed flex-1">
                    {exp.description}
                  </p>

                  {/* Duration Badge */}
                  <div className="mt-4 pt-4 border-t border-gold/10">
                    <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-xs font-semibold uppercase tracking-wider text-gold/80 bg-gold/10 px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                      {exp.duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}