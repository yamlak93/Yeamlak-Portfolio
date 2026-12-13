'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Code2,
  Database,
  GraduationCap,
  Landmark,
  Network,
  Plug,
  type LucideIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Shared card style                                                   */
/* Solid dark surface + white text, so cards stay readable no matter   */
/* what the site theme's "foreground" colour is.                       */
/* ------------------------------------------------------------------ */

const CARD =
  'rounded-xl border border-white/10 bg-slate-900/80 backdrop-blur shadow-lg shadow-black/20';

/* ------------------------------------------------------------------ */
/* Static data (edit freely)                                           */
/* ------------------------------------------------------------------ */

const EDUCATION: {
  degree: string;
  school: string;
  icon: LucideIcon;
}[] = [
  {
    degree: 'BSc in Computer Science',
    school: 'Hope Enterprise University College',
    icon: GraduationCap,
  },
  {
    degree: 'BA in Accounting and Finance',
    school: 'Addis Ababa University School of Commerce',
    icon: Landmark,
  },
];

const STACK = [
  { label: 'Frontend & Mobile', items: ['React.js', 'Flutter'] },
  { label: 'Backend', items: ['Node.js', 'Express.js'] },
  { label: 'Databases', items: ['MySQL', 'PostgreSQL'] },
];

const SKILLS: { label: string; icon: LucideIcon }[] = [
  { label: 'Application development', icon: Code2 },
  { label: 'Database design', icon: Database },
  { label: 'API integration', icon: Plug },
  { label: 'System analysis', icon: Network },
];

/* ------------------------------------------------------------------ */
/* Hook: run once when an element scrolls into view                    */
/* ------------------------------------------------------------------ */

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // reveal only once
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ------------------------------------------------------------------ */
/* Sub-component: fade/slide-in wrapper                                */
/* ------------------------------------------------------------------ */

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
/* Sub-components: cards                                               */
/* ------------------------------------------------------------------ */

function EducationCard({
  degree,
  school,
  icon: Icon,
}: {
  degree: string;
  school: string;
  icon: LucideIcon;
}) {
  return (
    <div
      className={`${CARD} group flex h-full items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-accent/20`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/20 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h4 className="font-semibold text-white">{degree}</h4>
        <p className="mt-1 text-sm text-white/70">{school}</p>
      </div>
    </div>
  );
}

function StackGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div className={`${CARD} h-full p-5`}>
      <h4 className="text-sm font-medium text-white/70">{label}</h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-accent/40 bg-accent/20 px-3 py-1 text-sm font-medium text-white"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
  return (
    <div
      className={`${CARD} group flex h-full items-center gap-3 px-4 py-4 transition-all duration-300 hover:border-accent/60 hover:bg-slate-800/90`}
    >
      <Icon className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:scale-110" />
      <span className="text-sm font-medium text-white">{label}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-card/30 py-24 px-6"
    >
      {/* Soft background glow, same language as the Hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
          {/* ---------- Left side: sticky title + quick facts ---------- */}
          <div>
            <div className="space-y-8 md:sticky md:top-24">
              <Reveal>
                <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                  About{' '}
                  <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
                    Me
                  </span>
                </h2>
                <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-accent to-blue-400" />
              </Reveal>

              <Reveal delay={150}>
                <dl className={`${CARD} space-y-4 p-5 text-sm`}>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/60">Role</dt>
                    <dd className="text-right font-medium text-white">Full-Stack Developer</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/60">Platforms</dt>
                    <dd className="text-right font-medium text-white">Web &amp; Mobile</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/60">Based in</dt>
                    <dd className="text-right font-medium text-white">Ethiopia</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>

          {/* ---------- Right side: content ---------- */}
          <div className="space-y-14 md:col-span-2">
            {/* Intro */}
            <Reveal>
              <p className="text-xl font-light leading-relaxed text-foreground md:text-2xl">
                Hi, I&apos;m Yeamlak Firew, a Full-Stack Developer passionate about designing
                and building practical software solutions that solve real-world problems. I
                enjoy transforming ideas and business requirements into functional, scalable,
                and user-focused applications across web and mobile platforms.
              </p>
            </Reveal>

            {/* Education */}
            <div className="space-y-6">
              <Reveal>
                <p className="text-lg leading-relaxed text-foreground/80">
                  I hold a Bachelor&apos;s degree in Computer Science from Hope Enterprise
                  University College and a Bachelor&apos;s degree in Accounting and Finance
                  from Addis Ababa University School of Commerce. This combination of
                  technical and business knowledge allows me to approach software development
                  with both engineering and business perspectives.
                </p>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2">
                {EDUCATION.map((edu, i) => (
                  <Reveal key={edu.degree} delay={i * 120} className="h-full">
                    <EducationCard {...edu} />
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Technical experience */}
            <div className="space-y-6">
              <Reveal>
                <p className="text-lg leading-relaxed text-foreground/80">
                  My technical experience includes building applications using React.js,
                  Node.js, Express.js, Flutter, MySQL, and PostgreSQL. Through projects
                  involving logistics platforms, business applications, and inventory
                  management systems, I have developed practical skills in application
                  development, database design, API integration, and system analysis.
                </p>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-3">
                {STACK.map((group, i) => (
                  <Reveal key={group.label} delay={i * 120} className="h-full">
                    <StackGroup {...group} />
                  </Reveal>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {SKILLS.map((skill, i) => (
                  <Reveal key={skill.label} delay={i * 100} className="h-full">
                    <SkillCard {...skill} />
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Closing statement */}
            <Reveal>
              <p className="border-l-2 border-accent pl-6 text-lg leading-relaxed text-foreground/80">
                I am continuously exploring new technologies, improving my problem-solving
                abilities, and seeking opportunities to contribute to meaningful software
                projects. My goal is to build reliable digital solutions that connect
                technology with real business needs.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
