import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-cream-accent/70 backdrop-blur-md border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-6 text-primary-text">
        <div>
          <h3 className="font-semibold text-lg mb-2">LLM Playground</h3>
          <p className="text-sm text-secondary-text">
            “Where Language Meets the Mind of AI.”
          </p>
        </div>
        <nav className="space-y-1">
          <a href="/" className="hover:text-peach-accent transition-colors block">Playground</a>
          <a href="/models" className="hover:text-peach-accent transition-colors block">Models</a>
          <a href="/docs" className="hover:text-peach-accent transition-colors block">API Docs</a>
          <a href="/about" className="hover:text-peach-accent transition-colors block">About Lab</a>
        </nav>
        <div className="space-y-1">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-peach-accent transition-colors block">GitHub</a>
          <a href="/privacy" className="hover:text-peach-accent transition-colors block">Privacy</a>
          <a href="/terms" className="hover:text-peach-accent transition-colors block">Terms</a>
        </div>
        <div className="flex items-center justify-end space-x-3">
          <button
            onClick={scrollTop}
            className="p-2 rounded-full bg-peach-accent text-white hover:bg-soft-peach transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
      <div className="mt-6 text-center text-secondary-text text-sm">
        © {new Date().getFullYear()} Peach AI Lab. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
