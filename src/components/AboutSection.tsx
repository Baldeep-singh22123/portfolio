import React from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  Brain, 
  Target, 
  Zap, 
  BookOpen 
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { profile } = useProfile();

  const focusPillars = [
    {
      icon: Brain,
      title: 'Machine Learning & Python',
      description: 'Implementing ML models and neural network basics using Python and PyTorch.',
    },
    {
      icon: Target,
      title: 'Data Science & Vision',
      description: 'Data analysis with Pandas & NumPy and image processing using OpenCV.',
    },
    {
      icon: Zap,
      title: 'Practical Development',
      description: 'Building modern student projects, cloud integration, and C++ systems.',
    },
    {
      icon: BookOpen,
      title: 'Academic Foundation',
      description: 'Studying core CS, algorithms, and data structures at Lovely Professional University.',
    },
  ];

  return (
    <section id="about-details" className="py-14 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-8 space-y-1">
          <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold">
            About Me
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] tracking-tight">
            Background & Technical Focus
          </h2>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Academic & Technical Journey */}
          <div className="lg:col-span-6 space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
            <p className="font-medium text-[#1A1A1A]">
              Pursuing B.Tech in Computer Science Engineering (AI & ML) at <strong className="text-blue-600 font-semibold">{profile.university}</strong>.
            </p>
            
            <p>
              Dedicated engineering student with strong foundations in Python, C++, Data Structures & Algorithms, and modern AI/LLM toolchains. Experienced in building practical prototypes spanning weather-driven recommendation systems with Firebase and embedded intrusion detection hardware.
            </p>

            <p>
              Committed to writing clean, maintainable code, solving algorithmic challenges, and integrating AI capabilities into robust user-facing applications.
            </p>
          </div>

          {/* Right Column: 4 Focus Pillars Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {focusPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#F9F9FB] border border-gray-100 hover:border-gray-300 transition-all duration-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-white shadow-2xs text-blue-600 shrink-0 border border-gray-100">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-gray-500 leading-snug">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

