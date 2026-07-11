'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiBootstrap,
  SiPython,
  SiC,
  SiCplusplus,
  SiOpenjdk,
  SiMysql,
  SiGit,
  SiGithub,
  SiLinux,
  SiGnubash,
  SiGooglechrome,
  SiReact,
  SiKalilinux,
} from 'react-icons/si';
import {
  Layers,
  Code2,
  GraduationCap,
  Wrench,
  Monitor,
  Database,
  Cpu,
  HardDrive,
  Shield,
  Wifi,
  TreePine,
  Calculator,
  Puzzle,
  FileCode,
  Terminal,
} from 'lucide-react';
import type { IconType } from 'react-icons';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type SkillCategory = 'Front-End Core' | 'Programming' | 'Computer Science' | 'Dev Tools';
type FilterTab = 'All' | SkillCategory;

interface Skill {
  name: string;
  percentage: number;
  category: SkillCategory;
  icon: IconType;
  iconColor: string;     // brand colour for the real icon
  description: string;
}

/* ------------------------------------------------------------------ */
/*  Skills data — REAL brand icons with official brand colours         */
/* ------------------------------------------------------------------ */

const skillsData: Skill[] = [
  // ── Front-End Core ──────────────────────────────────────────────
  {
    name: 'HTML5',
    percentage: 95,
    category: 'Front-End Core',
    icon: SiHtml5,
    iconColor: '#E34F26',
    description: 'Semantic markup, accessibility, SEO-friendly structure',
  },
  {
    name: 'CSS3',
    percentage: 95,
    category: 'Front-End Core',
    icon: SiCss,
    iconColor: '#1572B6',
    description: 'Animations, Grid, Flexbox, custom properties, responsive',
  },
  {
    name: 'JavaScript',
    percentage: 90,
    category: 'Front-End Core',
    icon: SiJavascript,
    iconColor: '#F7DF1E',
    description: 'DOM manipulation, async/await, closures, ES6+ modules',
  },
  {
    name: 'Bootstrap 5',
    percentage: 92,
    category: 'Front-End Core',
    icon: SiBootstrap,
    iconColor: '#7952B3',
    description: 'Grid system, components, utility classes, responsive',
  },
  {
    name: 'Responsive Design',
    percentage: 92,
    category: 'Front-End Core',
    icon: Monitor,
    iconColor: '#10b981',
    description: 'Mobile-first, media queries, fluid layouts, breakpoints',
  },

  // ── Programming ─────────────────────────────────────────────────
  {
    name: 'Python',
    percentage: 90,
    category: 'Programming',
    icon: SiPython,
    iconColor: '#3776AB',
    description: 'Scripting, automation, data structures, algorithms',
  },
  {
    name: 'C',
    percentage: 50,
    category: 'Programming',
    icon: SiC,
    iconColor: '#A8B9CC',
    description: 'Low-level programming, memory management, pointers',
  },
  {
    name: 'C++',
    percentage: 45,
    category: 'Programming',
    icon: SiCplusplus,
    iconColor: '#00599C',
    description: 'OOP concepts, STL, data structures implementation',
  },
  {
    name: 'Java',
    percentage: 40,
    category: 'Programming',
    icon: SiOpenjdk,
    iconColor: '#ED8B00',
    description: 'Object-oriented design, collections, multithreading',
  },
  {
    name: 'SQL',
    percentage: 40,
    category: 'Programming',
    icon: SiMysql,
    iconColor: '#4479A1',
    description: 'Queries, joins, subqueries, database manipulation',
  },

  // ── Computer Science ────────────────────────────────────────────
  {
    name: 'Data Structures',
    percentage: 45,
    category: 'Computer Science',
    icon: TreePine,
    iconColor: '#F59E0B',
    description: 'Arrays, linked lists, trees, graphs, hash tables',
  },
  {
    name: 'Algorithms',
    percentage: 92,
    category: 'Computer Science',
    icon: Calculator,
    iconColor: '#F59E0B',
    description: 'Sorting, searching, dynamic programming, recursion',
  },
  {
    name: 'OOP',
    percentage: 50,
    category: 'Computer Science',
    icon: Puzzle,
    iconColor: '#F59E0B',
    description: 'Encapsulation, inheritance, polymorphism, abstraction',
  },
  {
    name: 'Digital Logic Design',
    percentage: 90,
    category: 'Computer Science',
    icon: Cpu,
    iconColor: '#F59E0B',
    description: 'Logic gates, combinational & sequential circuits',
  },
  {
    name: 'Computer Organization',
    percentage: 90,
    category: 'Computer Science',
    icon: HardDrive,
    iconColor: '#F59E0B',
    description: 'CPU architecture, memory hierarchy, instruction sets',
  },
  {
    name: 'Assembly Language',
    percentage: 90,
    category: 'Computer Science',
    icon: Terminal,
    iconColor: '#F59E0B',
    description: 'Low-level instructions, registers, system programming',
  },
  {
    name: 'DBMS',
    percentage: 40,
    category: 'Computer Science',
    icon: Database,
    iconColor: '#F59E0B',
    description: 'Relational databases, normalization, ER diagrams',
  },
  {
    name: 'ICT',
    percentage: 90,
    category: 'Computer Science',
    icon: Wifi,
    iconColor: '#F59E0B',
    description: 'Networking fundamentals, data communication, protocols',
  },
  {
    name: 'Cyber Security',
    percentage: 70,
    category: 'Computer Science',
    icon: SiKalilinux,
    iconColor: '#F59E0B',
    description: 'Security fundamentals, threats, encryption, penetration testing',
  },

  // ── Dev Tools ───────────────────────────────────────────────────
  {
    name: 'Git',
    percentage: 80,
    category: 'Dev Tools',
    icon: SiGit,
    iconColor: '#F05032',
    description: 'Version control, branching, merging, conflict resolution',
  },
  {
    name: 'GitHub',
    percentage: 78,
    category: 'Dev Tools',
    icon: SiGithub,
    iconColor: '#ffffff',
    description: 'Repositories, pull requests, issues, collaboration',
  },
  {
    name: 'VS Code',
    percentage: 80,
    category: 'Dev Tools',
    icon: FileCode,
    iconColor: '#8b5cf6',
    description: 'Extensions, debugging, terminal, custom workspaces',
  },
  {
    name: 'Linux',
    percentage: 75,
    category: 'Dev Tools',
    icon: SiLinux,
    iconColor: '#FCC624',
    description: 'File system, permissions, shell scripting, packages',
  },
  {
    name: 'Linux Terminal',
    percentage: 75,
    category: 'Dev Tools',
    icon: SiGnubash,
    iconColor: '#4EAA25',
    description: 'CLI commands, piping, redirection, process management',
  },
  {
    name: 'Chrome DevTools',
    percentage: 70,
    category: 'Dev Tools',
    icon: SiGooglechrome,
    iconColor: '#4285F4',
    description: 'Debugging, performance profiling, network inspection',
  },
  {
    name: 'React',
    percentage: 45,
    category: 'Dev Tools',
    icon: SiReact,
    iconColor: '#61DAFB',
    description: 'Components, hooks, state management (currently learning)',
  },
];

/* ------------------------------------------------------------------ */
/*  Filter tabs                                                        */
/* ------------------------------------------------------------------ */

const filterTabs: { label: string; value: FilterTab; icon: IconType }[] = [
  { label: 'All', value: 'All', icon: Layers },
  { label: 'Front-End', value: 'Front-End Core', icon: Code2 },
  { label: 'Programming', value: 'Programming', icon: Terminal },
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
/*  Circular Progress Ring                                             */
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
  const size = 72;
  const strokeWidth = 4.5;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const center = size / 2;
  const gradientId = `sk-${strokeStart.replace('#', '')}-${percentage}`;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeStart} />
            <stop offset="100%" stopColor={strokeEnd} />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle
          cx={center} cy={center} r={radius}
          fill="none" stroke="currentColor" strokeWidth={strokeWidth}
          className="text-muted/20"
        />
        {/* Progress arc */}
        <motion.circle
          cx={center} cy={center} r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={isInView ? { strokeDashoffset: offset } : { strokeDashoffset: circumference }}
          transition={{ duration: 1.4, ease: 'easeInOut', delay }}
        />
      </svg>
      {/* Center % */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[11px] font-bold text-foreground">{percentage}%</span>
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
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      transition={{ duration: 0.35, delay: index * 0.02, layout: { type: 'spring', stiffness: 300, damping: 28 } }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="group"
    >
      <div className={`gradient-border rounded-2xl overflow-hidden transition-all duration-400 ${config.border}`}>
        <div
          className={`
            glass rounded-2xl p-4 sm:p-5 flex flex-col items-center gap-3 relative
            transition-all duration-400 ${config.bg}
            ${expanded ? 'ring-1 ring-[#D4AF37]/30 shadow-[0_0_24px_rgba(212,175,55,0.1)]' : ''}
          `}
        >
          {/* ── Brand icon — large, prominent ─────────────────── */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center relative transition-all duration-300
              group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
            style={{
              background: `linear-gradient(135deg, ${skill.iconColor}20, ${skill.iconColor}08)`,
              border: `1px solid ${skill.iconColor}30`,
            }}
          >
            <SkillIcon
              className="w-7 h-7 transition-colors duration-300"
              style={{ color: skill.iconColor }}
            />
            {/* Gold glow ring on hover */}
            <div className="absolute inset-0 rounded-xl ring-1 ring-[#D4AF37]/0 group-hover:ring-[#D4AF37]/50 transition-all duration-300" />
          </div>

          {/* ── Category badge ────────────────────────────────── */}
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${config.badge}`}>
            {skill.category === 'Computer Science' ? 'CS' : skill.category.split(' ')[0]}
          </span>

          {/* ── Skill name ────────────────────────────────────── */}
          <h3 className={`font-[family-name:var(--font-poppins)] text-sm font-semibold text-center leading-tight ${config.text}`}>
            {skill.name}
          </h3>

          {/* ── Circular progress ring ────────────────────────── */}
          <CircularProgress
            percentage={skill.percentage}
            strokeStart={config.stroke}
            strokeEnd={config.strokeEnd}
            isInView={isInView}
            delay={0.15 + index * 0.02}
          />

          {/* ── Expandable description ────────────────────────── */}
          <AnimatePresence>
            {expanded && (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="text-[11px] text-muted-foreground text-center leading-relaxed overflow-hidden w-full"
              >
                {skill.description}
              </motion.p>
            )}
          </AnimatePresence>

          {/* ── Linear progress bar ───────────────────────────── */}
          <div className="w-full h-1 rounded-full bg-muted/25 overflow-hidden mt-auto">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${config.stroke}, ${config.strokeEnd})` }}
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.percentage}%` } : { width: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 + index * 0.02 }}
            />
          </div>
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
    <section id="skills" ref={sectionRef} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        {/* ── Section Heading ──────────────────────────────────── */}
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

        {/* ── Category Filter Tabs ─────────────────────────────── */}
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
                {isActive && <span className="text-xs opacity-70">({count})</span>}
              </button>
            );
          })}
        </motion.div>

        {/* ── Skills Grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} isInView={isInView} />
            ))}
          </AnimatePresence>
        </div>

        {/* ── Category Legend ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-12"
        >
          {(Object.entries(categoryConfig) as [SkillCategory, typeof categoryConfig[SkillCategory]][]).map(
            ([category, cfg]) => (
              <div key={category} className="flex items-center gap-2 text-xs text-muted-foreground">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: `linear-gradient(135deg, ${cfg.stroke}, ${cfg.strokeEnd})` }}
                />
                <span>
                  {category} ({skillsData.filter((s) => s.category === category).length})
                </span>
              </div>
            ),
          )}
        </motion.div>
      </div>
    </section>
  );
}