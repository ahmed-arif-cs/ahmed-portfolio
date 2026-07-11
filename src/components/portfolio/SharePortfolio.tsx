'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Linkedin,
  MessageCircle,
  Facebook,
  Twitter,
  Send,
  Mail,
  Link,
  Copy,
  Check,
} from 'lucide-react';

const shareLinks = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    getUrl: (url: string, title: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    getUrl: (url: string, title: string) =>
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    name: 'Facebook',
    icon: Facebook,
    getUrl: (url: string, title: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    name: 'Twitter / X',
    icon: Twitter,
    getUrl: (url: string, title: string) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    name: 'Telegram',
    icon: Send,
    getUrl: (url: string, title: string) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    name: 'Email',
    icon: Mail,
    getUrl: (url: string, title: string) =>
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this portfolio: ${url}`)}`,
  },
];

export default function SharePortfolio() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const cardInView = useInView(cardRef, { once: true, margin: '-40px' });

  const portfolioUrl = typeof window !== 'undefined' ? window.location.href : '';
  const portfolioTitle = 'Muhammad Ahmed — Front-End Web Developer Portfolio';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = portfolioUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="share"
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
            Spread the Word
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            Share My Portfolio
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
            Help others discover my work by sharing this portfolio.
          </motion.p>
        </div>

        {/* ── Share Card ── */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 30 }}
          animate={cardInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass gradient-border rounded-2xl p-8 md:p-10"
        >
          {/* Link Preview */}
          <div className="flex items-center gap-3 mb-8 p-3 rounded-lg bg-gold/5 border border-gold/10">
            <Link className="w-5 h-5 text-gold flex-shrink-0" />
            <span className="font-[family-name:var(--font-inter)] text-sm text-muted-foreground truncate">
              {portfolioUrl || 'https://your-portfolio-url.com'}
            </span>
          </div>

          {/* Share Buttons Row */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {shareLinks.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.getUrl(portfolioUrl, portfolioTitle)}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={cardInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.07 }}
                className="share-btn group"
                aria-label={`Share on ${item.name}`}
                title={`Share on ${item.name}`}
              >
                <item.icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
              </motion.a>
            ))}

            {/* Copy Link Button */}
            <motion.button
              type="button"
              onClick={handleCopyLink}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={cardInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + shareLinks.length * 0.07 }}
              className={`share-btn group cursor-pointer transition-colors duration-300 ${copied ? 'border-green-500/50 bg-green-500/10' : ''}`}
              aria-label="Copy portfolio link"
              title="Copy portfolio link"
            >
              {copied ? (
                <Check className="w-5 h-5 text-green-500 transition-transform duration-200 group-hover:scale-110" />
              ) : (
                <Copy className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
              )}
            </motion.button>
          </div>

          {/* Copy Feedback */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={copied ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="font-[family-name:var(--font-inter)] text-sm text-green-500 text-center mt-5"
          >
            ✓ Link copied to clipboard!
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}