'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Palette,
  Zap,
  Layers,
  Monitor,
  Terminal,
  Wrench,
  Settings,
  Coffee,
  Database,
  TreePine,
  Calculator,
  Puzzle,
  Cpu,
  HardDrive,
  FileCode,
  Wifi,
  Shield,
  GitBranch,
  Github,
  Code2,
  TerminalSquare,
  Chrome,
  Atom,
  GraduationCap,
  type LucideIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type SkillCategory = 'Front-End Core' | 'Programming' | 'Computer Science' | 'Dev Tools';
type FilterTab = 'All' | SkillCategory;

interface Skill {
  name: string;
  percentage: number;
  category: SkillCategory;
  icon: LucideIcon;
  description: string;
}

/* ------------------------------------------------------------------ */
/*  Skills data with descriptions & icons                              */
/* ------------------------------------------------------------------ */

const skillsData: Skill[] = [
  // ── Front-End Core ────────────────────────────────────────────────
  {
    name: 'HTML5',
    percentage: 95,
    category: 'Front-End Core',
    icon: Globe,
    description: 'Semantic markup, accessibility, SEO-friendly structure',
  },
  {
    name: 'CSS3',
    percentage: 95,
    category: 'Front-End Core',
    icon: Palette,
    description: 'Animations, Grid, Flexbox, custom properties, responsive',
  },
  {
    name: 'JavaScript (ES6+)',
    percentage: 90,
    category: 'Front-End Core',
    icon: Zap,
    description: 'DOM manipulation, async/await, closures, modules',
  },
  {
    name: 'Bootstrap 5',
    percentage: 92,
    category: 'Front-End Core',
    icon: Layers,
    description: 'Grid system, components, utility classes, responsive',
  },
  {
    name: 'Responsive Web Design',
    percentage: 92,
    category: 'Front-End Core',
    icon: Monitor,
    description: 'Mobile-first, media queries, fluid layouts, breakpoints',
  },

  // ── Programming ───────────────────────────────────────────────────
  {
    name: 'Python',
    percentage: 90,
    category: 'Programming',
    icon: Terminal,
    description: 'Scripting, automation, data structures, algorithms',
  },
  {
    name: 'C',
    percentage: 50,
    category: 'Programming',
    icon: Wrench,
    description: 'Low-level programming, memory management, pointers',
  },
  {
    name: 'C++',
    percentage: 45,
    category: 'Programming',
    icon: Settings,
    description: 'OOP concepts, STL, data structures implementation',
  },
  {
    name: 'Java',
    percentage: 40,
    category: 'Programming',
    icon: Coffee,
    description: 'Object-oriented design, collections, multithreading basics',
  },
  {
    name: 'SQL',
    percentage: 40,
    category: 'Programming',
    icon: Database,
    description: 'Queries, joins, subqueries, database manipulation',
  },

  // ── Computer Science ──────────────────────────────────────────────
  {
    name: 'Data Structures',
    percentage: 45,
    category: 'Computer Science',
    icon: TreePine,
    description: 'Arrays, linked lists, trees, graphs, hash tables',
  },
  {
    name: 'Algorithms',
    percentage: 92,
    category: 'Computer Science',
    icon: Calculator,
    description: 'Sorting, searching, dynamic programming, recursion',
  },
  {
    name: 'OOP',
    percentage: 50,
    category: 'Computer Science',
    icon: Puzzle,
    description: 'Encapsulation, inheritance, polymorphism, abstraction',
  },
  {
    name: 'Digital Logic Design',
    percentage: 90,
    category: 'Computer Science',
    icon: Cpu,
    description: 'Logic gates, combinational & sequential circuits',
  },
  {
    name: 'Computer Organization',
    percentage: 90,
    category: 'Computer Science',
    icon: HardDrive,
    description: 'CPU architecture, memory hierarchy, instruction sets',
  },
  {
    name: 'Assembly Language',
    percentage: 90,
    category: 'Computer Science',
    icon: FileCode,
    description: 'Low-level instructions, registers, system programming',
  },
  {
    name: 'DBMS',
    percentage: 40,
    category: 'Computer Science',
    icon: Database,
    description: 'Relational databases, normalization, ER diagrams',
  },
  {
    name: 'ICT',
    percentage: 90,
    category: 'Computer Science',
    icon: Wifi,
    description: 'Networking fundamentals, data communication, protocols',
  },
  {
    name: 'Cyber Security',
    percentage: 70,
    category: 'Computer Science',
    icon: Shield,
    description: 'Security fundamentals, threats, encryption basics',
  },

  // ── Dev Tools ─────────────────────────────────────────────────────
  {
    name: 'Git',
    percentage: 80,
    category: 'Dev Tools',
    icon: GitBranch,
    description: 'Version control, branching, merging, conflict resolution',
  },
  {
    name: 'GitHub',
    percentage: 78,
    category: 'Dev Tools',
    icon: Github,
    description: 'Repositories, pull requests, issues, collaboration',
  },
  {
    name: 'VS Code',
    percentage: 80,
    category: 'Dev Tools',
    icon: Code2,
    description: 'Extensions, debugging, terminal, custom workspaces',
  },
  {
    name: 'Linux',
    percentage: 75,
    category: 'Dev Tools',
    icon: TerminalSquare,
    description: 'File system, permissions, shell scripting, package management',
  },
  {
    name: 'Linux Terminal',
    percentage: 75,
    category: 'Dev Tools',
    icon: Terminal,
    description: 'CLI commands, piping, redirection, process management',
  },
  {
    name: 'Chrome DevTools',
    percentage: 70,
    category: 'Dev Tools',
    icon: Chrome,
    description: 'Debugging, performance profiling, network inspection',
  },
  {
    name: 'React',
    percentage: 45,
    category: 'Dev Tools',
    icon: Atom,
    description: 'Components, hooks, state management (currently learning)',
  },
];

/* ------------------------------------------------------------------ */
/*  Filter tabs configuration                                          */
/* ------------------------------------------------------------------ */

const filterTabs: { label: string; value: FilterTab; icon: LucideIcon }[] = [
  { label: 'All', value: 'All', icon: Layers },
  { label: 'Front-End', value: 'Front-End Core', icon: Globe },
  { label: 'Programming', value: 'Programming', icon: Code2 },
  { label: 'CS Fundamentals', value: 'Computer Science', icon: GraduationCap },
  { label: 'Dev Tools', value: 'Dev Tools', icon: Wrench },
];

/* ------------------------------------------------------------------ */
/*  Category colour palette                                            */
/* ------------------------------------------------------------------ */

const categoryConfig: Record<
  SkillCategory,
  { stroke: string; strokeEnd: string; badge: string; text: string; bg: string; border: string }
> = {
  'Front-End Core': {
    stroke: '#10b981',
    strokeEnd: '#34d399',
    badge: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    text: 'text-emerald-400',
    bg: 'group-hover:bg-emerald-500/5',
    border: 'hover:border-emerald-500/40',
  },
  Programming: {
    stroke: '#3b82f6',
    strokeEnd: '#60a5fa',
    badge: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
    text: 'text-blue-400',
    bg: 'group-hover:bg-blue-500/5',
    border: 'hover:border-blue-500/40',
  },
  'Computer Science': {
    stroke: '#f59e0b',
    strokeEnd: '#fbbf24',
    badge: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
    text: 'text-amber-400',
    bg: 'group-hover:bg-amber-500/5',
    border: 'hover:border-amber-500/40',
  },
  'Dev Tools': {
    stroke: '#8b5cf6',
    strokeEnd: '#a78bfa',
    badge: 'bg-violet-500/15 text-violet-400 border border-violet-500/30',
    text: 'text-violet-400',
    bg: 'group-hover:bg-violet-500/5',
    border: 'hover:border-violet-500/40',
  },
};

/* ------------------------------------------------------------------ */
/*  Circular Progress – 80px with gradient stroke & gold glow on hover */
/* ------------------------------------------------------------------ */

function CircularProgress({
  percentage,
  strokeStart,
  strokeEnd,
  isInView,
  delay = 0,
}: {
  percentage: number;
  strokeStart: string;
  strokeEnd: string;
  isInView: boolean;
  delay?: number;
}) {
  const size = 80;
  const strokeWidth = 5;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const center = size / 2;

  /* Unique gradient ID so multiple SVGs don't collide */
  const gradientId = `grad-${strokeStart.replace('#', '')}-${percentage}`;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      {/* Golden glow overlay — visible on hover via parent group */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `0 0 18px 4px rgba(212,175,55,0.35)` }}
      />

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="drop-shadow-sm">
        {/* Gradient definition for the progress ring */}
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeStart} />
            <stop offset="100%" stopColor={strokeEnd} />
          </linearGradient>
        </defs>

        {/* Background track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted/20"
        />

        {/* Animated progress ring with gradient stroke */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={isInView ? { strokeDashoffset: offset } : { strokeDashoffset: circumference }}
          transition={{ duration: 1.4, ease: 'easeInOut', delay }}
          style={{ filter: 'drop-shadow(0 0 4px rgba(212,175,55,0.15))' }}
        />
      </svg>

      {/* Percentage label in the centre */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold text-foreground">
          {percentage}%
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Skill Card                                                         */
/* ------------------------------------------------------------------ */

function SkillCard({ skill, index, isInView }: { skill: Skill; index: number; isInView: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const config = categoryConfig[skill.category];
  const SkillIcon = skill.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: -12 }}
      transition={{
        duration: 0.4,
        delay: index * 0.025,
        layout: { type: 'spring', stiffness: 280, damping: 28 },
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="group"
    >
      <div
        className={`
          gradient-border rounded-2xl overflow-hidden transition-all duration-400 ${config.border}
        `}
      >
        <div
          className={`
            glass rounded-2xl p-5 flex flex-col items-center gap-3
            transition-all duration-400 ${config.bg}
            ${expanded ? 'ring-1 ring-[#D4AF37]/30' : ''}
          `}
        >
          {/* ── Top row: icon + category badge ──────────────────── */}
          <div className="w-full flex items-center justify-between">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${config.stroke}25, ${config.strokeEnd}15)` }}
            >
              <SkillIcon className="w-4.5 h-4.5" style={{ color: config.stroke }} strokeWidth={2} />
            </div>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${config.badge}`}>
              {skill.category === 'Computer Science' ? 'CS' : skill.category.split(' ')[0]}
            </span>
          </div>

          {/* ── Circular progress ──────────────────────────────── */}
          <CircularProgress
            percentage={skill.percentage}
            strokeStart={config.stroke}
            strokeEnd={config.strokeEnd}
            isInView={isInView}
            delay={0.15 + index * 0.02}
          />

          {/* ── Skill name ─────────────────────────────────────── */}
          <h3
            className={`
              font-[family-name:var(--font-poppins)] text-sm font-semibold text-center
              leading-tight ${config.text}
            `}
          >
            {skill.name}
          </h3>

          {/* ── Expandable description (hover to reveal) ──────── */}
          <AnimatePresence>
            {expanded && (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xs text-muted-foreground text-center leading-relaxed overflow-hidden w-full"
              >
                {skill.description}
              </motion.p>
            )}
          </AnimatePresence>

          {/* ── Linear progress bar at the bottom ──────────────── */}
          <div className="w-full h-1.5 rounded-full bg-muted/25 overflow-hidden mt-auto">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${config.stroke}, ${config.strokeEnd})`,
              }}
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.percentage}%` } : { width: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 + index * 0.02 }}
            />
          </div>

          {/* ── Hover glow overlay ─────────────────────────────── */}
          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ boxShadow: `inset 0 0 40px ${config.stroke}10` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Skills Section                                                */
/* ------------------------------------------------------------------ */

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const filteredSkills =
    activeFilter === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === activeFilter);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-padding relative animated-bg"
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Section Heading ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-2">
            My Technical Skills
          </p>
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Skills &amp;{' '}
            <span className="gradient-text-gold">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mx-auto rounded-full" />
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base font-[family-name:var(--font-inter)]">
            A comprehensive showcase of my technical proficiency spanning front-end development,
            programming languages, computer science fundamentals, and professional development tools.
          </p>
        </motion.div>

        {/* ── Category Filter Tabs ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {filterTabs.map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeFilter === tab.value;
            const count =
              tab.value === 'All'
                ? skillsData.length
                : skillsData.filter((s) => s.category === tab.value).length;

            return (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                  transition-all duration-300 cursor-pointer
                  ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0B0B0B] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                      : 'glass text-muted-foreground hover:text-foreground hover:border-[#D4AF37]/50'
                  }
                `}
              >
                <IconComp className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.slice(0, 4)}</span>
                {isActive && (
                  <span className="text-xs opacity-70">({count})</span>
                )}
              </button>
            );
          })}
        </motion.div>

        {/* ── Skills Grid ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={index}
                isInView={isInView}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* ── Category Legend ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-12"
        >
          {(Object.entries(categoryConfig) as [SkillCategory, typeof categoryConfig[SkillCategory]][]).map(
            ([category, cfg]) => {
              return (
                <div key={category} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${cfg.stroke}, ${cfg.strokeEnd})`,
                    }}
                  />
                  <span>
                    {category} ({skillsData.filter((s) => s.category === category).length})
                  </span>
                </div>
              );
            },
          )}
        </motion.div>
      </div>
    </section>
  );
}