'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Search, Filter, Code2 } from 'lucide-react';

/* ──────────────── Types ──────────────── */
type Category = 'Front-End' | 'Full-Stack' | 'React';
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
}

/* ──────────────── Data ──────────────── */
const projectsData: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Website',
    description:
      'A fully responsive e-commerce platform with product filtering, cart functionality, and modern UI design.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    category: 'Front-End',
    github: 'https://github.com/ahmed-arif-cs/ahmed-arif-cs',
    live: '#',
    gradient: 'from-amber-600/30 via-yellow-500/20 to-orange-400/30',
    iconGradient: 'from-amber-500 to-yellow-400',
  },
  {
    id: 2,
    title: 'Portfolio Template',
    description:
      'A premium portfolio template with dark/light theme, animations, and glassmorphism effects.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Front-End',
    github: 'https://github.com/ahmed-arif-cs/ahmed-arif-cs',
    live: '#',
    gradient: 'from-emerald-600/30 via-teal-500/20 to-cyan-400/30',
    iconGradient: 'from-emerald-500 to-teal-400',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description:
      'Real-time weather application with location-based forecasts and beautiful data visualizations.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'API'],
    category: 'Front-End',
    github: 'https://github.com/ahmed-arif-cs/ahmed-arif-cs',
    live: '#',
    gradient: 'from-sky-600/30 via-blue-500/20 to-indigo-400/30',
    iconGradient: 'from-sky-500 to-blue-400',
  },
  {
    id: 4,
    title: 'Task Manager App',
    description:
      'A productivity app with task creation, categorization, and progress tracking features.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    category: 'Front-End',
    github: 'https://github.com/ahmed-arif-cs/ahmed-arif-cs',
    live: '#',
    gradient: 'from-violet-600/30 via-purple-500/20 to-fuchsia-400/30',
    iconGradient: 'from-violet-500 to-purple-400',
  },
  {
    id: 5,
    title: 'Blog Website',
    description:
      'A clean, SEO-optimized blog with responsive design and fast loading performance.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    category: 'Front-End',
    github: 'https://github.com/ahmed-arif-cs/ahmed-arif-cs',
    live: '#',
    gradient: 'from-rose-600/30 via-pink-500/20 to-red-400/30',
    iconGradient: 'from-rose-500 to-pink-400',
  },
  {
    id: 6,
    title: 'Landing Page',
    description:
      'A conversion-optimized landing page with modern design, animations, and CTAs.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Front-End',
    github: 'https://github.com/ahmed-arif-cs/ahmed-arif-cs',
    live: '#',
    gradient: 'from-lime-600/30 via-green-500/20 to-emerald-400/30',
    iconGradient: 'from-lime-500 to-green-400',
  },
];

const filterOptions: { label: string; value: FilterValue }[] = [
  { label: 'All', value: 'All' },
  { label: 'Front-End', value: 'Front-End' },
  { label: 'Full-Stack', value: 'Full-Stack' },
  { label: 'React', value: 'React' },
];

/* ──────────────── Project Card ──────────────── */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        layout: { type: 'spring', stiffness: 300, damping: 30 },
      }}
      className="card-hover gradient-border"
    >
      <div className="glass rounded-2xl overflow-hidden h-full flex flex-col group">
        {/* ── Project Placeholder Image ── */}
        <div className="relative h-48 sm:h-52 overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-500 ease-out group-hover:scale-110`}
          />
          {/* Code Icon Placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.iconGradient} flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
            >
              <Code2 className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Hover Overlay with Buttons */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#0B0B0B] transition-all duration-300"
              aria-label="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#0B0B0B] transition-all duration-300"
              aria-label="View Live Demo"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          {/* Category Badge */}
          <span className="absolute top-3 right-3 text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white/90 border border-white/10">
            {project.category}
          </span>
        </div>

        {/* ── Card Content ── */}
        <div className="p-5 flex flex-col flex-1 gap-3">
          {/* Title */}
          <h3 className="font-[family-name:var(--font-poppins)] text-base sm:text-lg font-semibold text-foreground leading-tight">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] sm:text-xs font-medium px-2.5 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2 mt-auto">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline text-xs px-4 py-2 flex items-center gap-2 no-underline"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-xs px-4 py-2 flex items-center gap-2 no-underline"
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

/* ──────────────── Main Projects Section ──────────────── */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        activeFilter === 'All' || project.category === activeFilter;
      const matchesSearch =
        searchQuery.trim() === '' ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase().trim());
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding relative animated-bg"
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-12 reveal ${visible ? 'visible' : ''}`}
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text-gold">Work</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mx-auto rounded-full" />
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            A showcase of my recent projects, each built with attention to detail, modern design, and clean code.
          </p>
        </motion.div>

        {/* ── Search & Filter Controls ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10"
        >
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="contact-input pl-10 pr-4 py-2.5 w-full text-sm"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
            <Filter className="w-4 h-4 text-muted-foreground hidden sm:block" />
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setActiveFilter(option.value)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium
                  transition-all duration-300 cursor-pointer
                  ${
                    activeFilter === option.value
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0B0B0B] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                      : 'glass text-muted-foreground hover:text-foreground hover:border-[#D4AF37]/50'
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Projects Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* ── Empty State ── */}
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