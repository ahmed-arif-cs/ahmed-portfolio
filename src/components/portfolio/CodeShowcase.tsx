'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Code2,
  FileCode,
  Braces,
  Terminal,
  Copy,
  Check,
} from 'lucide-react';

/* ================================================================== */
/*  Data                                                               */
/* ================================================================== */

interface CodeSnippet {
  id: string;
  label: string;
  filename: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  code: string;
}

const SNIPPETS: CodeSnippet[] = [
  {
    id: 'html',
    label: 'HTML',
    filename: 'index.html',
    icon: FileCode,
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport"
    content="width=device-width, initial-scale=1.0" />
  <title>Accessible Page</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header role="banner">
    <nav aria-label="Main Navigation">
      <a href="#main" class="sr-only">
        Skip to content
      </a>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
  <main id="main">
    <section aria-labelledby="heading">
      <h1 id="heading">Welcome</h1>
      <p>Semantic, accessible markup.</p>
    </section>
  </main>
</body>
</html>`,
  },
  {
    id: 'css',
    label: 'CSS',
    filename: 'styles.css',
    icon: Braces,
    code: `:root {
  --color-primary: #D4AF37;
  --color-bg: #0B0B0B;
  --color-text: #F5E6A9;
  --radius-lg: 1rem;
  --transition: 0.3s ease;
}

.container {
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: 1.5rem;
}

.card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-lg);
  padding: 2rem;
  transition: transform var(--transition),
    box-shadow var(--transition);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 30px
    rgba(212, 175, 55, 0.3);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
  },
  {
    id: 'js',
    label: 'JavaScript',
    filename: 'app.js',
    icon: Terminal,
    code: `// Modular component architecture
const createCard = ({ title, description }) => {
  const card = document.createElement("article");
  card.className = "card";
  card.setAttribute("role", "article");

  card.innerHTML = \`
    <h3>\${title}</h3>
    <p>\${description}</p>
  \`;

  return card;
};

// Intersection Observer for scroll animations
const observeElements = (selector) => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(selector)
    .forEach((el) => observer.observe(el));
};

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  observeElements(".reveal");
  console.log("Application initialized.");
});`,
  },
];

/* ================================================================== */
/*  Simple Syntax Highlighting (colored spans)                          */
/* ================================================================== */

function highlightCode(code: string): string {
  return code
    // HTML tags
    .replace(
      /(&lt;\/?)([\w-]+)/g,
      '$1<span class="text-red-400">$2</span>'
    )
    // Attributes in HTML tags
    .replace(
      /\s([\w-]+)=/g,
      ' <span class="text-amber-300">$1</span>='
    )
    // Strings
    .replace(
      /(["'`])(?:(?!\1).)*?\1/g,
      '<span class="text-emerald-400">$&</span>'
    )
    // Comments (single-line)
    .replace(
      /(\/\/.*$)/gm,
      '<span class="text-foreground/30">$1</span>'
    )
    // CSS properties (word before colon inside blocks)
    .replace(
      /^\s+([\w-]+)\s*:/gm,
      '$&'.replace(/([\w-]+)\s*:/, '<span class="text-sky-300">$1</span>:')
    )
    // Keywords
    .replace(
      /\b(const|let|var|function|return|if|else|new|class|import|export|from|document|window|console|addEventListener|querySelector|querySelectorAll|forEach|entries|target|classList|isIntersecting|threshold|innerHTML|className|setAttribute|createElement|log|DOMContentLoaded|unobserve|observe)\b/g,
      '<span class="text-purple-400">$1</span>'
    );
}

/* ================================================================== */
/*  Animation Variants                                                 */
/* ================================================================== */

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

const codeBlockVariants = {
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

export default function CodeShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [activeTab, setActiveTab] = useState<string>('html');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSnippet = SNIPPETS.find((s) => s.id === activeTab) ?? SNIPPETS[0];

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API may not be available in all contexts
    }
  };

  return (
    <section
      id="code-showcase"
      ref={sectionRef}
      className="section-padding animated-bg relative"
      aria-label="Code Showcase"
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            Code Quality
          </span>
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold sm:text-4xl lg:text-5xl">
            My Coding{' '}
            <span className="gradient-text-gold">Style</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Clean, semantic, and maintainable code is the foundation of every great project.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          variants={codeBlockVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-4 flex gap-2"
          role="tablist"
          aria-label="Code snippet tabs"
        >
          {SNIPPETS.map((snippet) => {
            const Icon = snippet.icon;
            const isActive = activeTab === snippet.id;
            return (
              <button
                key={snippet.id}
                onClick={() => setActiveTab(snippet.id)}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${snippet.id}`}
                className={`
                  flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium
                  transition-all duration-300
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-gold
                  ${
                    isActive
                      ? 'bg-gold text-[#0B0B0B] shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                      : 'bg-gold/5 text-foreground/60 hover:bg-gold/10 hover:text-gold'
                  }
                `}
              >
                <Icon size={16} />
                {snippet.label}
              </button>
            );
          })}
        </motion.div>

        {/* Code Block */}
        <motion.div
          variants={codeBlockVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className="overflow-hidden rounded-2xl border border-gold/20 shadow-[0_0_30px_rgba(212,175,55,0.08)]">
            {/* Filename Tab Bar */}
            <div className="flex items-center justify-between border-b border-gold/15 bg-[#1a1a1a] px-4 py-3 dark:bg-[#0d0d0d]">
              <div className="flex items-center gap-2 text-sm text-foreground/50">
                <Code2 size={14} className="text-gold/60" />
                <span className="font-mono">{activeSnippet.filename}</span>
              </div>
              <button
                onClick={() => handleCopy(activeSnippet.code, activeSnippet.id)}
                className="
                  flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs
                  text-foreground/50 transition-colors duration-200
                  hover:bg-gold/10 hover:text-gold
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-gold
                "
                aria-label="Copy code"
              >
                {copiedId === activeSnippet.id ? (
                  <>
                    <Check size={13} className="text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                id={`panel-${activeTab}`}
                role="tabpanel"
                className="
                  max-h-[500px] overflow-y-auto bg-[#1a1a1a] p-6
                  scrollbar-thin scrollbar-thumb-gold/30 scrollbar-track-transparent
                  dark:bg-[#0d0d0d]
                "
              >
                <pre className="font-mono text-sm leading-relaxed text-foreground/80 sm:text-[13px]">
                  <code
                    dangerouslySetInnerHTML={{
                      __html: highlightCode(activeSnippet.code),
                    }}
                  />
                </pre>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}