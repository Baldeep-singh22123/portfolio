import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  ExternalLink,
  Download,
  FileText
} from 'lucide-react';

export const ResumeSection: React.FC = () => {
  const { profile, education, certifications, setIsResumeModalOpen } = useProfile();
  const [activeTab, setActiveTab] = useState<'education' | 'certifications'>('education');

  return (
    <section id="resume" className="py-20 bg-[#F9F9FB]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold">
              Academic & Certification Track
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
              Resume & Qualifications
            </h2>
            <p className="text-base text-gray-600">
              Formal education at Lovely Professional University and verified industry certifications.
            </p>
          </div>

          {/* View CV Document Action */}
          <button
            id="resume-section-open-modal"
            onClick={() => setIsResumeModalOpen(true)}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-gray-800 transition-all duration-150 shadow-xs self-start md:self-auto cursor-pointer"
          >
            <FileText className="w-4 h-4 text-blue-400" />
            <span>View CV Document</span>
          </button>
        </div>

        {/* Tab Controls (Clean Minimalism Segmented Bar) */}
        <div className="flex items-center justify-start sm:justify-center mb-10 overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex p-1 bg-white rounded-xl border border-gray-200 shadow-2xs">
            <button
              id="tab-btn-education"
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
                activeTab === 'education'
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'text-gray-500 hover:text-[#1A1A1A] hover:bg-gray-50'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Education ({education.length})</span>
            </button>

            <button
              id="tab-btn-certifications"
              onClick={() => setActiveTab('certifications')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
                activeTab === 'certifications'
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'text-gray-500 hover:text-[#1A1A1A] hover:bg-gray-50'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Certifications ({certifications.length})</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="space-y-6">
          
          {/* TAB 1: EDUCATION */}
          {activeTab === 'education' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
              {education.map((item) => (
                <div
                  key={item.id}
                  id={`edu-card-${item.id}`}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:border-gray-300 transition-all duration-200 relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold">
                        {item.period}
                      </div>
                      {item.gpa && (
                        <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold text-xs border border-blue-200">
                          Grade: {item.gpa}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">
                        {item.institution}
                      </h3>
                      <p className="text-sm font-medium text-gray-600 mt-1">
                        {item.degree}
                      </p>
                    </div>

                    {item.description && (
                      <p className="text-sm text-gray-600 leading-relaxed pt-1">
                        {item.description}
                      </p>
                    )}

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-gray-100">
                        <ul className="space-y-1">
                          {item.highlights.map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: CERTIFICATIONS */}
          {activeTab === 'certifications' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  id={`cert-card-${cert.id}`}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:border-gray-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-100 text-gray-700">
                        {cert.date}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-[#1A1A1A] leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                        Issued by: <strong className="text-gray-800">{cert.issuer}</strong>
                      </p>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {cert.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gray-100 text-gray-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {cert.credentialUrl && (
                    <div className="pt-4 mt-4 border-t border-gray-100">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
