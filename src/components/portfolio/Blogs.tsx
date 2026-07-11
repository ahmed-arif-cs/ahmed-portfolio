'use client';

import { useState, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Search, Calendar, ArrowRight, Tag } from 'lucide-react';

interface BlogArticle {
  id: number;
  title: string;
  excerpt: string;
  categories: string[];
  date: string;
  readTime: string;
}

const articles: BlogArticle[] = [
  {
    id: 1,
    title: '10 Tips for Writing Clean CSS',
    excerpt:
      'Learn how to write maintainable and scalable CSS code.',
    categories: ['CSS', 'Tips'],
    date: 'Dec 2025',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Getting Started with JavaScript ES6+',
    excerpt:
      'A comprehensive guide to modern JavaScript features.',
    categories: ['JavaScript', 'Guide'],
    date: 'Nov 2025',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'Responsive Design Best Practices',
    excerpt:
      'Master the art of building websites that look great on any device.',
    categories: ['Responsive', 'Design'],
    date: 'Oct 2025',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Why Accessibility Matters in Web Development',
    excerpt:
      'Understanding the importance of building inclusive websites.',
    categories: ['Accessibility', 'Best Practices'],
    date: 'Sep 2025',
    readTime: '7 min read',
  },
];

const allCategories = ['All', 'CSS', 'JavaScript', 'Responsive', 'Accessibility'];

export default function Blogs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const filtersInView = useInView(filtersRef, { once: true, margin: '-40px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-40px' });

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'All' ||
        article.categories.some((cat) => cat.toLowerCase() === activeCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="section-padding animated-bg relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Insights
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            Blog &amp; Articles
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
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-[family-name:var(--font-inter)] text-base text-muted-foreground mt-5 max-w-xl mx-auto leading-relaxed"
          >
            Insights, tips, and guides on web development.
          </motion.p>
        </div>

        {/* ── Search & Filters ── */}
        <motion.div
          ref={filtersRef}
          initial={{ opacity: 0, y: 20 }}
          animate={filtersInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-10"
        >
          {/* Search Input */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="contact-input pl-10 w-full"
              aria-label="Search articles"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {allCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-gold to-gold-light text-background shadow-[var(--gold-glow)]'
                    : 'bg-gold/5 text-muted-foreground border border-gold/15 hover:border-gold/40 hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Blog Grid ── */}
        <div ref={gridRef}>
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={gridInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  className="glass card-hover gradient-border rounded-xl overflow-hidden flex flex-col"
                >
                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Category Badges */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      {article.categories.map((cat) => (
                        <span
                          key={cat}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-medium"
                        >
                          <Tag className="w-3 h-3" />
                          {cat}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-foreground mb-3 leading-snug">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                      {article.excerpt}
                    </p>

                    {/* Footer: Date + Read More */}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gold/10">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="font-[family-name:var(--font-inter)] text-xs">
                          {article.date}
                        </span>
                        <span className="text-gold/30 mx-1">·</span>
                        <span className="font-[family-name:var(--font-inter)] text-xs">
                          {article.readTime}
                        </span>
                      </div>
                      <button
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-light transition-colors duration-200 cursor-pointer group"
                      >
                        Read More
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-xl p-12 text-center"
            >
              <BookOpen className="w-12 h-12 text-gold/30 mx-auto mb-4" />
              <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-foreground mb-2">
                No articles found
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground">
                Try adjusting your search or filter to find what you&apos;re looking for.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}