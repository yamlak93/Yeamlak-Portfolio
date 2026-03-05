'use client';

import { ArrowRight } from 'lucide-react';

interface HeroProps {
  setActiveSection: (section: string) => void;
}

export default function Hero({ setActiveSection }: HeroProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-20 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <div className="space-y-8 animate-fade-in">
          {/* Greeting */}
          <div className="text-accent text-sm font-medium tracking-wide">
            Welcome to my portfolio
          </div>

          {/* Main heading */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-foreground">Yeamlak</span>
              <br />
              <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
                Firew
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <div className="text-xl md:text-2xl text-foreground/80 font-light max-w-2xl leading-relaxed">
            <p>
              Frontend Developer | Backend Developer
            </p>
          </div>

          {/* Description */}
          <p className="text-foreground/70 text-lg max-w-2xl leading-relaxed">
            Hi! I&apos;m Yeamlak Firew, a full-stack developer passionate about building digital solutions and solving real-world problems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <button
              onClick={() => scrollToSection('projects')}
              className="group px-8 py-4 bg-accent text-primary-foreground rounded-lg font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-accent/30 active:scale-95"
            >
              View Projects
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-primary-foreground transition-all duration-300 active:scale-95"
            >
              Contact Me
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-12 animate-pulse">
            <div className="inline-flex flex-col items-center gap-2 text-foreground/50">
              <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </section>
  );
}
