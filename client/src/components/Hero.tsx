import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Hero Section Component
 * Large typography, breathing whitespace, gradient background
 * Design: Elegant Minimalism - cream background with subtle teal gradient
 */
export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center pt-20 md:pt-0 overflow-hidden"
      style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663760404605/3SzyR5DNGz9vzmXBFXiTij/hero-background-LG3EPTdt5D6EvKxxCuHPi4.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80" />

      <div className="container relative z-10 flex flex-col items-start gap-8 md:gap-12 max-w-3xl">
        {/* Main Heading */}
        <div className="space-y-6 md:space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
            Hi, I'm a <span className="text-accent">Data & Mobile</span> Dev Specialist
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-2xl">
            Transforming data into actionable insights and building mobile experiences that matter. I specialize in Android development, Power BI dashboards, and data-driven solutions.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold flex items-center gap-2 transition-all duration-200 hover:gap-3"
          >
            View My Work
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-foreground/20 text-foreground hover:bg-secondary"
          >
            Get in Touch
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-foreground/60">Scroll to explore</span>
            <svg
              className="w-5 h-5 text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
