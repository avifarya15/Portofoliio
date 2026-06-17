/**
 * Footer Component
 * Minimalist footer with copyright and links
 * Design: Elegant Minimalism - subtle background, centered content
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-border py-12 md:py-16">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left - Logo and Copyright */}
          <div className="flex items-center gap-3">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663760404605/3SzyR5DNGz9vzmXBFXiTij/brand-logo-DvuNKua6dU8WiM4PttWNnN.webp"
              alt="Portfolio Logo"
              className="w-6 h-6"
            />
            <p className="text-sm text-foreground/60">
              © {currentYear} Portfolio. All rights reserved.
            </p>
          </div>

          {/* Right - Links */}
          <div className="flex items-center gap-8">
            <a href="#projects" className="text-sm text-foreground/60 hover:text-accent transition-colors">
              Work
            </a>
            <a href="#about" className="text-sm text-foreground/60 hover:text-accent transition-colors">
              About
            </a>
            <a href="#contact" className="text-sm text-foreground/60 hover:text-accent transition-colors">
              Contact
            </a>
            <a
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/60 hover:text-accent transition-colors"
            >
              Blog
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
