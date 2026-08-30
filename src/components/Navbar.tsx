import React, { useState, useEffect } from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  Menu, 
  X, 
  GraduationCap, 
  Code2, 
  FolderGit2, 
  Mail, 
  User 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { profile } = useProfile();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check active section
      const sections = ['about', 'resume', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about', icon: User },
    { name: 'Resume', href: '#resume', id: 'resume', icon: GraduationCap },
    { name: 'Skills', href: '#skills', id: 'skills', icon: Code2 },
    { name: 'Projects', href: '#projects', id: 'projects', icon: FolderGit2 },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F9F9FB]/95 backdrop-blur-md border-b border-gray-200/80 py-3.5 shadow-xs'
          : 'bg-[#F9F9FB]/85 backdrop-blur-sm border-b border-gray-100 py-4.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Brand Name */}
          <a
            href="#about"
            id="brand-logo-link"
            className="flex items-center group focus:outline-none"
          >
            <span className="text-base sm:text-lg font-bold tracking-tight text-[#1A1A1A] group-hover:text-blue-600 transition-colors">
              {profile.name}
            </span>
          </a>

          {/* Desktop Nav Items - Small & Apt Buttons */}
          <nav id="desktop-nav-menu" className="hidden sm:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                    isActive
                      ? 'bg-[#1A1A1A] text-white shadow-xs'
                      : 'text-gray-600 hover:text-[#1A1A1A] hover:bg-gray-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center sm:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#1A1A1A] hover:bg-gray-100 rounded-lg focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="sm:hidden bg-white border-b border-gray-200 px-6 pt-3 pb-4 space-y-1 shadow-md animate-in slide-in-from-top-2 duration-200"
        >
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`mobile-nav-${link.id}`}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-[#1A1A1A]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
