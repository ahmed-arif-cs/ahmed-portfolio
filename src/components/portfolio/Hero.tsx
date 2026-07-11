'use client';

import { useState, useEffect, useCallback } from 'react';
import { Github, Linkedin } from 'lucide-react';

const titles = [
  'Front-End Web Developer',
  'JavaScript Developer',
  'Responsive Website Designer',
  'Creative UI Developer',
  'Modern Web Designer',
];

interface ParticleConfig {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
}

function generateParticles(count: number): ParticleConfig[] {
  const particles: ParticleConfig[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.floor(Math.random() * 5) + 2, // 2-6px
      delay: Math.random() * 8, // 0-8s
      duration: Math.floor(Math.random() * 7) + 6, // 6-12s
    });
  }
  return particles;
}

export default function Hero() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentFullTitle = titles[currentTitleIndex];

    if (!isDeleting) {
      // Typing phase
      if (displayText.length < currentFullTitle.length) {
        setDisplayText(currentFullTitle.slice(0, displayText.length + 1));
      } else {
        // Finished typing — pause then start deleting
        setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      // Deleting phase
      if (displayText.length > 0) {
        setDisplayText(currentFullTitle.slice(0, displayText.length - 1));
      } else {
        // Finished deleting — move to next title
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      }
    }
  }, [currentTitleIndex, displayText, isDeleting]);

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100;
    const timer = setInterval(tick, typingSpeed);
    return () => clearInterval(timer);
  }, [tick]);

  const particles: ParticleConfig[] = generateParticles(25);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="animated-bg min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8"
    >
      {/* Floating particles */}
      <div className="hero-bg-particles" aria-hidden="true">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16 py-20">
        {/* ===== Left Side ===== */}
        <div className="flex-1 text-center lg:text-left">
          {/* Greeting */}
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-light tracking-wide mb-2">
            Hello, I&apos;m
          </p>

          {/* Name */}
          <h1 className="font-[family-name:var(--font-poppins)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4">
            <span className="gradient-text-gold">Muhammad Ahmed</span>
          </h1>

          {/* Typing effect */}
          <div className="h-8 sm:h-9 md:h-10 flex items-center justify-center lg:justify-start mb-5">
            <span className="text-lg sm:text-xl md:text-2xl font-[family-name:var(--font-poppins)] font-medium text-foreground typing-cursor">
              {displayText}
            </span>
          </div>

          {/* Tagline */}
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
            Transforming Ideas into Beautiful, Responsive &amp; Interactive Web
            Experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8">
            <button
              onClick={() => handleScrollTo('contact')}
              className="btn-gold ripple-btn text-sm sm:text-base cursor-pointer"
            >
              Hire Me
            </button>
            <a href="#cv" className="btn-gold-outline text-sm sm:text-base inline-block text-center no-underline">
              Download CV
            </a>
            <button
              onClick={() => handleScrollTo('projects')}
              className="btn-gold-outline text-sm sm:text-base cursor-pointer"
            >
              View Projects
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <a
              href="https://github.com/ahmed-arif-cs/ahmed-arif-cs"
              target="_blank"
              rel="noopener noreferrer"
              className="share-btn"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-ahmed-761297353"
              target="_blank"
              rel="noopener noreferrer"
              className="share-btn"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* ===== Right Side — Profile Image ===== */}
        <div className="flex-shrink-0 float-animation">
          <div className="profile-image-container w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <img
              src="/profile.jpg"
              alt="Muhammad Ahmed"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}