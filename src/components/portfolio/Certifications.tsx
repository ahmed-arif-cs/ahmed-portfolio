'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ExternalLink, Calendar, BadgeCheck, Clock } from 'lucide-react';

/* ================================================================== */
/*  Data                                                               */
/* ================================================================== */

const CERTIFICATIONS = [
  {
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta / Coursera',
    date: '2024',
    status: 'completed' as const,
    href: 'https://coursera.org',
  },
  {
    title: 'HTML, CSS, and JavaScript for Web Developers',
    issuer: 'Coursera / Johns Hopkins',
    date: '2024',
    status: 'completed' as const,
    href: 'https://coursera.org',
  },
  {
    title: 'Python for Everybody Specialization',
    issuer: 'Coursera / University of Michigan',
    date: '2024',
    status: 'completed' as const,
    href: 'https://coursera.org',
  },
  {
    title: 'GitHub Skills: Introduction to GitHub',
    issuer: 'GitHub',
    date: '2024',
    status: 'completed' as const,
    href: 'https://github.com',
  },
  {
    title: 'Responsive Web Design Certification',
    issuer: 'freeCodeCamp',
    date: '2024',
    status: 'completed' as const,
    href: 'https://freecodecamp.org',
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'In Progress',
    status: 'in-progress' as const,
    href: 'https://freecodecamp.org',
  },
];

/* ================================================================== */
/*  Animation Variants                                                 */
/* ================================================================== */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' as const },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

/* ================================================================== */
/*  Component                                                          */
/* ================================================================== */

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="section-padding animated-bg relative"
      aria-label="Certifications"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            Learning
          </span>
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold sm:text-4xl lg:text-5xl">
            Certifications &{' '}
            <span className="gradient-text-gold">Courses</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Continuous learning is at the heart of what I do. Here are the credentials that shape my expertise.
          </p>
        </motion.div>

        {/* Certification Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div key={cert.title} variants={itemVariants}>
              <div className="gradient-border h-full">
                <div className="glass card-hover flex h-full flex-col rounded-2xl p-6">
                  {/* Top row: Icon + Status Badge */}
                  <div className="mb-4 flex items-start justify-between">
                    <div
                      className="
                        flex h-12 w-12 items-center justify-center rounded-xl
                        bg-gold/10 text-gold
                      "
                    >
                      <Award size={24} />
                    </div>
                    {cert.status === 'completed' ? (
                      <span
                        className="
                          flex items-center gap-1.5 rounded-full
                          bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500
                        "
                      >
                        <BadgeCheck size={13} />
                        Completed
                      </span>
                    ) : (
                      <span
                        className="
                          flex items-center gap-1.5 rounded-full
                          bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-500
                        "
                      >
                        <Clock size={13} />
                        In Progress
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-poppins)] mb-2 text-base font-bold leading-tight text-foreground">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <p className="mb-1 text-sm font-medium text-gold/80">{cert.issuer}</p>

                  {/* Date */}
                  <div className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar size={12} />
                    <span>{cert.date}</span>
                  </div>

                  {/* Spacer */}
                  <div className="mt-auto" />

                  {/* View Certificate Link */}
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex items-center gap-2 text-sm font-medium text-gold
                      transition-colors duration-200 hover:text-gold-light
                      focus:outline-none focus-visible:underline
                    "
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}