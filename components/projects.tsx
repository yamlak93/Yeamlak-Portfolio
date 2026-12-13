'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ClipboardCheck,
  Code2,
  Database,
  ExternalLink,
  Github,
  Leaf,
  MapPin,
  Rocket,
  Smartphone,
  Truck,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

interface Project {
  title: string;
  category: string;
  description: string;
  technologies: Array<{ name: string; color: string }>;
  github: string;
  link?: string;
  icon: LucideIcon;
  gradient: string; // Tailwind gradient classes for the banner
}

/* ------------------------------------------------------------------ */
/* Shared styles & helpers                                             */
/* ------------------------------------------------------------------ */

// Solid dark surface + white text: always readable, whatever the theme.
const CARD =
  'rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur shadow-lg shadow-black/20';

// Icon shown inside each technology chip (falls back to Code2).
const TECH_ICONS: Record<string, LucideIcon> = {
  'React.js': Rocket,
  'Node.js': Zap,
  'Express.js': Zap,
  MySQL: Database,
  Flutter: Rocket,
  'Google Maps API': MapPin,
};

// Writes the cursor position into CSS variables used by the spotlight.
const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

// "https://guzochenet.com" -> "guzochenet.com"
const getHostname = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const projects: Project[] = [
  {
    title: 'Guzo Chenet',
    category: 'Logistics · Mobile & Web',
    description:
      'A comprehensive logistics and transportation platform connecting shippers with drivers across Ethiopia. Enables seamless freight booking, real-time shipment tracking, driver management, and transportation coordination through an integrated mobile and web-based ecosystem.',
    technologies: [
      { name: 'Flutter', color: 'text-blue-400' },
      { name: 'Dart', color: 'text-cyan-400' },
      { name: 'PHP', color: 'text-purple-400' },
      { name: 'MySQL', color: 'text-orange-400' },
      { name: 'REST APIs', color: 'text-green-400' },
      { name: 'Google Maps API', color: 'text-red-400' },
    ],
    github: 'https://github.com/yamlak93',
    link: 'https://guzochenet.com',
    icon: Truck,
    gradient: 'from-blue-500/30 via-cyan-500/10 to-transparent',
  },
  {
    title: 'AgriLink Ethiopia',
    category: 'Agriculture · Web platform',
    description:
      'A comprehensive digital platform connecting farmers, buyers, and agricultural experts. Facilitates seamless agricultural commerce and knowledge sharing to improve market access and productivity.',
    technologies: [
      { name: 'React.js', color: 'text-blue-400' },
      { name: 'Node.js', color: 'text-green-400' },
      { name: 'MySQL', color: 'text-red-400' },
      { name: 'REST APIs', color: 'text-purple-400' },
      { name: 'Express.js', color: 'text-yellow-400' },
    ],
    github: 'https://github.com/yamlak93',
    link: '#',
    icon: Leaf,
    gradient: 'from-emerald-500/30 via-green-500/10 to-transparent',
  },
  {
    title: 'Exam Management System',
    category: 'Education · Web system',
    description:
      'A web-based system for managing exams and multiple-choice questions. Provides administrative tools for exam creation, student assessment, and result tracking.',
    technologies: [
      { name: 'PHP', color: 'text-purple-300' },
      { name: 'MySQL', color: 'text-red-400' },
      { name: 'HTML5', color: 'text-orange-400' },
      { name: 'CSS3', color: 'text-blue-300' },
    ],
    github: 'https://github.com/yamlak93',
    link: '#',
    icon: ClipboardCheck,
    gradient: 'from-purple-500/30 via-fuchsia-500/10 to-transparent',
  },
  {
    title: 'Flutter Mobile Apps',
    category: 'Mobile · Cross-platform',
    description:
      'Cross-platform mobile applications built with Flutter. Includes various features and integrations with backend services for real-time data synchronization.',
    technologies: [
      { name: 'Flutter', color: 'text-cyan-400' },
      { name: 'Node.js', color: 'text-green-400' },
      { name: 'MySQL', color: 'text-red-400' },
      { name: 'Express.js', color: 'text-yellow-400' },
    ],
    github: 'https://github.com/yamlak93',
    link: '#',
    icon: Smartphone,
    gradient: 'from-sky-500/30 via-indigo-500/10 to-transparent',
  },
];

/* ------------------------------------------------------------------ */
/* Hook + wrapper: reveal on scroll                                    */
/* ------------------------------------------------------------------ */

function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small shared pieces                                                 */
/* ------------------------------------------------------------------ */

function Spotlight() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        background:
          'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.08), transparent 60%)',
      }}
    />
  );
}

function TechChip({ name, color }: { name: string; color: string }) {
  const Icon = TECH_ICONS[name] ?? Code2;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white transition-colors duration-300 hover:border-accent/50 hover:bg-accent/15">
      <Icon className={`h-3.5 w-3.5 ${color}`} />
      {name}
    </span>
  );
}

function ProjectLinks({ github, link }: { github: string; link?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-primary-foreground transition-all duration-300 hover:shadow-md hover:shadow-accent/30 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Github className="h-4 w-4" />
        Code
      </a>
      {link && link !== '#' && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-accent/60 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-accent active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ExternalLink className="h-4 w-4" />
          Live
        </a>
      )}
    </div>
  );
}

/* Route diagram used on the featured card: shipper -> driver -> delivery */
function RouteVisual() {
  return (
    <svg
      viewBox="0 0 300 180"
      fill="none"
      role="img"
      aria-label="Route from shipper to driver to delivery"
      className="w-full max-w-xs"
    >
      <path
        className="route-line"
        d="M40 130 C 90 130, 90 50, 150 50 S 220 110, 260 110"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="2"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      {[
        { x: 40, y: 130, label: 'Shipper', ly: 156 },
        { x: 150, y: 50, label: 'Driver', ly: 30 },
        { x: 260, y: 110, label: 'Delivery', ly: 136 },
      ].map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="14" fill="rgba(255,255,255,0.08)" />
          <circle cx={n.x} cy={n.y} r="7" fill="white" />
          <text
            x={n.x}
            y={n.ly}
            textAnchor="middle"
            fontSize="11"
            fill="rgba(255,255,255,0.85)"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Featured (wide) card                                                */
/* ------------------------------------------------------------------ */

function FeaturedProject({ project }: { project: Project }) {
  const isLive = project.link && project.link !== '#';

  return (
    <div
      onMouseMove={handleSpotlight}
      className={`${CARD} group relative grid overflow-hidden transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 lg:grid-cols-5`}
    >
      <Spotlight />

      {/* Content */}
      <div className="relative flex flex-col p-8 md:p-10 lg:col-span-3">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white">
            {project.category}
          </span>
          {isLive && (
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-white">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Live at {getHostname(project.link!)}
            </span>
          )}
        </div>

        <h3 className="text-3xl font-bold text-white transition-colors group-hover:text-accent md:text-4xl">
          {project.title}
        </h3>

        <p className="mt-4 leading-relaxed text-white/80">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <TechChip key={t.name} {...t} />
          ))}
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <ProjectLinks github={project.github} link={project.link} />
        </div>
      </div>

      {/* Visual panel */}
      <div
        className={`relative flex min-h-[240px] items-center justify-center border-t border-white/10 bg-gradient-to-br p-8 lg:col-span-2 lg:border-l lg:border-t-0 ${project.gradient}`}
      >
        <RouteVisual />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Regular card                                                        */
/* ------------------------------------------------------------------ */

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;

  return (
    <div
      onMouseMove={handleSpotlight}
      className={`${CARD} group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10`}
    >
      {/* Banner */}
      <div className={`relative h-28 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        <Icon className="absolute -bottom-5 -right-3 h-28 w-28 text-white/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
        <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {project.category}
        </span>
      </div>

      <Spotlight />

      {/* Body */}
      <div className="relative flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-white transition-colors group-hover:text-accent">
          {project.title}
        </h3>

        <p className="mt-3 flex-grow text-sm leading-relaxed text-white/80">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <TechChip key={t.name} {...t} />
          ))}
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <ProjectLinks github={project.github} link={project.link} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-24">
      {/* Background glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <Reveal>
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Featured{' '}
            <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-accent to-blue-400" />
          <p className="mb-14 mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70">
            A selection of projects I&apos;ve worked on that showcase my skills in full-stack
            development, system analysis, and problem-solving.
          </p>
        </Reveal>

        {/* Featured project */}
        <Reveal>
          <FeaturedProject project={featured} />
        </Reveal>

        {/* Other projects */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={i * 120} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* View more */}
        <Reveal className="mt-14 text-center">
          <a
            href="https://github.com/yamlak93"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border-2 border-accent px-8 py-3 font-medium text-accent transition-all duration-300 hover:bg-accent hover:text-primary-foreground active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View More on GitHub
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>

      <style>{`
        @keyframes routeDash {
          to { stroke-dashoffset: -24; }
        }
        .route-line { animation: routeDash 1.2s linear infinite; }

        @media (prefers-reduced-motion: reduce) {
          .route-line { animation: none; }
        }
      `}</style>
    </section>
  );
}
