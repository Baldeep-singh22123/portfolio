import React from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  ArrowUp, 
  GraduationCap, 
  Edit3,
  FileText
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { profile, setIsEditDrawerOpen, setIsResumeModalOpen } = useProfile();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <footer id="site-footer" className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white font-bold text-base shadow-sm">
                {initials || 'BS'}
              </div>
              <div>
                <h3 className="font-bold text-lg text-white leading-none">
                  {profile.name}
                </h3>
                <p className="text-xs text-indigo-400 mt-1 font-semibold">
                  {profile.specialisation || 'AI | ML'}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              {profile.tagline || 'Crafting Next-Gen Neural Architectures & Intelligent Data-Driven Systems'}
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>{profile.university}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">About & Profile</a>
              </li>
              <li>
                <a href="#resume" className="hover:text-white transition-colors">Resume & Education</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">Skills & Tech Stack</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">Featured AI Projects</a>
              </li>
            </ul>
          </div>

          {/* Connect & Actions */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Actions & Social
            </h4>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setIsResumeModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                <span>View Full CV</span>
              </button>

              <button
                onClick={() => setIsEditDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-800 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Edit Portfolio Info</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {profile.name}. All rights reserved. • {profile.university}
          </div>

          <button
            id="footer-back-to-top-btn"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
