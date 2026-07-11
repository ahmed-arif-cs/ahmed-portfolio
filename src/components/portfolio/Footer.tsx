"use client";

import { useCallback } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUp,
  Heart,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const MORE_LINKS = [
  { label: "Education", href: "#education" },
  { label: "Journey", href: "#journey" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Blog", href: "#blog" },
  { label: "FAQ", href: "#faq" },
];

const SERVICES = [
  "Front-End Development",
  "Responsive Design",
  "Landing Pages",
  "Portfolio Websites",
  "Performance Optimization",
  "SEO-Friendly",
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/ahmed-arif-cs/ahmed-arif-cs",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-ahmed-761297353",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:ahmed.arif.cs@gmail.com",
    icon: Mail,
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function smoothScrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

/* ------------------------------------------------------------------ */
/*  Footer Column Component                                            */
/* ------------------------------------------------------------------ */

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-[family-name:var(--font-inter)] text-sm font-bold uppercase tracking-widest text-gold">
        {title}
      </h3>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer Component                                                   */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const handleClick = useCallback((href: string) => {
    smoothScrollTo(href);
  }, []);

  return (
    <footer
      id="footer"
      className="relative w-full font-[family-name:var(--font-inter)]"
      role="contentinfo"
    >
      {/* ---- Golden accent line at top ---- */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-gold to-transparent"
        aria-hidden="true"
      />

      {/* ---- Main footer body ---- */}
      <div className="glass">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:px-8">
          {/* ---- 4-Column Grid ---- */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {/* Column 1 — Quick Links */}
            <FooterColumn title="Quick Links">
              <ul className="flex flex-col gap-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleClick(link.href)}
                      className="
                        text-left text-sm text-foreground/70 transition-colors duration-200
                        hover:text-gold focus:outline-none focus-visible:text-gold
                      "
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            {/* Column 2 — More */}
            <FooterColumn title="More">
              <ul className="flex flex-col gap-2.5">
                {MORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleClick(link.href)}
                      className="
                        text-left text-sm text-foreground/70 transition-colors duration-200
                        hover:text-gold focus:outline-none focus-visible:text-gold
                      "
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            {/* Column 3 — Services */}
            <FooterColumn title="Services">
              <ul className="flex flex-col gap-2.5">
                {SERVICES.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2 text-sm text-foreground/70"
                  >
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-gold/60" />
                    {service}
                  </li>
                ))}
              </ul>
            </FooterColumn>

            {/* Column 4 — Connect */}
            <FooterColumn title="Connect">
              <ul className="flex flex-col gap-3">
                {/* Email */}
                <li>
                  <a
                    href="mailto:ahmed.arif.cs@gmail.com"
                    className="
                      group flex items-center gap-2.5 text-sm text-foreground/70
                      transition-colors duration-200 hover:text-gold
                      focus:outline-none focus-visible:text-gold
                    "
                  >
                    <Mail
                      size={15}
                      className="flex-shrink-0 text-gold/60 transition-colors duration-200 group-hover:text-gold"
                    />
                    <span className="break-all">ahmed.arif.cs@gmail.com</span>
                  </a>
                </li>

                {/* Phone */}
                <li>
                  <a
                    href="tel:+923036510712"
                    className="
                      group flex items-center gap-2.5 text-sm text-foreground/70
                      transition-colors duration-200 hover:text-gold
                      focus:outline-none focus-visible:text-gold
                    "
                  >
                    <Phone
                      size={15}
                      className="flex-shrink-0 text-gold/60 transition-colors duration-200 group-hover:text-gold"
                    />
                    <span>+92 303 6510712</span>
                  </a>
                </li>

                {/* Location */}
                <li>
                  <span className="flex items-start gap-2.5 text-sm text-foreground/70">
                    <MapPin
                      size={15}
                      className="mt-0.5 flex-shrink-0 text-gold/60"
                    />
                    <span>Pakistan</span>
                  </span>
                </li>

                {/* Social icons in Connect column */}
                <li className="flex items-center gap-3 pt-2">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="
                        flex h-9 w-9 items-center justify-center rounded-full
                        border border-gold/20 bg-gold/5 text-foreground/60
                        transition-all duration-300 hover:border-gold/50
                        hover:bg-gold/10 hover:text-gold hover:shadow-[0_0_12px_rgba(212,175,55,0.2)]
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-gold
                      "
                    >
                      <social.icon size={16} />
                    </a>
                  ))}
                </li>
              </ul>
            </FooterColumn>
          </div>

          {/* ---- Divider ---- */}
          <div
            className="my-8 h-px w-full bg-gradient-to-r from-transparent via-gold/20 to-transparent"
            aria-hidden="true"
          />

          {/* ---- Bottom Row: Socials + Copyright + Back to Top ---- */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            {/* Copyright */}
            <p className="flex items-center gap-1.5 text-center text-xs text-foreground/50 sm:text-left">
              © 2025 Muhammad Ahmed. All Rights Reserved. Made with
              <Heart
                size={12}
                className="inline-block text-gold"
                aria-label="love"
              />
            </p>

            {/* Bottom social icons row */}
            <div className="flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="
                    flex h-8 w-8 items-center justify-center rounded-full
                    text-foreground/40 transition-all duration-300
                    hover:text-gold hover:shadow-[0_0_10px_rgba(212,175,55,0.15)]
                    focus:outline-none focus-visible:text-gold
                  "
                >
                  <social.icon size={14} />
                </a>
              ))}
            </div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="
                flex items-center gap-2 rounded-full border border-gold/30
                bg-gold/5 px-4 py-2 text-xs font-medium text-gold
                transition-all duration-300 hover:border-gold/60 hover:bg-gold/10
                hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]
                focus:outline-none focus-visible:ring-2 focus-visible:ring-gold
              "
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
              Back to Top
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}