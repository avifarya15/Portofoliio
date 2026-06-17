import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import FeaturedProjects from '@/components/FeaturedProjects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/**
 * Home Page - Professional Portfolio Landing
 * Design: Elegant Minimalism
 * - Cream white background with dark grey typography
 * - Teal accent color for CTAs and highlights
 * - Clean grid layout for projects
 * - Generous whitespace and breathing room
 * - Smooth animations and transitions
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedProjects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
