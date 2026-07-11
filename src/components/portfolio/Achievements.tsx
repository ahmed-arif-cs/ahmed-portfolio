'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Target,
  Clock,
  Heart,
  Layers,
  GitBranch,
  Puzzle,
  Sparkles,
  Award,
  TrendingUp,
  Trophy,
  Quote,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ═══════════════════════════════════════════════════════
   Animated Counter — easeOutExpo
   ═══════════════════════════════════════════════════════ */
function AnimatedCounter({
  target,
  suffix = '',
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target, decimals]);

  return (
    <span ref={ref} className="counter-value">
      {count}
      {suffix}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════
   Data Types
   ═══════════════════════════════════════════════════════ */
interface AchievementData {
  icon: LucideIcon;
  number: number;
  suffix: string;
  decimals?: number;
  title: string;
  description: string;
  tier: 'featured' | 'medium';
}

/* ═══════════════════════════════════════════════════════
   Achievement Data — 9 items in 3 rows
   ═══════════════════════════════════════════════════════ */
const achievements: AchievementData[] = [
  // ── Top Row: Featured Stats ──
  {
    icon: Target,
    number: 15,
    suffix: '+',
    title: 'Projects Completed',
    description: 'From landing pages to complex web applications',
    tier: 'featured',
  },
  {
    icon: Clock,
    number: 1000,
    suffix: '+',
    title: 'Hours of Coding',
    description: 'Consistent practice across multiple languages',
    tier: 'featured',
  },
  {
    icon: Heart,
    number: 98,
    suffix: '%',
    title: 'Client Satisfaction',
    description: 'Every project delivered with excellence',
    tier: 'featured',
  },
  // ── Middle Row: Medium Cards ──
  {
    icon: Layers,
    number: 10,
    suffix: '+',
    title: 'Technologies',
    description: 'HTML, CSS, JS, Python, Bootstrap, Git, and more',
    tier: 'medium',
  },
  {
    icon: GitBranch,
    number: 50,
    suffix: '+',
    title: 'GitHub Contributions',
    description: 'Active commits and growing open-source presence',
    tier: 'medium',
  },
  {
    icon: Puzzle,
    number: 100,
    suffix: '+',
    title: 'Problems Solved',
    description: 'Algorithmic challenges and real-world debugging',
    tier: 'medium',
  },
  // ── Bottom Row: Medium Cards ──
  {
    icon: Sparkles,
    number: 5,
    suffix: '+',
    title: 'AI Tools Proficient',
    description: 'Claude, ChatGPT, Cursor, Perplexity, DeepSeek',
    tier: 'medium',
  },
  {
    icon: Award,
    number: 3.5,
    suffix: '',
    decimals: 1,
    title: 'CGPA',
    description: 'Excellent academics while building projects',
    tier: 'medium',
  },
  {
    icon: TrendingUp,
    number: 2,
    suffix: '+',
    title: 'Years of Learning',
    description: 'From beginner to production-quality developer',
    tier: 'medium',
  },
];

/* ═══════════════════════════════════════════════════════
   Framer Motion Variants
   ═══════════════════════════════════════════════════════ */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const featuredCardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const mediumCardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const shelfVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.6, ease: 'easeOut' as const },
  },
};

/* ═══════════════════════════════════════════════════════
   Featured Card — Large centered number
   ═══════════════════════════════════════════════════════ */
function FeaturedCard({ data, index }: { data: AchievementData; index: number }) {
  const Icon = data.icon;
  return (
    <motion.div
      variants={featuredCardVariants}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      <div className="glass gradient-border rounded-2xl p-7 sm:p-8 md:p-10 h-full flex flex-col items-center text-center group relative overflow-hidden cursor-default">
        {/* Hover golden glow overlays */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-[#D4AF37]/10 to-[#FFD700]/5" />
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-shadow duration-500 pointer-events-none shadow-[0_0_50px_rgba(212,175,55,0.3),inset_0_0_50px_rgba(212,175,55,0.05)]" />

        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-br-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#FFD700]/10 to-transparent rounded-tl-3xl pointer-events-none" />

        {/* Rank badge */}
        <div className="relative z-10 mb-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 via-[#FFD700]/10 to-[#D4AF37]/5 border border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 group-hover:shadow-[0_0_35px_rgba(212,175,55,0.35)] transition-all duration-400 flex items-center justify-center">
            <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-gold" />
          </div>
        </div>

        {/* Animated Number */}
        <div className="relative z-10 mb-2">
          <span className="font-[family-name:var(--font-poppins)] text-5xl sm:text-6xl md:text-7xl font-extrabold leading-none gradient-text-gold gold-glow-text">
            <AnimatedCounter
              target={data.number}
              suffix={data.suffix}
              decimals={data.decimals}
            />
          </span>
        </div>

        {/* Title */}
        <h3 className="relative z-10 font-[family-name:var(--font-poppins)] text-lg sm:text-xl font-bold text-foreground mb-3">
          {data.title}
        </h3>

        {/* Description */}
        <p className="relative z-10 font-[family-name:var(--font-inter)] text-sm sm:text-base text-muted-foreground leading-relaxed mt-auto max-w-xs">
          {data.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   Medium Card — Side-by-side layout
   ═══════════════════════════════════════════════════════ */
function MediumCard({ data, index }: { data: AchievementData; index: number }) {
  const Icon = data.icon;
  const isEvenRow = Math.floor(index / 3) % 2 === 1;

  return (
    <motion.div
      variants={mediumCardVariants}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
    >
      <div
        className={`glass gradient-border rounded-2xl p-5 sm:p-6 h-full flex ${
          isEvenRow ? 'flex-row items-center gap-4' : 'flex-row items-center gap-4'
        } group relative overflow-hidden cursor-default`}
      >
        {/* Hover golden glow overlays */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-[#D4AF37]/8 to-[#FFD700]/4" />
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-shadow duration-500 pointer-events-none shadow-[0_0_40px_rgba(212,175,55,0.25),inset_0_0_40px_rgba(212,175,55,0.04)]" />

        {/* Icon */}
        <div className="relative z-10 shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#D4AF37]/15 to-[#FFD700]/5 border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center justify-center">
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1 min-w-0">
          {/* Number + Title inline */}
          <div className="flex items-baseline gap-2 mb-1.5 flex-wrap">
            <span className="font-[family-name:var(--font-poppins)] text-2xl sm:text-3xl font-extrabold leading-none gradient-text-gold gold-glow-text">
              <AnimatedCounter
                target={data.number}
                suffix={data.suffix}
                decimals={data.decimals}
              />
            </span>
            <h3 className="font-[family-name:var(--font-poppins)] text-sm sm:text-base font-bold text-foreground truncate">
              {data.title}
            </h3>
          </div>
          {/* Description */}
          <p className="font-[family-name:var(--font-inter)] text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {data.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════════════════ */
export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const middleRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const topRowInView = useInView(topRowRef, { once: true, margin: '-40px' });
  const middleRowInView = useInView(middleRowRef, { once: true, margin: '-40px' });
  const bottomRowInView = useInView(bottomRowRef, { once: true, margin: '-40px' });
  const quoteInView = useInView(quoteRef, { once: true, margin: '-40px' });

  const featuredAchievements = achievements.filter((a) => a.tier === 'featured');
  const mediumAchievements = achievements.filter((a) => a.tier === 'medium');
  const middleRow = mediumAchievements.slice(0, 3);
  const bottomRow = mediumAchievements.slice(3, 6);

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
            Milestones &amp; Recognition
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
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="font-[family-name:var(--font-inter)] text-sm sm:text-base text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed"
          >
            Key milestones and numbers that reflect my dedication, growth, and
            impact as a developer.
          </motion.p>
        </div>

        {/* ═══════════════════════════════════════════════════
            TOP ROW — 3 Featured Large Stats
            ═══════════════════════════════════════════════════ */}
        <div ref={topRowRef} className="mb-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={topRowInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6"
          >
            {featuredAchievements.map((achievement, index) => (
              <FeaturedCard
                key={achievement.title}
                data={achievement}
                index={index}
              />
            ))}
          </motion.div>
        </div>

        {/* ── Trophy Shelf Visual Element ── */}
        <div className="relative flex items-center justify-center my-8 md:my-10">
          <motion.div
            variants={shelfVariants}
            initial="hidden"
            animate={topRowInView ? 'visible' : 'hidden'}
            className="w-full max-w-3xl"
          >
            {/* Gold gradient line */}
            <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            {/* Shelf shadow */}
            <div className="h-[3px] bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
            {/* Center trophy icon */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#FFD700]/10 border border-[#D4AF37]/30 flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.25)]">
                <Trophy className="w-4 h-4 text-gold" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════════════
            MIDDLE ROW — 3 Medium Cards (side-by-side)
            ═══════════════════════════════════════════════════ */}
        <div ref={middleRowRef} className="mb-5">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={middleRowInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          >
            {middleRow.map((achievement, index) => (
              <MediumCard
                key={achievement.title}
                data={achievement}
                index={index + 3}
              />
            ))}
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════════════
            BOTTOM ROW — 3 Medium Cards (side-by-side)
            ═══════════════════════════════════════════════════ */}
        <div ref={bottomRowRef} className="mb-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={bottomRowInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          >
            {bottomRow.map((achievement, index) => (
              <MediumCard
                key={achievement.title}
                data={achievement}
                index={index + 6}
              />
            ))}
          </motion.div>
        </div>

        {/* ── Motivational Quote ── */}
        <motion.div
          ref={quoteRef}
          initial={{ opacity: 0, y: 20 }}
          animate={quoteInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="glass rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            {/* Gold glow background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-[#FFD700]/3 pointer-events-none" />
            {/* Decorative quote marks */}
            <Quote className="absolute top-3 left-4 w-8 h-8 text-gold/15" />
            <Quote className="absolute bottom-3 right-4 w-8 h-8 text-gold/15 rotate-180" />
            {/* Quote text */}
            <p className="relative z-10 font-[family-name:var(--font-poppins)] text-base sm:text-lg md:text-xl italic text-gold leading-relaxed">
              &ldquo;Success is the sum of small efforts, repeated day in and day
              out. Every line of code, every project, every late night — they all
              compound into something extraordinary.&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}