'use client';

import { Github, ExternalLink, Rocket, Database, Code2, Zap } from 'lucide-react';
import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  technologies: Array<{ name: string; color: string }>;
  github: string;
  link?: string;
}

const getTechIcon = (tech: string) => {
  const techIcons: Record<string, { icon: typeof Rocket; color: string }> = {
    'React.js': { icon: Rocket, color: 'text-blue-400' },
    'Node.js': { icon: Zap, color: 'text-green-400' },
    'MySQL': { icon: Database, color: 'text-red-400' },
    'REST APIs': { icon: Code2, color: 'text-purple-400' },
    'PHP': { icon: Code2, color: 'text-purple-300' },
    'HTML5': { icon: Code2, color: 'text-orange-400' },
    'CSS3': { icon: Code2, color: 'text-blue-300' },
    'Flutter': { icon: Rocket, color: 'text-cyan-400' },
    'Express.js': { icon: Zap, color: 'text-yellow-400' },
  };
  return techIcons[tech] || { icon: Code2, color: 'text-gray-400' };
};

const projects: Project[] = [
  
{
  title: 'Guzo Chenet',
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
},

  {
    title: 'AgriLink Ethiopia',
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
  },
  {
    title: 'Exam Management System',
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
  },
  {
    title: 'Flutter Mobile Apps',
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
  },
];

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Featured <span className="text-accent">Projects</span>
        </h2>
        <p className="text-foreground/70 mb-16 max-w-2xl">
          A selection of projects I've worked on that showcase my skills in full-stack development, 
          system analysis, and problem-solving.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative h-full"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Card */}
              <div className="h-full p-6 rounded-xl border border-border bg-background hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 flex flex-col">
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-foreground/70 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => {
                      const { icon: IconComponent } = getTechIcon(tech.name);
                      return (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 rounded-full bg-secondary/50 border border-accent/20 flex items-center gap-1 hover:bg-accent/10 transition-colors"
                        >
                          <IconComponent className={`w-3 h-3 ${tech.color}`} />
                          <span className="text-foreground/80">{tech.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-primary-foreground hover:shadow-md hover:shadow-accent/30 transition-all duration-300 text-sm font-medium active:scale-95"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                  {project.link && project.link !== '#' && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-accent text-accent hover:bg-accent hover:text-primary-foreground transition-all duration-300 text-sm font-medium active:scale-95"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/yamlak93"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-accent text-accent hover:bg-accent hover:text-primary-foreground transition-all duration-300 font-medium active:scale-95"
          >
            View More on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
