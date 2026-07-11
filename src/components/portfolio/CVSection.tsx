'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, X } from 'lucide-react';

export default function CVSection() {
  const [showViewer, setShowViewer] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const cardInView = useInView(cardRef, { once: true, margin: '-40px' });

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/profile.jpg';
    link.download = 'Muhammad_Ahmed_Resume.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="cv"
      ref={sectionRef}
      className="section-padding animated-bg relative"
    >
      <div className="max-w-4xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Resume
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            My Resume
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
            View or download my complete resume.
          </motion.p>
        </div>

        {/* ── CV Card ── */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 30 }}
          animate={cardInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass gradient-border rounded-2xl p-8 md:p-10"
        >
          {/* Document Icon + Info */}
          <div className="flex flex-col items-center gap-5 mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold/20 to-gold-accent/10 border border-gold/20 flex items-center justify-center">
              <FileText className="w-10 h-10 text-gold" />
            </div>
            <div className="text-center">
              <h3 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-foreground mb-1">
                Muhammad Ahmed — Resume
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground">
                Front-End Web Developer
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setShowViewer(true)}
              className="btn-gold ripple-btn flex items-center gap-2 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              View CV
            </button>
            <button
              onClick={handleDownload}
              className="btn-gold-outline flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download CV
            </button>
          </div>
        </motion.div>

        {/* ── Inline CV Viewer ── */}
        <AnimatePresence>
          {showViewer && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="mt-8 overflow-hidden"
            >
              <div className="glass gradient-border rounded-2xl overflow-hidden">
                {/* Viewer Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gold/15">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-gold" />
                    <span className="font-[family-name:var(--font-poppins)] text-sm font-medium text-foreground">
                      Resume Viewer
                    </span>
                  </div>
                  <button
                    onClick={() => setShowViewer(false)}
                    className="w-9 h-9 rounded-lg border border-gold/20 bg-gold/5 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/40 transition-all duration-200 cursor-pointer"
                    aria-label="Close viewer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Viewer Body */}
                <div className="cv-iframe-container">
                  <div className="w-full h-full flex flex-col items-center justify-center bg-background/50 p-8 text-center">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gold/15 to-gold-accent/5 border border-gold/20 flex items-center justify-center mb-6">
                      <FileText className="w-12 h-12 text-gold/60" />
                    </div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-foreground mb-3">
                      PDF Viewer
                    </h4>
                    <p className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground max-w-md leading-relaxed">
                      PDF viewer will display your CV here. Upload your CV PDF to enable this feature.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}