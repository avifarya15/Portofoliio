import { CheckCircle2 } from 'lucide-react';

/**
 * About Section Component
 * Professional summary with expertise highlights
 * Design: Elegant Minimalism - clean layout with accent highlights
 */

const expertise = [
  'Android Development & Kotlin',
  'Power BI & Data Visualization',
  'Python & Data Analysis',
  'SQL & Database Design',
  'Mobile UI/UX Design',
  'Real-time Analytics',
  'ETL & Data Pipeline',
  'Firebase & Backend Integration',
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About <span className="text-accent">Me</span>
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                I'm a passionate developer with 5+ years of experience building data-driven applications and mobile solutions. My journey combines technical expertise with a deep understanding of user needs.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                I specialize in transforming complex data into meaningful insights through elegant interfaces and robust backend systems. Whether it's crafting intuitive Android apps or designing comprehensive BI dashboards, I'm committed to delivering solutions that make an impact.
              </p>
            </div>

            {/* Expertise Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {expertise.map((skill) => (
                <div key={skill} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {/* Stat Card 1 */}
              <div className="bg-background rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">50+</div>
                <p className="text-foreground/70 font-medium">Projects Completed</p>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-background rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">5+</div>
                <p className="text-foreground/70 font-medium">Years Experience</p>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-background rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">30+</div>
                <p className="text-foreground/70 font-medium">Happy Clients</p>
              </div>

              {/* Stat Card 4 */}
              <div className="bg-background rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">15+</div>
                <p className="text-foreground/70 font-medium">Tech Stack</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
              <h3 className="text-lg font-bold text-foreground mb-3">Currently</h3>
              <p className="text-foreground/70">
                Open to exciting opportunities in data analytics and mobile development. Let's collaborate on your next project.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
