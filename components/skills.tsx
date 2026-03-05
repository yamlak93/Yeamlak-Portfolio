'use client';

import {
  Code2,
  Rocket,
  Database,
  GitBranch,
  Network,
  FileCode,
  Palette,
  Settings,
  ClipboardList,
  Briefcase,
  GitGraph,
  Zap,
} from 'lucide-react';

export default function Skills() {
  const technicalSkills = [
    { name: 'React.js', icon: Rocket, color: 'text-blue-400' },
    { name: 'Node.js', icon: Zap, color: 'text-green-400' },
    { name: 'Express.js', icon: Network, color: 'text-yellow-400' },
    { name: 'Spring Boot', icon: Code2, color: 'text-orange-400' },
    { name: 'MySQL', icon: Database, color: 'text-red-400' },
    { name: 'PostgreSQL', icon: Database, color: 'text-blue-300' },
    { name: 'Flutter', icon: Palette, color: 'text-cyan-400' },
    { name: 'Git & GitHub', icon: GitBranch, color: 'text-orange-300' },
    { name: 'REST APIs', icon: Network, color: 'text-purple-400' },
  ];

  const analysisSkills = [
    { name: 'Requirement Gathering', icon: ClipboardList, color: 'text-blue-400' },
    { name: 'Business Analysis', icon: Briefcase, color: 'text-green-400' },
    { name: 'UML', icon: GitGraph, color: 'text-purple-400' },
    { name: 'Software Testing', icon: Settings, color: 'text-yellow-400' },
    { name: 'System Design', icon: Code2, color: 'text-orange-400' },
    { name: 'Agile Methodology', icon: Zap, color: 'text-red-400' },
  ];

  const SkillTag = ({ skill }: { skill: typeof technicalSkills[0] }) => (
    <div className="px-4 py-3 rounded-lg bg-secondary/50 border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 text-foreground/90 text-sm font-medium flex items-center gap-2">
      <skill.icon className={`w-4 h-4 ${skill.color}`} />
      {skill.name}
    </div>
  );

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          <span className="text-accent">Skills</span> & Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Technical Skills
              </h3>
              <p className="text-foreground/70 text-sm mb-6">
                Languages, frameworks, and tools I work with
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill) => (
                <SkillTag key={skill.name} skill={skill} />
              ))}
            </div>
          </div>

          {/* Analysis Skills */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                System Analysis Skills
              </h3>
              <p className="text-foreground/70 text-sm mb-6">
                Methodologies and practices for system design
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {analysisSkills.map((skill) => (
                <SkillTag key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
