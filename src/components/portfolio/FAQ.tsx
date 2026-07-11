'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'What services do you offer as a Front-End Developer?',
    answer:
      'I offer a comprehensive range of front-end development services including responsive website design, landing page creation, portfolio and business website development, website redesign, JavaScript interactions and animations, UI/UX improvements, performance optimization, cross-browser compatibility, SEO-friendly markup, bug fixing, code refactoring, and ongoing website maintenance. Every project is crafted with clean code and modern best practices.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer:
      'I specialize in HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS, Bootstrap, and Git. I also work with Framer Motion for animations, Shadcn/UI for component libraries, and various build tools. My toolkit is always expanding as I continuously learn and adopt new technologies that improve development workflow and user experience.',
  },
  {
    question: 'Do you offer responsive web design?',
    answer:
      'Absolutely! Responsive web design is at the core of everything I build. Every project I deliver is designed mobile-first and thoroughly tested across a wide range of devices — from small smartphones to ultra-wide desktop monitors. I use fluid layouts, flexible grids, and media queries to ensure your website looks stunning and functions perfectly on every screen size.',
  },
  {
    question: 'How long does it take to complete a project?',
    answer:
      'Project timelines vary based on complexity and scope. A simple landing page can be completed in 3–5 business days, while a multi-page business website typically takes 1–3 weeks. More complex projects with custom animations, integrations, or extensive features may take 3–6 weeks. I always provide a detailed timeline estimate during our initial consultation so you know exactly what to expect.',
  },
  {
    question: 'What is your pricing structure?',
    answer:
      'My pricing is project-based and tailored to your specific needs. I consider factors like project complexity, number of pages, required features, and timeline. I offer competitive rates that reflect the quality and attention to detail I bring to every project. After discussing your requirements, I provide a transparent, no-surprise quote. I also offer flexible payment plans for larger projects.',
  },
  {
    question: 'Do you provide website maintenance services?',
    answer:
      'Yes, I offer ongoing website maintenance packages to keep your site running smoothly. This includes regular updates, security checks, performance monitoring, bug fixes, content updates, and compatibility updates. I offer monthly and quarterly maintenance plans so you can choose the level of support that fits your needs and budget.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Definitely! Website redesign is one of my specialties. I analyze your existing site, identify areas for improvement in design, performance, and user experience, and then create a modern, refreshed version that aligns with current design trends. I preserve your existing content and SEO value while giving your site a completely new, premium look and feel.',
  },
  {
    question: 'Do you work with design files from Figma or Canva?',
    answer:
      'Yes! I regularly work with design files from Figma, Canva, Adobe XD, and Sketch. If you have a design ready, I can convert it into a pixel-perfect, fully responsive website. I pay close attention to every detail — typography, spacing, colors, and interactions — to ensure the final product matches your design vision exactly.',
  },
  {
    question: 'What is your approach to SEO?',
    answer:
      'I implement SEO best practices directly into the front-end code. This includes semantic HTML markup, proper heading hierarchy, meta tags, Open Graph tags, structured data, optimized images with alt attributes, clean URL structures, fast loading times, and mobile-first design. While I focus on technical SEO, I ensure your site has a solid foundation for search engine visibility from day one.',
  },
  {
    question: 'Do you offer cross-browser compatibility?',
    answer:
      'Yes, every website I build is thoroughly tested across all major browsers including Chrome, Firefox, Safari, Edge, and Opera on both desktop and mobile platforms. I use progressive enhancement techniques and feature detection to ensure consistent rendering and functionality. Your website will look and perform great regardless of which browser your visitors use.',
  },
  {
    question: 'Can you add JavaScript interactions to my website?',
    answer:
      'Absolutely! Interactive elements are what bring a website to life. I can add smooth scroll animations, hover effects, carousel sliders, modal dialogs, form validations, dynamic content loading, parallax effects, and much more. I use modern JavaScript and libraries like Framer Motion to create engaging, performant interactions that enhance the user experience without sacrificing speed.',
  },
  {
    question: 'Do you build landing pages?',
    answer:
      'Yes, landing pages are one of my core offerings. I design and develop high-converting, visually compelling landing pages that capture attention and drive action. Whether you need a page for a product launch, marketing campaign, lead generation, or event promotion, I create focused, optimized landing pages that align with your goals and brand identity.',
  },
  {
    question: 'What is your process for starting a new project?',
    answer:
      'My process starts with a discovery call to understand your goals, target audience, and requirements. Next, I create a detailed project plan and timeline. Once approved, I move into design and development, keeping you informed with regular updates and progress previews. After development, I conduct thorough testing and quality assurance. Finally, I deliver the completed project with documentation and provide post-launch support to ensure everything runs smoothly.',
  },
  {
    question: 'Can I see examples of your previous work?',
    answer:
      'Of course! You can explore my portfolio right here on this website, where I showcase a selection of my best projects with detailed descriptions and live demos. Each project demonstrates my skills in design, development, and problem-solving. If you\'d like to see more specific examples related to your project type, feel free to ask during our consultation.',
  },
  {
    question: 'Do you provide source code after project completion?',
    answer:
      'Yes, you receive complete ownership of all source code upon project completion. I deliver clean, well-organized, and properly commented code along with a comprehensive README file with setup instructions. You have full rights to use, modify, and distribute the code as you see fit. I also provide the project in a Git repository for easy version control and collaboration.',
  },
  {
    question: 'How do you handle project communication?',
    answer:
      'I believe clear, consistent communication is key to a successful project. I provide regular progress updates, share preview links for feedback, and am available via email, WhatsApp, or your preferred messaging platform. I typically schedule check-in calls at key milestones to ensure we\'re aligned. You\'ll never be left wondering about the status of your project.',
  },
  {
    question: 'Are you available for freelance work?',
    answer:
      'Yes, I am available for freelance projects! I work with individuals, startups, agencies, and businesses of all sizes. Whether you need a complete website, a specific feature, or ongoing development support, I\'m happy to discuss how I can help. I maintain a flexible schedule to accommodate different project timelines and time zones.',
  },
  {
    question: 'What makes your development approach unique?',
    answer:
      'My approach combines technical excellence with creative design sensibility. I focus on writing clean, maintainable code that performs exceptionally well. Every project gets my full attention to detail — from pixel-perfect implementations to smooth micro-interactions. I also prioritize accessibility, SEO, and performance optimization as standard practices rather than afterthoughts. I treat every project as if it were my own.',
  },
  {
    question: 'Do you offer any post-launch support?',
    answer:
      'Yes, I provide post-launch support to ensure your website continues to perform flawlessly. This includes a complimentary bug-fix period after launch, where I address any issues that may arise. I also offer extended support packages for ongoing maintenance, updates, and enhancements. My goal is to build a long-term relationship and ensure your website remains current and effective.',
  },
  {
    question: 'How can I get in touch with you?',
    answer:
      'You can reach me through several channels! Feel free to send me an email at ahmed.arif.cs@gmail.com, give me a call or WhatsApp at +92 303 6510712, or connect with me on LinkedIn and GitHub. You can also use the contact form right here on this website. I typically respond within 24 hours and look forward to discussing your project ideas.',
  },
  {
    question: 'What is your educational background?',
    answer:
      'I have a strong foundation in Computer Science, with focused studies in web development, programming, and software engineering. I continuously expand my knowledge through online courses, workshops, and hands-on project work. My educational journey, combined with practical experience, enables me to approach problems analytically and deliver solutions that are both technically sound and user-friendly.',
  },
  {
    question: 'Are you open to collaboration on open-source projects?',
    answer:
      'Absolutely! I am passionate about the open-source community and actively welcome collaboration opportunities. Whether it\'s contributing to existing projects, building new tools, or improving documentation, I enjoy giving back to the developer community. If you have an open-source project you\'d like to collaborate on, feel free to reach out — I\'d love to hear about it and explore how we can work together.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headingInView = useInView(headingRef, { once: true, margin: '-60px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (isInView) {
      const hash = window.location.hash;
      if (hash === '#faq') {
        const timer = setTimeout(() => {
          sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [isInView]);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="section-padding relative animated-bg"
    >
      <div className="max-w-4xl mx-auto">
        {/* ── Section Heading ── */}
        <div ref={headingRef} className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-inter)] text-sm uppercase tracking-[0.25em] text-gold font-semibold mb-3"
          >
            Common Questions
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text-gold gold-glow-text"
          >
            Frequently Asked Questions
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
            className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base"
          >
            Find answers to the most common questions about my services, process, and how we can work together.
          </motion.p>
        </div>

        {/* ── FAQ Accordion List ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-3"
        >
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="gradient-border"
              >
                <div className="glass rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-[var(--gold-glow)]">
                  {/* Question Button */}
                  <button
                    onClick={() => handleToggle(index)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-[family-name:var(--font-poppins)] text-sm sm:text-base font-semibold text-foreground group-hover:text-gold transition-colors duration-300 leading-relaxed">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`faq-icon flex-shrink-0 w-5 h-5 text-gold ${isOpen ? 'open' : ''}`}
                    />
                  </button>

                  {/* Answer Content */}
                  <div className={`faq-content ${isOpen ? 'open' : ''}`}>
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                      <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-4" />
                      <p className="font-[family-name:var(--font-inter)] text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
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