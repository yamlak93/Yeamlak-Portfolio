export default function Experience() {
  const education = [
    {
      school: 'Hope Enterprise University College',
      degree: 'Bachelor of Science in Computer Science',
      period: '2022 - February 2026',
      details: 'Completed comprehensive coursework in software development, system analysis, and software engineering principles.',
    },
    {
      school: 'Addis Ababa University School of Commerce',
      degree: 'Bachelor of Accounting and Finance',
      period: '2022 - June 2026',
      details: 'Pursuing degree in Accounting and Finance, gaining business fundamentals and analytical knowledge to complement technical skills.',
    },
  ];

  const experienceItems = [
    {
      title: 'Full-Stack Developer Intern',
      type: 'Agricultural Technology Projects',
      period: 'July 2025 - September 2025 ',
      description: 'Developed the frontend using Flutter and implemented the backend with Spring Boot, utilizing a MySQL database. Collaborated with cross-functional teams to design and implement features, optimize performance, and ensure seamless integration between frontend and backend components.',
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          <span className="text-accent">Education</span> & Experience
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground">Education</h3>

            {education.map((edu, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-accent/30 hover:border-accent transition-colors">
                {/* Dot */}
                <div className="absolute -left-3 top-2 w-4 h-4 rounded-full bg-accent"></div>

                <div className="space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h4 className="text-lg font-semibold text-foreground">{edu.degree}</h4>
                    <span className="text-sm text-accent font-medium">{edu.period}</span>
                  </div>
                  <p className="text-foreground/80 font-medium">{edu.school}</p>
                  <p className="text-foreground/70 text-sm leading-relaxed">{edu.details}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground">Experience</h3>

            {experienceItems.map((item, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-accent/30 hover:border-accent transition-colors">
                {/* Dot */}
                <div className="absolute -left-3 top-2 w-4 h-4 rounded-full bg-accent"></div>

                <div className="space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                    <span className="text-sm text-accent font-medium">{item.period}</span>
                  </div>
                  <p className="text-foreground/80 font-medium text-sm">{item.type}</p>
                  <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="text-xl font-bold text-foreground mb-6">Key Competencies</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Software Development',
                items: ['Web Applications', 'Mobile Apps', 'API Design'],
              },
              {
                title: 'System Analysis',
                items: ['Requirements Analysis', 'UML Design', 'System Architecture'],
              },
              {
                title: 'Project Management',
                items: ['Agile/Scrum', 'Documentation', 'Problem Solving'],
              },
            ].map((competency, index) => (
              <div key={index} className="p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-colors">
                <h4 className="font-semibold text-foreground mb-3">{competency.title}</h4>
                <ul className="space-y-2">
                  {competency.items.map((item, i) => (
                    <li key={i} className="text-foreground/70 text-sm flex items-start">
                      <span className="text-accent mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
