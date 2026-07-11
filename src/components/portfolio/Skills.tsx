'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Award, TrendingUp, BookOpen, Layers } from 'lucide-react';

type SkillCategory = 'Advanced' | 'Intermediate' | 'Basic';
type FilterTab = 'All' | SkillCategory;

interface Skill {
  name: string;
  percentage: number;
  category: SkillCategory;
}

const skillsData: Skill[] = [
  // Advanced Skills (90-95%)
  { name: 'HTML5', percentage: 95, category: 'Advanced' },
  { name: 'CSS3', percentage: 95, category: 'Advanced' },
  { name: 'Bootstrap 5', percentage: 92, category: 'Advanced' },
  { name: 'JavaScript (ES6+)', percentage: 90, category: 'Advanced' },
  { name: 'Python', percentage: 90, category: 'Advanced' },
  { name: 'Algorithms', percentage: 92, category: 'Advanced' },
  { name: 'Information & Communication Technology', percentage: 90, category: 'Advanced' },
  { name: 'Computer Organization', percentage: 90, category: 'Advanced' },
  { name: 'Assembly Language', percentage: 90, category: 'Advanced' },
  { name: 'Digital Logic Design (DLD)', percentage: 90, category: 'Advanced' },

  // Intermediate Skills (70-80%)
  { name: 'Git', percentage: 80, category: 'Intermediate' },
  { name: 'GitHub', percentage: 78, category: 'Intermediate' },
  { name: 'VS Code', percentage: 80, category: 'Intermediate' },
  { name: 'Linux', percentage: 75, category: 'Intermediate' },
  { name: 'Linux Terminal', percentage: 75, category: 'Intermediate' },
  { name: 'Chrome DevTools', percentage: 70, category: 'Intermediate' },
  { name: 'Cyber Security Fundamentals', percentage: 70, category: 'Intermediate' },
  { name: 'Responsive Web Design', percentage: 80, category: 'Intermediate' },

  // Basic Knowledge (30-50%)
  { name: 'React', percentage: 45, category: 'Basic' },
  { name: 'Java', percentage: 40, category: 'Basic' },
  { name: 'C', percentage: 50, category: 'Basic' },
  { name: 'C++', percentage: 45, category: 'Basic' },
  { name: 'SQL', percentage: 40, category: 'Basic' },
  { name: 'MySQL', percentage: 40, category: 'Basic' },
  { name: 'PostgreSQL', percentage: 35, category: 'Basic' },
  { name: 'Database Management Systems (DBMS)', percentage: 40, category: 'Basic' },
  { name: 'Object-Oriented Programming (OOP)', percentage: 50, category: 'Basic' },
  { name: 'Data Structures', percentage: 45, category: 'Basic' },
];

const filterTabs: { label: string; value: FilterTab; icon: React.ReactNode }[] = [
  { label: 'All', value: 'All', icon: <Layers className="w-4 h-4" /> },
  { label: 'Advanced', value: 'Advanced', icon: <Award className="w-4 h-4" /> },
  { label: 'Intermediate', value: 'Intermediate', icon: <TrendingUp className="w-4 h-4" /> },
  { label: 'Basic', value: 'Basic', icon: <BookOpen className="w-4 h-4" /> },
];

const categoryColors: Record<SkillCategory, { badge: string; stroke: string; text: string }> = {
  Advanced: {
    badge: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    stroke: '#10b981',
    text: 'text-emerald-400',
  },
  Intermediate: {
    badge: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
    stroke: '#f59e0b',
    text: 'text-amber-400',
  },
  Basic: {
    badge: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
    stroke: '#0ea5e9',
    text: 'text-sky-400',
  },
};

function CircularProgress({ percentage, strokeColor, size = 64 }: { percentage: number; strokeColor: string; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const center = size / 2;

  return (
    <div className="circular-progress" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-muted/30"
        />
        {/* Progress circle */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
          className="progress-ring"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-semibold text-foreground">{percentage}%</span>
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const filteredSkills = activeFilter === 'All'
    ? skillsData
    : skillsData.filter((s) => s.category === activeFilter);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-padding relative animated-bg"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-12 reveal ${visible ? 'visible' : ''}`}
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My Technical{' '}
            <span className="gradient-text-gold">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mx-auto rounded-full" />
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            A comprehensive overview of my technical proficiency across various domains and technologies.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                transition-all duration-300 cursor-pointer
                ${
                  activeFilter === tab.value
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0B0B0B] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : 'glass text-muted-foreground hover:text-foreground hover:border-[#D4AF37]/50'
                }
              `}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.label.slice(0, 3)}</span>
              {activeFilter === tab.value && (
                <span className="text-xs opacity-80">
                  ({tab.value === 'All' ? skillsData.length : skillsData.filter(s => s.category === tab.value).length})
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const colors = categoryColors[skill.category];
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -10 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.03,
                    layout: { type: 'spring', stiffness: 300, damping: 30 },
                  }}
                  className="card-hover gradient-border"
                >
                  <div className="glass rounded-2xl p-4 sm:p-5 flex flex-col items-center gap-3 h-full relative group">
                    {/* Category Badge */}
                    <span
                      className={`
                        absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded-full
                        ${colors.badge}
                      `}
                    >
                      {skill.category}
                    </span>

                    {/* Circular Progress */}
                    <div className="mt-2">
                      <CircularProgress
                        percentage={skill.percentage}
                        strokeColor={colors.stroke}
                      />
                    </div>

                    {/* Skill Name */}
                    <h3 className={`font-[family-name:var(--font-poppins)] text-sm font-semibold text-center text-foreground leading-tight ${colors.text}`}>
                      {skill.name}
                    </h3>

                    {/* Linear Progress Bar */}
                    <div className="w-full h-1.5 rounded-full bg-muted/30 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${colors.stroke}, ${colors.stroke}88)` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.percentage}%` }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 + index * 0.02 }}
                      />
                    </div>

                    {/* Hover glow overlay */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{ boxShadow: `inset 0 0 30px ${colors.stroke}15` }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-10"
        >
          {Object.entries(categoryColors).map(([category, colors]) => (
            <div key={category} className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-3 h-3 rounded-full" style={{ background: colors.stroke }} />
              <span>{category} ({category === 'Advanced' ? '90-95%' : category === 'Intermediate' ? '70-80%' : '30-50%'})</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}