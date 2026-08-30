import React from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  Code2, 
  Layers, 
  HeartHandshake
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { skillCategories } = useProfile();

  const getCategoryIcon = (category: string) => {
    if (category.toLowerCase().includes('soft')) {
      return <HeartHandshake className="w-5 h-5 text-blue-600" />;
    }
    if (category.toLowerCase().includes('additional')) {
      return <Layers className="w-5 h-5 text-blue-600" />;
    }
    return <Code2 className="w-5 h-5 text-blue-600" />;
  };

  return (
    <section id="skills" className="py-20 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold">
            Skills & Abilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
            Skills & Proficiencies
          </h2>
          <p className="text-base text-gray-600">
            A comprehensive breakdown of core technical proficiencies, additional domain interests, and key interpersonal strengths.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((group, idx) => (
            <div
              key={idx}
              className="bg-[#F9F9FB] rounded-2xl p-6 sm:p-7 border border-gray-100 hover:border-gray-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-gray-200/70 pb-4">
                  <div className="p-2.5 rounded-xl bg-white shadow-xs border border-gray-100">
                    {getCategoryIcon(group.category)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1A1A1A]">
                      {group.category}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {group.skills.length} skills listed
                    </p>
                  </div>
                </div>

                {/* Simplified Skill Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {group.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white text-[#1A1A1A] border border-gray-200/80 shadow-xs hover:border-blue-400 hover:text-blue-600 transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

