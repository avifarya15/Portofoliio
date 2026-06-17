import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Featured Projects Component
 * Grid layout with project cards featuring tech stack icons
 * Design: Elegant Minimalism - white cards with subtle shadows, rounded corners
 */

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Data Analytics Dashboard',
    description: 'Real-time analytics platform built with Power BI and Python. Visualizes complex datasets with interactive charts and automated reporting.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663760404605/3SzyR5DNGz9vzmXBFXiTij/project-showcase-YwHoRejh2kSNkjX7jmXxHW.webp',
    tags: ['Power BI', 'Python', 'SQL', 'Data Visualization'],
  },
  {
    id: 2,
    title: 'Mobile Finance App',
    description: 'Android application for personal finance management. Features budget tracking, expense categorization, and AI-powered spending insights.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663760404605/3SzyR5DNGz9vzmXBFXiTij/project-showcase-YwHoRejh2kSNkjX7jmXxHW.webp',
    tags: ['Android', 'Kotlin', 'Firebase', 'Material Design'],
  },
  {
    id: 3,
    title: 'Business Intelligence Suite',
    description: 'Comprehensive BI solution connecting multiple data sources. Provides executive dashboards, predictive analytics, and automated insights.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663760404605/3SzyR5DNGz9vzmXBFXiTij/project-showcase-YwHoRejh2kSNkjX7jmXxHW.webp',
    tags: ['Power BI', 'DAX', 'SQL Server', 'ETL'],
  },
  {
    id: 4,
    title: 'Social Media Analytics',
    description: 'Mobile app for tracking social media metrics across platforms. Real-time notifications, trend analysis, and performance reports.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663760404605/3SzyR5DNGz9vzmXBFXiTij/project-showcase-YwHoRejh2kSNkjX7jmXxHW.webp',
    tags: ['Android', 'REST API', 'Charts', 'Analytics'],
  },
];

const TechIcon = ({ tech }: { tech: string }) => {
  const iconMap: Record<string, string> = {
    'Power BI': '📊',
    'Python': '🐍',
    'SQL': '🗄️',
    'Data Visualization': '📈',
    'Android': '🤖',
    'Kotlin': '🎯',
    'Firebase': '🔥',
    'Material Design': '🎨',
    'DAX': '⚡',
    'SQL Server': '💾',
    'ETL': '🔄',
    'REST API': '🌐',
    'Charts': '📉',
    'Analytics': '📊',
  };

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 bg-secondary rounded-full text-sm font-medium text-foreground/80">
      <span>{iconMap[tech] || '⚙️'}</span>
      {tech}
    </span>
  );
};

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-lg text-foreground/70">
            A selection of recent work showcasing expertise in data analytics and mobile development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Project Image */}
              <div className="relative h-64 md:h-72 overflow-hidden bg-secondary">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="p-6 md:p-8 space-y-4">
                <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>

                <p className="text-foreground/70 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <TechIcon key={tag} tech={tag} />
                  ))}
                </div>

                {/* View Project Button */}
                <div className="pt-4">
                  <Button
                    variant="outline"
                    className="w-full border-accent text-accent hover:bg-accent/10 font-medium flex items-center justify-center gap-2"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animation Styles */}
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
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
