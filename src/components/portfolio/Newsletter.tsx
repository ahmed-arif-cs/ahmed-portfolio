'use client';

import { useState, useRef, FormEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Bell, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const cardInView = useInView(cardRef, { once: true, margin: '-40px' });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }
    toast.success('Successfully subscribed! 🎉', {
      description: `We'll send updates to ${email}`,
    });
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      ref={sectionRef}
      className="section-padding animated-bg relative"
    >
      <div className="max-w-3xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Newsletter
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            Stay Updated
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
            Get notified about new projects, articles, and portfolio updates.
          </motion.p>
        </div>

        {/* ── Newsletter Card ── */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 30 }}
          animate={cardInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass gradient-border rounded-2xl p-8 md:p-10"
        >
          {/* Icons Row */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/20 to-gold-accent/10 border border-gold/20 flex items-center justify-center">
              <Mail className="w-5 h-5 text-gold" />
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/20 to-gold-accent/10 border border-gold/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-gold" />
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
            <div className="newsletter-wrapper w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="contact-input"
                aria-label="Email address"
              />
              <button type="submit" className="btn-gold ripple-btn flex items-center gap-2 whitespace-nowrap cursor-pointer">
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <p className="font-[family-name:var(--font-inter)] text-xs text-muted-foreground mt-2">
              No spam, ever. Unsubscribe at any time.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}