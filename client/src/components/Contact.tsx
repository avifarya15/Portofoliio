import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Contact Section Component
 * Call-to-action with social links and contact information
 * Design: Elegant Minimalism - clean, spacious layout with accent highlights
 */

const socialLinks = [
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:hello@example.com',
    color: 'hover:text-accent',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    color: 'hover:text-accent',
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com',
    color: 'hover:text-accent',
  },
  {
    icon: Twitter,
    label: 'Twitter',
    href: 'https://twitter.com',
    color: 'hover:text-accent',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          {/* Heading */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Let's <span className="text-accent">Build</span> Something Remarkable
            </h2>
            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
              Whether you have a project in mind or just want to chat about data and mobile development, I'd love to hear from you. Let's create something amazing together.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
            >
              Send Me an Email
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-foreground/20 text-foreground hover:bg-secondary"
            >
              Schedule a Call
            </Button>
          </div>

          {/* Social Links */}
          <div className="pt-8 border-t border-border">
            <p className="text-foreground/60 mb-6 font-medium">Connect with me</p>
            <div className="flex items-center justify-center gap-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full bg-secondary text-foreground/70 transition-all duration-200 ${social.color} hover:bg-accent/10`}
                    aria-label={social.label}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-8 text-sm text-foreground/50">
            <p>Based in [Your Location] • Available for remote and on-site projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
