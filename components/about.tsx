export default function About() {
  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left side - Section title */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground sticky top-24">
              About <span className="text-accent">Me</span>
            </h2>
          </div>

          {/* Right side - Content */}
          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Hi! I&apos;m Yeamlak Firew, a  full-stack developer passionate about building digital solutions and solving real-world problems. I am currently completing my Bachelor&apos;s degree in Accounting and Finance at Addis Ababa University School of Commerce (2022–present), while also holding a Bachelor&apos;s degree in Computer Science from Hope Enterprise University College (2022–Feb 2026).
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              This combination gives me both technical and analytical skills, making me capable of understanding business requirements and technical solutions. As a fresh graduate, I have hands-on experience working on academic and personal projects where I designed, developed, and tested software solutions.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              My projects range from web platforms to mobile applications, giving me exposure to full-stack development and system analysis. I&apos;m committed to building solutions that create meaningful impact and bringing both technical excellence and business understanding  to every project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
