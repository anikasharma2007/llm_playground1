import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Playground' },
    { to: '/models', label: 'Models' },
    { to: '/docs', label: 'API Docs' },
    { to: '/about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-secondary-bg/70 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2 md:px-8">
        {/* Left side logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-peach-accent rounded-full flex items-center justify-center text-white font-bold">
            AI
          </div>
          <div className="text-primary-text font-semibold text-lg">
            LLM Playground
          </div>
          <div className="text-secondary-text text-sm hidden md:inline">PEACH AI LAB</div>
        </div>
        {/* Desktop navigation */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-primary-text hover:text-peach-accent transition-colors ${isActive ? 'border-b-2 border-peach-accent' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          <span className="text-sm text-secondary-text">LIVE API</span>
          <button className="bg-peach-accent text-white px-4 py-1 rounded-md hover:bg-soft-peach transition-colors">
            Launch Studio
          </button>
          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden bg-secondary-bg/90 backdrop-blur-md border-t border-border px-4 py-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block py-2 text-primary-text hover:text-peach-accent ${isActive ? 'font-semibold' : ''}`
              }
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
