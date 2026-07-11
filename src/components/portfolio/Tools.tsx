'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2,
  GitBranch,
  Github,
  Chrome,
  Terminal,
  Figma,
  Palette,
  Send,
  MessageSquare,
  Type,
  LetterText,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Tool {
  name: string;
  icon: LucideIcon | string;
  emoji?: string;
  description: string;
  color: string;
}

const toolsData: Tool[] = [
  {
    name: 'VS Code',
    icon: Code2,
    description: 'My primary code editor for web development with rich extensions and integrated terminal.',
    color: '#007ACC',
  },
  {
    name: 'Git',
    icon: GitBranch,
    description: 'Version control system for tracking changes and collaborating on projects.',
    color: '#F05032',
  },
  {
    name: 'GitHub',
    icon: Github,
    description: 'Code hosting platform for version control, collaboration, and open-source contributions.',
    color: '#8B5CF6',
  },
  {
    name: 'Chrome DevTools',
    icon: Chrome,
    description: 'Browser developer tools for debugging, profiling, and optimizing web applications.',
    color: '#4285F4',
  },
  {
    name: 'Linux',
    icon: Terminal,
    description: 'Open-source operating system for development, server management, and system administration.',
    color: '#FCC624',
  },
  {
    name: 'Linux Terminal',
    icon: Terminal,
    description: 'Command-line interface for executing commands, scripting, and system control.',
    color: '#4EAA25',
  },
  {
    name: 'Figma',
    icon: Figma,
    description: 'Collaborative design tool for creating UI/UX mockups, prototypes, and design systems.',
    color: '#A259FF',
  },
  {
    name: 'Canva',
    icon: Palette,
    description: 'Graphic design platform for creating social media graphics, presentations, and posters.',
    color: '#00C4CC',
  },
  {
    name: 'Postman',
    icon: Send,
    description: 'API testing and development platform for building, testing, and documenting APIs.',
    color: '#FF6C37',
  },
  {
    name: 'ChatGPT',
    icon: MessageSquare,
    description: 'AI-powered assistant for coding help, debugging, learning, and content generation.',
    color: '#10A37F',
  },
  {
    name: 'Google Fonts',
    icon: Type,
    description: 'Free library of web fonts for enhancing typography and visual identity in projects.',
    color: '#4285F4',
  },
  {
    name: 'Font Awesome',
    icon: LetterText,
    description: 'Icon library and toolkit with thousands of scalable vector icons for web projects.',
    color: '#528DD7',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export default function Tools() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section
      id="tools"
      ref={sectionRef}
      className="section-padding relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-12 reveal ${visible ? 'visible' : ''}`}
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Tools I{' '}
            <span className="gradient-text-gold">Use</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mx-auto rounded-full" />
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            The essential tools and platforms that power my daily development workflow and boost productivity.
          </p>
        </motion.div>

        {/* Tools Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={visible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {toolsData.map((tool) => {
            const IconComponent = typeof tool.icon === 'function' ? tool.icon : null;

            return (
              <motion.div
                key={tool.name}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative"
              >
                <div className="glass card-hover rounded-2xl p-5 h-full flex flex-col gap-3 relative overflow-hidden">
                  {/* Hover glow effect */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                    style={{
                      boxShadow: `0 0 30px ${tool.color}30, 0 0 60px ${tool.color}15, inset 0 0 30px ${tool.color}08`,
                    }}
                  />

                  {/* Top gradient line on hover */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"
                    style={{ background: `linear-gradient(90deg, transparent, ${tool.color}, transparent)` }}
                  />

                  {/* Icon & Name Row */}
                  <div className="flex items-center gap-3 relative z-10">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                      style={{
                        background: `${tool.color}15`,
                        border: `1px solid ${tool.color}25`,
                      }}
                    >
                      {IconComponent ? (
                        <IconComponent
                          className="w-5 h-5 transition-colors duration-300"
                          style={{ color: tool.color }}
                        />
                      ) : (
                        <span className="text-xl">{tool.emoji}</span>
                      )}
                    </div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-foreground group-hover:text-[#D4AF37] transition-colors duration-300">
                      {tool.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed relative z-10 flex-1">
                    {tool.description}
                  </p>

                  {/* Bottom decorative bar */}
                  <div className="flex items-center gap-1 mt-auto pt-1 relative z-10">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="h-1 rounded-full transition-all duration-500 group-hover:w-full"
                        style={{
                          width: `${8 - i * 2}px`,
                          background: `${tool.color}${i === 0 ? '80' : i === 1 ? '50' : '30'}`,
                          transitionDelay: `${i * 100}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}