'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Types & static data                                                 */
/* ------------------------------------------------------------------ */

interface HeroProps {
  setActiveSection: (section: string) => void;
}

// Defined outside the component so the array identity never changes
// (keeps the typewriter effect from restarting on every render).
const ROLES = ['Frontend Developer', 'Backend Developer', 'Full-Stack Developer'];

const TECH = ['React', 'Next.js', 'Node.js', 'Flutter', 'PHP', 'MySQL'];

// Update these with your real links.
const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: Linkedin },
  { label: 'Email', href: 'mailto:you@example.com', icon: Mail },
];

/* ------------------------------------------------------------------ */
/* Hook: typewriter effect                                             */
/* ------------------------------------------------------------------ */

function useTypewriter(
  words: string[],
  typeSpeed = 70,
  deleteSpeed = 40,
  pause = 1600
) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // Respect users who prefer reduced motion: show a static role.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return;
    }

    const current = words[wordIndex];
    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && text === current) delay = pause;

    const timer = setTimeout(() => {
      // Finished typing -> start deleting
      if (!deleting && text === current) {
        setDeleting(true);
        return;
      }
      // Finished deleting -> go to next word
      if (deleting && text === '') {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
        return;
      }
      // Add or remove one character
      setText(current.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

/* ------------------------------------------------------------------ */
/* Sub-component: code window shown on the right                       */
/* ------------------------------------------------------------------ */

function CodeCard() {
  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
      {/* Glow behind the card */}
      <div
        aria-hidden
        className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/30 via-blue-500/10 to-transparent blur-2xl"
      />

      <div className="relative rounded-2xl border border-foreground/10 bg-foreground/[0.04] backdrop-blur-xl shadow-2xl shadow-black/30 overflow-hidden">
        {/* Window bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-foreground/10">
          <span className="w-3 h-3 rounded-full bg-red-400/80" />
          <span className="w-3 h-3 rounded-full bg-amber-300/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 text-xs text-foreground/50 font-mono">developer.ts</span>
        </div>

        {/* Code body */}
        <pre className="p-5 text-[13px] sm:text-sm leading-7 font-mono overflow-x-auto">
          <code>
            <span className="text-blue-400">const</span>{' '}
            <span className="text-accent">developer</span>{' '}
            <span className="text-foreground/60">=</span>{' '}
            <span className="text-foreground/60">{'{'}</span>
            {'\n'}
            {'  '}
            <span className="text-foreground/80">name</span>
            <span className="text-foreground/60">:</span>{' '}
            <span className="text-emerald-400">&apos;Yeamlak Firew&apos;</span>
            <span className="text-foreground/60">,</span>
            {'\n'}
            {'  '}
            <span className="text-foreground/80">location</span>
            <span className="text-foreground/60">:</span>{' '}
            <span className="text-emerald-400">&apos;Ethiopia&apos;</span>
            <span className="text-foreground/60">,</span>
            {'\n'}
            {'  '}
            <span className="text-foreground/80">roles</span>
            <span className="text-foreground/60">: [</span>
            <span className="text-emerald-400">&apos;Frontend&apos;</span>
            <span className="text-foreground/60">, </span>
            <span className="text-emerald-400">&apos;Backend&apos;</span>
            <span className="text-foreground/60">],</span>
            {'\n'}
            {'  '}
            <span className="text-foreground/80">stack</span>
            <span className="text-foreground/60">: [</span>
            <span className="text-emerald-400">&apos;React&apos;</span>
            <span className="text-foreground/60">, </span>
            <span className="text-emerald-400">&apos;Flutter&apos;</span>
            <span className="text-foreground/60">, </span>
            <span className="text-emerald-400">&apos;Node.js&apos;</span>
            <span className="text-foreground/60">],</span>
            {'\n'}
            {'  '}
            <span className="text-foreground/80">goal</span>
            <span className="text-foreground/60">:</span>{' '}
            <span className="text-emerald-400">&apos;Solve real-world problems&apos;</span>
            <span className="text-foreground/60">,</span>
            {'\n'}
            <span className="text-foreground/60">{'}'}</span>
            <span className="text-foreground/60">;</span>
          </code>
        </pre>

        {/* Status footer */}
        <div className="flex items-center gap-2 px-5 py-3 border-t border-foreground/10 text-xs text-foreground/60">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Building digital solutions
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export default function Hero({ setActiveSection }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const typedRole = useTypewriter(ROLES);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Cursor spotlight: write the mouse position into CSS variables.
  // Using a ref + style.setProperty avoids re-rendering on every mouse move.
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      id="home"
      className="hero-root relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 px-6"
    >
      {/* ---------- Background layers ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Grid, faded out toward the edges */}
        <div className="hero-grid absolute inset-0" />
        {/* Drifting colour orbs */}
        <div className="hero-orb hero-orb-a absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="hero-orb hero-orb-b absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 blur-3xl" />
        {/* Cursor-following spotlight */}
        <div className="hero-spotlight absolute inset-0" />
      </div>

      {/* ---------- Content ---------- */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        {/* Left column: text */}
        <div className="space-y-8">
          {/* Greeting pill */}
          <div
            className="reveal inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent"
            style={{ ['--d' as string]: '0ms' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Welcome to my portfolio
          </div>

          {/* Name */}
          <h1
            className="reveal text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight"
            style={{ ['--d' as string]: '120ms' }}
          >
            <span className="text-foreground">Yeamlak</span>
            <br />
            <span className="bg-gradient-to-r from-accent via-blue-400 to-accent bg-[length:200%_auto] bg-clip-text text-transparent hero-shimmer">
              Firew
            </span>
          </h1>

          {/* Typewriter role */}
          <div
            className="reveal flex items-center text-xl md:text-2xl font-light text-foreground/80 h-9"
            style={{ ['--d' as string]: '240ms' }}
            aria-label="Frontend Developer, Backend Developer"
          >
            <span>{typedRole}</span>
            <span className="hero-caret ml-1 inline-block h-6 w-[2px] bg-accent" />
          </div>

          {/* Description */}
          <p
            className="reveal text-foreground/70 text-lg max-w-xl leading-relaxed"
            style={{ ['--d' as string]: '360ms' }}
          >
            Hi! I&apos;m Yeamlak Firew, a full-stack developer passionate about building digital
            solutions and solving real-world problems.
          </p>

          {/* Tech chips */}
          <div
            className="reveal flex flex-wrap gap-2"
            style={{ ['--d' as string]: '480ms' }}
          >
            {TECH.map((t) => (
              <span
                key={t}
                className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1 text-sm text-foreground/70 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
              >
                {t}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div
            className="reveal flex flex-col sm:flex-row sm:items-center gap-4 pt-2"
            style={{ ['--d' as string]: '600ms' }}
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="group px-8 py-4 bg-accent text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-accent/30 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View Projects
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-primary-foreground transition-all duration-300 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Contact Me
            </button>
          </div>

          {/* Social links */}
          <div
            className="reveal flex items-center gap-3"
            style={{ ['--d' as string]: '720ms' }}
          >
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 text-foreground/60 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent hover:shadow-lg hover:shadow-accent/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Right column: code card */}
        <div className="reveal" style={{ ['--d' as string]: '400ms' }}>
          <CodeCard />
        </div>
      </div>

      {/* ---------- Scroll indicator ---------- */}
      <div
        aria-hidden
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-foreground/40"
      >
        <div className="flex h-9 w-6 justify-center rounded-full border-2 border-current p-1.5">
          <span className="hero-wheel block h-1.5 w-1 rounded-full bg-current" />
        </div>
        <span className="text-xs">Scroll to explore</span>
      </div>

      {/* ---------- Scoped styles ---------- */}
      <style>{`
        /* Staggered entrance: delay comes from the --d inline variable */
        @keyframes heroReveal {
          from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
        }
        .reveal {
          opacity: 0;
          animation: heroReveal 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: var(--d, 0ms);
        }

        /* Grid background with radial fade */
        .hero-grid {
          background-image:
            linear-gradient(to right, rgb(128 128 128 / 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(128 128 128 / 0.12) 1px, transparent 1px);
          background-size: 56px 56px;
          -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%);
                  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%);
        }

        /* Slow drifting orbs */
        @keyframes heroFloatA {
          0%, 100% { transform: translate(0, 0); }
          50%      { transform: translate(60px, 40px); }
        }
        @keyframes heroFloatB {
          0%, 100% { transform: translate(0, 0); }
          50%      { transform: translate(-50px, -40px); }
        }
        .hero-orb-a { animation: heroFloatA 14s ease-in-out infinite; }
        .hero-orb-b { animation: heroFloatB 16s ease-in-out infinite; }

        /* Cursor spotlight */
        .hero-spotlight {
          background: radial-gradient(
            420px circle at var(--mx, 50%) var(--my, 30%),
            rgb(var(--hero-spot, 99 102 241) / 0.10),
            transparent 60%
          );
          transition: background 0.1s linear;
        }

        /* Gradient shimmer on the surname */
        @keyframes heroShimmer {
          to { background-position: 200% center; }
        }
        .hero-shimmer { animation: heroShimmer 6s linear infinite; }

        /* Blinking caret */
        @keyframes heroBlink {
          0%, 49%  { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hero-caret { animation: heroBlink 1s step-end infinite; }

        /* Scroll wheel dot */
        @keyframes heroWheel {
          0%   { opacity: 0; transform: translateY(0); }
          30%  { opacity: 1; }
          100% { opacity: 0; transform: translateY(12px); }
        }
        .hero-wheel { animation: heroWheel 1.8s ease-in-out infinite; }

        /* Accessibility: turn off motion for users who ask for it */
        @media (prefers-reduced-motion: reduce) {
          .reveal { animation: none; opacity: 1; }
          .hero-orb-a, .hero-orb-b, .hero-shimmer, .hero-caret, .hero-wheel { animation: none; }
        }
      `}</style>
    </section>
  );
}
