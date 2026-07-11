'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2,
  Layout,
  Globe,
  Briefcase,
  User,
  GraduationCap,
  RefreshCw,
  Wrench,
  MousePointer,
  Palette,
  BarChart3,
  Search,
  Monitor,
  Settings,
  Bug,
  FileCode,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface Service {
  name: string;
  description: string;
  icon: LucideIcon;
}

const services: Service[] = [
  {
    name: 'Front-End Development',
    description: 'Building pixel-perfect, interactive front-ends with modern web technologies.',
    icon: Code2,
  },
  {
    name: 'Responsive Website Design',
    description: 'Crafting layouts that look flawless on every screen size and device.',
    icon: Layout,
  },
  {
    name: 'Landing Pages',
    description: 'High-converting, visually compelling landing pages that drive action.',
    icon: Globe,
  },
  {
    name: 'Portfolio Websites',
    description: 'Stunning personal portfolios that showcase your work and expertise.',
    icon: Briefcase,
  },
  {
    name: 'Business Websites',
    description: 'Professional corporate sites that build trust and attract clients.',
    icon: Briefcase,
  },
  {
    name: 'Personal Websites',
    description: 'Unique personal sites that reflect your identity and story.',
    icon: User,
  },
  {
    name: 'Educational Websites',
    description: 'Engaging e-learning platforms with intuitive navigation and content structure.',
    icon: GraduationCap,
  },
  {
    name: 'Website Redesign',
    description: 'Modernizing outdated websites with fresh design and improved UX.',
    icon: RefreshCw,
  },
  {
    name: 'Website Fixes',
    description: 'Quick diagnosis and resolution of layout, styling, and functionality issues.',
    icon: Wrench,
  },
  {
    name: 'JavaScript Interactions',
    description: 'Adding dynamic, interactive elements and smooth animations to your site.',
    icon: MousePointer,
  },
  {
    name: 'Bootstrap Development',
    description: 'Rapid, responsive development leveraging the Bootstrap framework.',
    icon: Palette,
  },
  {
    name: 'UI Improvements',
    description: 'Enhancing visual design, accessibility, and overall user experience.',
    icon: Palette,
  },
  {
    name: 'Performance Optimization',
    description: 'Boosting site speed, reducing load times, and improving Core Web Vitals.',
    icon: BarChart3,
  },
  {
    name: 'SEO-Friendly Front-End',
    description: 'Implementing semantic markup and best practices for search visibility.',
    icon: Search,
  },
  {
    name: 'Cross Browser Compatibility',
    description: 'Ensuring consistent rendering and functionality across all major browsers.',
    icon: Monitor,
  },
  {
    name: 'Website Maintenance',
    description: 'Ongoing support, updates, and monitoring to keep your site running smoothly.',
    icon: Settings,
  },
  {
    name: 'Bug Fixing',
    description: 'Identifying and resolving bugs with clean, well-tested code patches.',
    icon: Bug,
  },
  {
    name: 'Code Refactoring',
    description: 'Restructuring existing codebases for better readability and maintainability.',
    icon: FileCode,
  },
  {
    name: 'Website Speed Optimization',
    description: 'Advanced techniques to achieve lightning-fast page load performance.',
    icon: Zap,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding relative animated-bg"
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
            What I <span className="gradient-text-gold">Offer</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mx-auto rounded-full" />
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Comprehensive front-end solutions tailored to bring your vision to life with precision and creativity.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={visible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                variants={cardVariants}
                className="card-hover gradient-border group"
              >
                <div className="glass rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center gap-4 h-full relative overflow-hidden cursor-default">
                  {/* Hover glow overlay */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 30%, rgba(212,175,55,0.08) 0%, transparent 70%)',
                    }}
                  />

                  {/* Icon Container */}
                  <div className="relative flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[#D4AF37]/15 to-[#FFD700]/5 border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300">
                    <Icon className="w-6 h-6 text-[#D4AF37] group-hover:text-[#FFD700] transition-colors duration-300" />
                  </div>

                  {/* Service Name */}
                  <h3 className="font-[family-name:var(--font-poppins)] text-sm sm:text-base font-semibold text-foreground leading-tight relative z-10">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed relative z-10">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}