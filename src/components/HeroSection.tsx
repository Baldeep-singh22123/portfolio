import React, { useRef } from 'react';
import { useProfile } from '../context/ProfileContext';
import avatarImg from '../assets/avatar.jpg';
import { 
  FileText, 
  ArrowRight, 
  Linkedin, 
  Github, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Sparkles, 
  ExternalLink,
  Camera,
  Upload
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { profile, setProfile, setIsResumeModalOpen } = useProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setProfile((prev) => ({
            ...prev,
            avatarUrl: reader.result as string,
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section
      id="about"
      className="pt-32 pb-20 md:pt-40 md:pb-28 bg-[#F9F9FB] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          
          {/* Left Column: Clean Typography & Hero Content */}
          <div className="lg:col-span-7 flex flex-col justify-start text-left pt-2">
            <span className="text-blue-600 font-semibold tracking-[0.2em] uppercase text-xs mb-4">
              Student Portfolio
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[80px] leading-[0.95] font-bold tracking-tight mb-6 text-[#1A1A1A]">
              {profile.name.split(' ')[0]}<br />
              <span className="text-[#1A1A1A]">{profile.name.split(' ').slice(1).join(' ') || 'Singh'}</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed mb-8 font-normal">
              {profile.bio || 'Computer Science undergraduate student at Lovely Professional University focusing on AI & Machine Learning.'}
            </p>

            {/* High-Contrast Action Buttons */}
            <div className="flex flex-wrap gap-4 items-center">
              <a
                id="hero-projects-cta"
                href="#projects"
                className="bg-[#1A1A1A] text-white px-8 sm:px-10 py-4 text-sm font-semibold rounded-xl hover:bg-gray-800 transition-all shadow-xs inline-flex items-center justify-center gap-2 text-center"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 text-gray-300" />
              </a>

              <button
                id="hero-resume-cta"
                onClick={() => setIsResumeModalOpen(true)}
                className="border border-gray-300 text-[#1A1A1A] bg-white px-8 sm:px-10 py-4 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-all shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Resume / CV</span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean Minimalist Structural Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-center">
            
            {/* Profile Avatar Minimalist Card */}
            <div 
              id="hero-profile-card"
              className="bg-white p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-5"
            >
              {/* Hidden file input for 1-click photo change */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
                id="hero-avatar-file-input"
              />

              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0 group cursor-pointer"
                title="Click to change photo"
              >
                <img
                  id="hero-avatar-image"
                  src={profile.avatarUrl || avatarImg}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-semibold gap-1">
                  <Camera className="w-5 h-5 text-white" />
                  <span>Change</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold">
                  AI & ML Engineer
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] leading-tight">
                  {profile.name}
                </h3>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span>{profile.location}</span>
                </p>
                {/* Social Links */}
                <div className="flex items-center gap-2 pt-1">
                  {profile.linkedin && (
                    <a
                      id="hero-social-linkedin"
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#1A1A1A] transition-colors p-1"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {profile.github && (
                    <a
                      id="hero-social-github"
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#1A1A1A] transition-colors p-1"
                      title="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {profile.email && (
                    <a
                      id="hero-social-email"
                      href={`mailto:${profile.email}`}
                      className="text-gray-400 hover:text-blue-600 transition-colors p-1"
                      title="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* University Card */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-100">
              <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold mb-2">
                University
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-1">
                {profile.university}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                Pursuing excellence in engineering and technology within a global academic environment. {profile.degree}
              </p>
            </div>

            {/* Specialisation Card */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-100">
              <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold mb-2">
                Specialisation
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-1">
                {profile.specialisation || 'AI | ML'} Specialist
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                Focused on deep learning architectures, neural networks, computer vision, and predictive modeling for real-world impact.
              </p>
            </div>

            {/* Metric Blocks (Clean Minimalism Dual Stats Grid) */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1A1A1A] text-white p-5 sm:p-6 rounded-2xl flex flex-col justify-between h-28 sm:h-32 shadow-sm">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
                  {profile.stats[0]?.label || 'Projects'}
                </span>
                <span className="text-3xl sm:text-4xl font-bold font-sans">
                  {profile.stats[0]?.value || '12+'}
                </span>
              </div>

              <div className="bg-blue-600 text-white p-5 sm:p-6 rounded-2xl flex flex-col justify-between h-28 sm:h-32 shadow-sm">
                <span className="text-[10px] uppercase tracking-widest text-blue-200 font-semibold">
                  {profile.stats[1]?.label || 'Honors / Certs'}
                </span>
                <span className="text-3xl sm:text-4xl font-bold font-sans">
                  {profile.stats[1]?.value || '05'}
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
