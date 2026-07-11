'use client';

import { useState, useRef, FormEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Mail,
  Bell,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  TrendingUp,
  Shield,
  Rss,
  Rocket,
  Lightbulb,
  Trophy,
} from 'lucide-react';
import { toast } from 'sonner';

/* ────────────────────────────────────────────
   Feature list with dedicated lucide icons
   ──────────────────────────────────────────── */
const FEATURES: { icon: React.ElementType; text: string }[] = [
  { icon: Rocket, text: 'New project launches with case studies' },
  { icon: Lightbulb, text: 'Web development tips, tricks & tutorials' },
  { icon: BookOpen, text: 'Exclusive behind-the-scenes content' },
  { icon: Trophy, text: 'Early access to open-source projects' },
  { icon: TrendingUp, text: 'Monthly developer insights & trends' },
];

/* ────────────────────────────────────────────
   Animation variants
   ──────────────────────────────────────────── */
const headingVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: d, ease: 'easeOut' as const },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (d: number) => ({
    opacity: 1,
    transition: { duration: 0.5, delay: d },
  }),
};

/* ────────────────────────────────────────────
   Floating geometric shape — animated deco
   ──────────────────────────────────────────── */
function FloatingShape({
  children,
  className,
  delay = 0,
  duration = 6,
}: {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
    >
      <motion.div
        animate={{
          y: [0, -18, 0, 14, 0],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          delay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ────────────────────────────────────────────
   CSS-only sparkle dots
   ──────────────────────────────────────────── */
function SparkleField() {
  const sparkles = Array.from({ length: 12 }, (_, i) => {
    const left = ((i * 37 + 13) % 100);
    const top = ((i * 23 + 7) % 100);
    const size = 2 + (i % 3);
    const delay = i * 0.4;
    const dur = 2.5 + (i % 3) * 0.5;
    return { left, top, size, delay, dur, key: i };
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((s) => (
        <span
          key={s.key}
          className="absolute rounded-full bg-[#D4AF37]/40"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animation: `sparkle-pulse ${s.dur}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes sparkle-pulse {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}

/* ════════════════════════════════════════════
   Newsletter Section
   ════════════════════════════════════════════ */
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
    toast.success('Successfully subscribed!', {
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
      {/* ── Section Heading ── */}
      <div ref={headingRef} className="text-center mb-12">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          custom={0}
          className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
        >
          Newsletter
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          custom={0.1}
          className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
        >
          Stay Updated
        </motion.h2>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          custom={0.2}
          className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
        />

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          custom={0.3}
          className="font-[family-name:var(--font-inter)] text-base text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          Subscribe to stay in the loop with my latest projects, articles, and
          portfolio updates delivered straight to your inbox.
        </motion.p>
      </div>

      {/* ── Premium Subscription Card ── */}
      <motion.div
        ref={cardRef}
        variants={fadeUp}
        initial="hidden"
        animate={cardInView ? 'visible' : 'hidden'}
        custom={0.15}
        className="gradient-border rounded-2xl overflow-hidden max-w-5xl mx-auto"
      >
        <div className="glass rounded-2xl relative overflow-hidden">
          {/* Subtle animated gradient background */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              background: [
                'linear-gradient(135deg, rgba(212,175,55,0.06) 0%, transparent 60%)',
                'linear-gradient(225deg, rgba(212,175,55,0.10) 0%, transparent 50%)',
                'linear-gradient(315deg, rgba(212,175,55,0.04) 0%, transparent 65%)',
                'linear-gradient(135deg, rgba(212,175,55,0.06) 0%, transparent 60%)',
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut' as const,
            }}
          />

          {/* ── Floating Geometric Shapes (right decoration) ── */}
          <div className="absolute top-6 right-6 w-40 h-40 md:w-56 md:h-56 pointer-events-none hidden md:block">
            {/* Circle */}
            <FloatingShape
              className="absolute top-0 right-0 w-10 h-10"
              delay={0.5}
              duration={7}
            >
              <div className="w-10 h-10 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/5" />
            </FloatingShape>

            {/* Diamond */}
            <FloatingShape
              className="absolute bottom-8 left-4"
              delay={0.8}
              duration={8}
            >
              <div className="w-6 h-6 rotate-45 border border-[#FFD700]/20 bg-[#FFD700]/5 rounded-sm" />
            </FloatingShape>

            {/* Small circle */}
            <FloatingShape
              className="absolute top-16 left-8"
              delay={1.2}
              duration={6}
            >
              <div className="w-4 h-4 rounded-full border border-[#D4AF37]/15 bg-[#D4AF37]/5" />
            </FloatingShape>

            {/* Large diamond */}
            <FloatingShape
              className="absolute bottom-2 right-8"
              delay={0.3}
              duration={9}
            >
              <div className="w-8 h-8 rotate-45 border border-[#D4AF37]/15 bg-[#D4AF37]/5 rounded-sm" />
            </FloatingShape>

            {/* Tiny circle */}
            <FloatingShape
              className="absolute top-8 right-16"
              delay={1.5}
              duration={5.5}
            >
              <div className="w-3 h-3 rounded-full bg-[#D4AF37]/20" />
            </FloatingShape>

            {/* CSS Sparkle field */}
            <SparkleField />
          </div>

          {/* ── Card Content ── */}
          <div className="relative z-10 p-6 md:p-10 lg:p-12 flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left Content Area */}
            <div className="flex-1 min-w-0">
              {/* Badge */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                animate={cardInView ? 'visible' : 'hidden'}
                custom={0.25}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 mb-6"
              >
                <Bell className="w-3.5 h-3.5 text-gold" />
                <span className="font-[family-name:var(--font-inter)] text-xs font-semibold text-gold tracking-wide uppercase">
                  Stay Connected
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h3
                variants={fadeUp}
                initial="hidden"
                animate={cardInView ? 'visible' : 'hidden'}
                custom={0.3}
                className="font-[family-name:var(--font-poppins)] text-2xl md:text-3xl font-bold text-foreground leading-snug mb-4"
              >
                Get Notified About{' '}
                <span className="gradient-text-gold">
                  New Projects, Articles &amp; Portfolio Updates
                </span>
              </motion.h3>

              {/* Description */}
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate={cardInView ? 'visible' : 'hidden'}
                custom={0.4}
                className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground leading-relaxed mb-8 max-w-xl"
              >
                Join 500+ developers and tech enthusiasts who get exclusive access
                to my latest work, web development insights, and behind-the-scenes
                content. No spam, ever.
              </motion.p>

              {/* Feature List */}
              <div className="space-y-3 mb-8">
                {FEATURES.map((feature, idx) => (
                  <motion.div
                    key={feature.text}
                    variants={fadeUp}
                    initial="hidden"
                    animate={cardInView ? 'visible' : 'hidden'}
                    custom={0.45 + idx * 0.07}
                    className="flex items-center gap-3 group"
                  >
                    <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-[#D4AF37]/15 to-[#FFD700]/5 border border-[#D4AF37]/20 flex items-center justify-center group-hover:border-[#D4AF37]/40 transition-colors duration-300">
                      <feature.icon className="w-3.5 h-3.5 text-gold" />
                    </div>
                    <span className="font-[family-name:var(--font-inter)] text-sm text-foreground/80 group-hover:text-foreground transition-colors duration-200">
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Privacy Note */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                animate={cardInView ? 'visible' : 'hidden'}
                custom={0.85}
                className="flex items-center gap-2"
              >
                <Shield className="w-3.5 h-3.5 text-gold/60 flex-shrink-0" />
                <span className="font-[family-name:var(--font-inter)] text-xs text-muted-foreground">
                  We respect your privacy. Unsubscribe anytime.
                </span>
              </motion.div>
            </div>

            {/* Right Form Area */}
            <div className="lg:w-[340px] xl:w-[380px] flex-shrink-0">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={cardInView ? 'visible' : 'hidden'}
                custom={0.5}
                className="glass rounded-xl p-6 border border-[#D4AF37]/10 lg:sticky lg:top-32"
              >
                {/* Form header icon */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#FFD700] flex items-center justify-center shadow-lg shadow-[#D4AF37]/20">
                    <Mail className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-foreground">
                      Subscribe Now
                    </h4>
                    <p className="font-[family-name:var(--font-inter)] text-xs text-muted-foreground">
                      Free forever, no credit card required
                    </p>
                  </div>
                </div>

                {/* Email Form */}
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="newsletter-wrapper flex-col sm:flex-row w-full">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="contact-input flex-1"
                      aria-label="Email address"
                    />
                    <button
                      type="submit"
                      className="btn-gold ripple-btn flex items-center justify-center gap-2 w-full sm:w-auto whitespace-nowrap cursor-pointer"
                    >
                      Subscribe
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>

                {/* Subscriber Count */}
                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  animate={cardInView ? 'visible' : 'hidden'}
                  custom={0.7}
                  className="flex items-center justify-center gap-2 mt-5 pt-5 border-t border-[#D4AF37]/10"
                >
                  <div className="relative flex items-center justify-center">
                    <Users className="w-4 h-4 text-gold" />
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  <span className="font-[family-name:var(--font-inter)] text-xs font-medium text-gold/80">
                    Join 500+ subscribers
                  </span>
                </motion.div>

                {/* Extra trust signals */}
                <div className="flex items-center justify-center gap-4 mt-3">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-500/70" />
                    <span className="font-[family-name:var(--font-inter)] text-[11px] text-muted-foreground">
                      No spam
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-500/70" />
                    <span className="font-[family-name:var(--font-inter)] text-[11px] text-muted-foreground">
                      Weekly digest
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Rss className="w-3 h-3 text-gold/50" />
                    <span className="font-[family-name:var(--font-inter)] text-[11px] text-muted-foreground">
                      RSS available
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}