'use client';

import { useRef, useEffect, useState, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Github,
  Star,
  GitFork,
  MapPin,
  BookOpen,
  Users,
  ExternalLink,
} from 'lucide-react';

/* ──────────────── Seeded Random for Contribution Grid ──────────────── */
function seededRandom(seed: number) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

/* ──────────────── Demo Data ──────────────── */
const profile = {
  username: 'ahmed-arif-cs',
  name: 'Muhammad Ahmed',
  bio: 'Passionate Front-End Developer | Building modern, high-performance web interfaces with clean code.',
  location: 'Bahawalpur, Pakistan',
  initials: 'MA',
};

const stats = [
  { label: 'Repositories', value: '10+', icon: BookOpen },
  { label: 'Commits', value: '50+', icon: Github },
  { label: 'Followers', value: '5+', icon: Users },
  { label: 'Following', value: '3+', icon: Users },
];

const languages = [
  { name: 'JavaScript', percentage: 40, color: '#F7DF1E' },
  { name: 'HTML', percentage: 25, color: '#E34F26' },
  { name: 'CSS', percentage: 20, color: '#1572B6' },
  { name: 'Python', percentage: 10, color: '#3776AB' },
  { name: 'Other', percentage: 5, color: '#9CA3AF' },
];

const pinnedRepos = [
  {
    name: 'portfolio-website',
    description: 'My premium portfolio website',
    language: 'JavaScript',
    languageColor: '#F7DF1E',
    stars: 5,
    forks: 2,
  },
  {
    name: 'e-commerce-platform',
    description: 'Full responsive e-commerce site',
    language: 'HTML/CSS',
    languageColor: '#E34F26',
    stars: 3,
    forks: 1,
  },
  {
    name: 'weather-app',
    description: 'Real-time weather dashboard',
    language: 'JavaScript',
    languageColor: '#F7DF1E',
    stars: 2,
    forks: 0,
  },
  {
    name: 'task-manager',
    description: 'Productivity task management app',
    language: 'JavaScript',
    languageColor: '#F7DF1E',
    stars: 4,
    forks: 1,
  },
  {
    name: 'blog-template',
    description: 'SEO-optimized blog template',
    language: 'HTML/CSS',
    languageColor: '#E34F26',
    stars: 1,
    forks: 0,
  },
];

/* ──────────────── Contribution Grid Generator ──────────────── */
function generateContributionGrid(weeks = 52, days = 7) {
  const grid: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      const seed = w * 7 + d + 42;
      const rand = seededRandom(seed);
      let level = 0;
      if (rand > 0.7) level = 1;
      if (rand > 0.8) level = 2;
      if (rand > 0.88) level = 3;
      if (rand > 0.94) level = 4;
      week.push(level);
    }
    grid.push(week);
  }
  return grid;
}

const contributionLevels = [
  'bg-gold/[0.05]',
  'bg-gold/25',
  'bg-gold/45',
  'bg-gold/65',
  'bg-gold/90',
];

const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* ──────────────── Contribution Grid Component ──────────────── */
function ContributionGrid({ inView }: { inView: boolean }) {
  const grid = useMemo(() => generateContributionGrid(), []);

  return (
    <div className="glass gradient-border rounded-2xl p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-4 h-4 text-gold" />
        <h3 className="font-[family-name:var(--font-poppins)] text-base sm:text-lg font-semibold text-foreground">
          Contribution Activity
        </h3>
        <span className="text-xs text-muted-foreground ml-auto">Last 52 weeks</span>
      </div>

      {/* Month labels */}
      <div className="flex ml-8 mb-1">
        {monthLabels.map((month, i) => (
          <div
            key={month}
            className="text-[10px] text-muted-foreground/60"
            style={{ width: `${100 / 12}%` }}
          >
            {i % 2 === 0 ? month : ''}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="flex gap-[3px] overflow-x-auto pb-2" style={{ scrollbarWidth: 'thin' }}>
        {/* Day labels */}
        <div className="flex flex-col gap-[3px] mr-1 flex-shrink-0">
          {dayLabels.map((day, i) => (
            <div
              key={day}
              className="text-[9px] text-muted-foreground/50 leading-none flex items-center"
              style={{ height: '12px', lineHeight: '12px' }}
            >
              {i % 2 === 1 ? day : ''}
            </div>
          ))}
        </div>

        {/* Squares */}
        <div className="flex gap-[3px]">
          {grid.map((week, wi) => (
            <motion.div
              key={wi}
              className="flex flex-col gap-[3px]"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.15, delay: wi * 0.012 }}
            >
              {week.map((level, di) => (
                <div
                  key={di}
                  className={`w-[12px] h-[12px] rounded-[2px] ${contributionLevels[level]} transition-colors duration-200 hover:ring-1 hover:ring-gold/50 hover:ring-offset-1 hover:ring-offset-background cursor-pointer`}
                  title={`${dayLabels[di]}: Level ${level} contributions`}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4">
        <span className="text-[10px] text-muted-foreground">Less</span>
        {contributionLevels.map((cls, i) => (
          <div key={i} className={`w-[10px] h-[10px] rounded-[2px] ${cls}`} />
        ))}
        <span className="text-[10px] text-muted-foreground">More</span>
      </div>
    </div>
  );
}

/* ──────────────── Pinned Repo Card ──────────────── */
function PinnedRepoCard({
  repo,
  index,
  inView,
}: {
  repo: (typeof pinnedRepos)[number];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="glass card-hover gradient-border rounded-xl p-5 flex flex-col gap-3"
    >
      {/* Repo name with icon */}
      <div className="flex items-start gap-2">
        <BookOpen className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
        <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-foreground truncate">
          {repo.name}
        </h4>
      </div>

      {/* Description */}
      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
        {repo.description}
      </p>

      {/* Footer: language + stars + forks */}
      <div className="flex items-center gap-4 mt-auto pt-2 border-t border-border/50">
        {/* Language */}
        <div className="flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ backgroundColor: repo.languageColor }}
          />
          <span className="text-xs text-muted-foreground">{repo.language}</span>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 text-muted-foreground">
          <Star className="w-3.5 h-3.5" />
          <span className="text-xs">{repo.stars}</span>
        </div>

        {/* Forks */}
        <div className="flex items-center gap-1 text-muted-foreground">
          <GitFork className="w-3.5 h-3.5" />
          <span className="text-xs">{repo.forks}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────── Main GitHub Section ──────────────── */
export default function GitHub() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const langsRef = useRef<HTMLDivElement>(null);
  const reposRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const profileInView = useInView(profileRef, { once: true, margin: '-40px' });
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' });
  const langsInView = useInView(langsRef, { once: true, margin: '-40px' });
  const reposInView = useInView(reposRef, { once: true, margin: '-40px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-40px' });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sectionInView) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [sectionInView]);

  return (
    <section
      id="github"
      ref={sectionRef}
      className="section-padding animated-bg relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Open Source
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            GitHub Activity
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={headingInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base"
          >
            Explore my open-source contributions, pinned repositories, and coding activity on GitHub.
          </motion.p>
        </div>

        {/* ── Profile Card ── */}
        <motion.div
          ref={profileRef}
          initial={{ opacity: 0, y: 30 }}
          animate={profileInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="reveal glass gradient-border rounded-2xl p-6 sm:p-8 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="profile-image-container">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#FFD700] flex items-center justify-center relative z-[1] border-4 border-background">
                  <span className="font-[family-name:var(--font-poppins)] text-xl sm:text-2xl font-bold text-[#0B0B0B]">
                    {profile.initials}
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h3 className="font-[family-name:var(--font-poppins)] text-xl sm:text-2xl font-bold text-foreground">
                  {profile.name}
                </h3>
                <span className="text-muted-foreground text-sm sm:text-base">
                  @{profile.username}
                </span>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 max-w-lg">
                {profile.bio}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Github className="w-4 h-4 text-gold" />
                  <a
                    href="https://github.com/ahmed-arif-cs/ahmed-arif-cs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors duration-200"
                  >
                    github.com/ahmed-arif-cs
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Stats Row ── */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="github-stat-card"
            >
              <stat.icon className="w-5 h-5 text-gold mx-auto mb-2" />
              <div className="font-[family-name:var(--font-poppins)] text-2xl sm:text-3xl font-bold gradient-text-gold">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Most Used Languages ── */}
        <motion.div
          ref={langsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={langsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="glass gradient-border rounded-2xl p-5 sm:p-6 mb-8"
        >
          <div className="flex items-center gap-2 mb-5">
            <Github className="w-4 h-4 text-gold" />
            <h3 className="font-[family-name:var(--font-poppins)] text-base sm:text-lg font-semibold text-foreground">
              Most Used Languages
            </h3>
          </div>

          {/* Language Bars */}
          <div className="space-y-4">
            {languages.map((lang, i) => (
              <div key={lang.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="text-sm font-medium text-foreground">{lang.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gold">{lang.percentage}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-muted/30 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${lang.color}, ${lang.color}99)` }}
                    initial={{ width: 0 }}
                    animate={langsInView ? { width: `${lang.percentage}%` } : {}}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 + i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Pinned Repositories ── */}
        <div ref={reposRef} className="mb-8">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={reposInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-poppins)] text-xl sm:text-2xl font-bold text-foreground mb-6 flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5 text-gold" />
            Pinned Repositories
          </motion.h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {pinnedRepos.map((repo, idx) => (
              <PinnedRepoCard
                key={repo.name}
                repo={repo}
                index={idx}
                inView={reposInView}
              />
            ))}
          </div>
        </div>

        {/* ── Contribution Grid ── */}
        <div ref={gridRef} className="mb-10">
          <ContributionGrid inView={gridInView} />
        </div>

        {/* ── View GitHub Profile Button ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <a
            href="https://github.com/ahmed-arif-cs/ahmed-arif-cs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold ripple-btn inline-flex items-center gap-2 text-sm sm:text-base"
          >
            <Github className="w-5 h-5" />
            View GitHub Profile
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}