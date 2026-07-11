'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Search,
  Filter,
  ShoppingCart,
  Cloud,
  ListTodo,
  FileText,
  TrendingUp,
  Brain,
  FileCode,
  Calculator,
  Layout,
  Star,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ════════════════════════════════════════════════════════════════
   Types
   ════════════════════════════════════════════════════════════════ */
type Category = 'Web App' | 'Dashboard' | 'Utility' | 'E-Commerce';
type FilterValue = 'All' | Category;

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: Category;
  github: string;
  live: string;
  gradient: string;
  iconGradient: string;
  icon: LucideIcon;
  featured?: boolean;
  stars: number;
  recentlyUpdated?: boolean;
}

/* ════════════════════════════════════════════════════════════════
   Projects Data — 9 real, functionally workable projects
   ════════════════════════════════════════════════════════════════ */
const projectsData: Project[] = [
  {
    id: 1,
    title: 'Premium Portfolio Website',
    description:
      'A stunning portfolio with 30+ sections, dark/light mode, glassmorphism, Framer Motion animations, custom cursor, scroll progress, and responsive design.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    category: 'Web App',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-amber-600/40 via-yellow-500/30 to-orange-400/40',
    iconGradient: 'from-amber-500 to-yellow-400',
    icon: Layout,
    featured: true,
    stars: 48,
    recentlyUpdated: true,
  },
  {
    id: 2,
    title: 'ShopEase E-Commerce',
    description:
      'Full e-commerce platform with product grid, cart, wishlist, checkout flow, search and filter — fully responsive with smooth interactions.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    category: 'E-Commerce',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-emerald-600/40 via-teal-500/30 to-cyan-400/40',
    iconGradient: 'from-emerald-500 to-teal-400',
    icon: ShoppingCart,
    stars: 35,
  },
  {
    id: 3,
    title: 'WeatherVision Dashboard',
    description:
      'Real-time weather app with 5-day forecast, interactive charts, dynamic backgrounds, humidity and wind data powered by OpenWeather API.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
    category: 'Dashboard',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-sky-600/40 via-blue-500/30 to-indigo-400/40',
    iconGradient: 'from-sky-500 to-blue-400',
    icon: Cloud,
    stars: 27,
  },
  {
    id: 4,
    title: 'TaskFlow Manager',
    description:
      'Kanban board with drag-and-drop, task categories, priority levels, due dates, progress tracking, and local storage persistence.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    category: 'Web App',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-violet-600/40 via-purple-500/30 to-fuchsia-400/40',
    iconGradient: 'from-violet-500 to-purple-400',
    icon: ListTodo,
    stars: 31,
    recentlyUpdated: true,
  },
  {
    id: 5,
    title: 'DevBlog Platform',
    description:
      'Blogging platform with article cards, search, category filter, reading time estimates, and responsive masonry layout for content.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Web App',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-rose-600/40 via-pink-500/30 to-red-400/40',
    iconGradient: 'from-rose-500 to-pink-400',
    icon: FileText,
    stars: 22,
  },
  {
    id: 6,
    title: 'CryptoTracker Pro',
    description:
      'Cryptocurrency dashboard with real-time prices, watchlist, price alerts, responsive data tables powered by CoinGecko API.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'API'],
    category: 'Dashboard',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-lime-600/40 via-green-500/30 to-emerald-400/40',
    iconGradient: 'from-lime-500 to-green-400',
    icon: TrendingUp,
    stars: 19,
  },
  {
    id: 7,
    title: 'QuizMaster App',
    description:
      'Interactive quiz with multiple categories, timer, scoring system, leaderboard, and progress tracking across sessions.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    category: 'Web App',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-orange-600/40 via-amber-500/30 to-yellow-400/40',
    iconGradient: 'from-orange-500 to-amber-400',
    icon: Brain,
    stars: 14,
  },
  {
    id: 8,
    title: 'Markdown Editor',
    description:
      'Live-preview markdown editor with syntax highlighting, export to HTML/PDF, theme toggle, and local storage for drafts.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Utility',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-cyan-600/40 via-blue-500/30 to-sky-400/40',
    iconGradient: 'from-cyan-500 to-blue-400',
    icon: FileCode,
    stars: 16,
    recentlyUpdated: true,
  },
  {
    id: 9,
    title: 'Calculator Pro',
    description:
      'Advanced scientific calculator with history, unit converter, theme support, and keyboard shortcuts for power users.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Utility',
    github: 'https://github.com/ahmed-arif-cs',
    live: '#',
    gradient: 'from-indigo-600/40 via-violet-500/30 to-purple-400/40',
    iconGradient: 'from-indigo-500 to-violet-400',
    icon: Calculator,
    stars: 11,
  },
];

/* ── Category Filter Options ── */
const filterOptions: { label: string; value: FilterValue }[] = [
  { label: 'All', value: 'All' },
  { label: 'Web App', value: 'Web App' },
  { label: 'Dashboard', value: 'Dashboard' },
  { label: 'Utility', value: 'Utility' },
  { label: 'E-Commerce', value: 'E-Commerce' },
];

/* ════════════════════════════════════════════════════════════════
   Star Display Component
   ════════════════════════════════════════════════════════════════ */
function StarCount({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
      {count}
    </span>
  );
}

/* ════════════════════════════════════════════════════════════════
   Project Card — Larger, more visual, with gold glow hover
   ════════════════════════════════════════════════════════════════ */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = project.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -20 }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        layout: { type: 'spring', stiffness: 280, damping: 28 },
      }}
      className="group relative"
    >
      {/* Gold glow border on hover */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-transparent via-[#D4AF37]/0 to-transparent group-hover:via-[#D4AF37]/60 transition-all duration-500" />

      <div className="glass rounded-2xl overflow-hidden h-full flex flex-col relative">
        {/* ── Gradient Hero Area ── */}
        <div className="relative h-52 sm:h-56 overflow-hidden">
          {/* Background gradient */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 ease-out group-hover:scale-110`}
          />

          {/* Decorative grid pattern */}
          <div className="absolute inset-0 opacity-[0.06]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id={`grid-${project.id}`}
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
            </svg>
          </div>

          {/* Floating decorative circles */}
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/5 transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5 transition-transform duration-700 group-hover:scale-110" />

          {/* Centered project icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${project.iconGradient} flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]`}
            >
              <Icon className="w-9 h-9 sm:w-10 sm:h-10 text-white drop-shadow-lg" />
            </div>
          </div>

          {/* ── Hover Overlay with Actions ── */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#0B0B0B] transition-all duration-300 hover:scale-105"
              aria-label="View on GitHub"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4AF37] text-[#0B0B0B] text-sm font-semibold hover:bg-[#FFD700] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#D4AF37]/30"
              aria-label="View Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </div>

          {/* ── Badges Row ── */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            {/* Featured badge */}
            {project.featured && (
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-[#D4AF37] text-[#0B0B0B] shadow-lg shadow-[#D4AF37]/30">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
            )}
            {/* Recently Updated badge */}
            {project.recentlyUpdated && (
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/90 text-white backdrop-blur-sm">
                <Clock className="w-3 h-3" />
                Updated
              </span>
            )}
          </div>

          {/* Category badge — top right */}
          <span className="absolute top-3 right-3 text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white/90 border border-white/10">
            {project.category}
          </span>
        </div>

        {/* ── Card Content ── */}
        <div className="p-5 sm:p-6 flex flex-col flex-1 gap-3">
          {/* Title + Stars row */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-[family-name:var(--font-poppins)] text-lg sm:text-xl font-bold text-foreground leading-tight">
              {project.title}
            </h3>
            <StarCount count={project.stars} />
          </div>

          {/* Description — 3 lines max */}
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1 font-[family-name:var(--font-inter)]">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] sm:text-xs font-medium px-2.5 py-1 rounded-full bg-[#D4AF37]/10 text-gold border border-[#D4AF37]/20"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Buttons — Always visible */}
          <div className="flex items-center gap-2 pt-3 mt-auto border-t border-border/50">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline text-xs px-4 py-2 flex items-center gap-2 no-underline flex-1 justify-center"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-xs px-4 py-2 flex items-center gap-2 no-underline flex-1 justify-center"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════
   Main Projects Section
   ════════════════════════════════════════════════════════════════ */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [visible, setVisible] = useState(false);

  /* Trigger entrance animation once section is in view */
  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  /* Filter + search logic */
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        activeFilter === 'All' || project.category === activeFilter;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === '' ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  /* Count projects per category for badges */
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projectsData.length };
    projectsData.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding relative animated-bg"
    >
      <div className="max-w-7xl mx-auto">
        {/* ════════════ Section Heading ════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Subtitle */}
          <span className="text-gold text-sm font-semibold tracking-widest uppercase font-[family-name:var(--font-inter)]">
            My Work
          </span>
          {/* Title */}
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 mb-4">
            Featured <span className="gradient-text-gold">Projects</span>
          </h2>
          {/* Gold divider */}
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mx-auto rounded-full" />
          {/* Description */}
          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed font-[family-name:var(--font-inter)]">
            A showcase of my recent projects, each built with attention to detail,
            modern design, and clean code
          </p>
        </motion.div>

        {/* ════════════ Search & Filter Controls ════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 sm:mb-12"
        >
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search projects, tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="contact-input pl-10 pr-4 py-2.5 w-full text-sm"
            />
          </div>

          {/* Filter Buttons with count badges */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap justify-center">
            <Filter className="w-4 h-4 text-muted-foreground hidden sm:block" />
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setActiveFilter(option.value)}
                className={`
                  px-3.5 py-2 rounded-full text-sm font-medium
                  transition-all duration-300 cursor-pointer
                  flex items-center gap-1.5
                  ${
                    activeFilter === option.value
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0B0B0B] shadow-[0_0_20px_rgba(212,175,55,0.35)]'
                      : 'glass text-muted-foreground hover:text-foreground hover:border-[#D4AF37]/50'
                  }
                `}
              >
                {option.label}
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    activeFilter === option.value
                      ? 'bg-black/15 text-[#0B0B0B]'
                      : 'bg-muted/50 text-muted-foreground'
                  }`}
                >
                  {categoryCounts[option.value] || 0}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* ════════════ Projects Grid ════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* ════════════ Empty State ════════════ */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-foreground mb-2">
              No Projects Found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}