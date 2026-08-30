import React, { useState, useRef } from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  GraduationCap, 
  Award, 
  Code2, 
  CheckCircle2,
  FileText,
  Upload,
  FileCheck
} from 'lucide-react';

export const ResumeModal: React.FC = () => {
  const { 
    isResumeModalOpen, 
    setIsResumeModalOpen, 
    profile, 
    setProfile,
    education, 
    certifications, 
    skillCategories, 
    projects 
  } = useProfile();

  const [viewMode, setViewMode] = useState<'document' | 'standard'>(() => {
    return profile.customResumeUrl ? 'document' : 'standard';
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isResumeModalOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setProfile((prev) => ({
            ...prev,
            customResumeUrl: reader.result as string,
            customResumeName: file.name,
            customResumeType: file.type,
          }));
          setViewMode('document');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePrint = () => {
    if (viewMode === 'document' && profile.customResumeUrl) {
      const printWin = window.open('', '_blank');
      if (printWin) {
        if (profile.customResumeType?.includes('pdf')) {
          printWin.location.href = profile.customResumeUrl;
        } else {
          printWin.document.write(`<html><head><title>${profile.name} - CV</title></head><body style="margin:0;display:flex;justify-content:center;"><img src="${profile.customResumeUrl}" style="max-width:100%;height:auto;" onload="window.print();"/></body></html>`);
          printWin.document.close();
        }
      }
    } else {
      window.print();
    }
  };

  const handleDownload = () => {
    if (profile.customResumeUrl) {
      const link = document.createElement('a');
      link.href = profile.customResumeUrl;
      link.download = profile.customResumeName || `${profile.name.replace(/\s+/g, '_')}_CV`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.print();
    }
  };

  return (
    <div
      id="resume-view-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={() => setIsResumeModalOpen(false)}
    >
      <div
        id="resume-view-modal-content"
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden relative animate-in zoom-in-95 duration-200 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hidden file input for uploading custom CV document */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*,application/pdf,.doc,.docx"
          className="hidden"
          id="cv-document-file-input"
        />

        {/* Modal Top Control Bar */}
        <div className="px-5 py-3.5 bg-[#1A1A1A] text-white flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
              CV
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold leading-none">
                {profile.name} - Curriculum Vitae
              </h3>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {profile.university} • {profile.specialisation}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* View Mode Toggle if user has custom document */}
            {profile.customResumeUrl && (
              <div className="flex items-center bg-gray-800 p-1 rounded-lg border border-gray-700">
                <button
                  type="button"
                  onClick={() => setViewMode('document')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'document'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3 h-3" />
                  <span>My Document</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('standard')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'standard'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FileCheck className="w-3 h-3" />
                  <span>ATS Format</span>
                </button>
              </div>
            )}

            {/* Upload / Replace Document button */}
            <button
              id="upload-resume-doc-btn"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 transition-colors cursor-pointer"
              title="Upload PDF or Image CV document"
            >
              <Upload className="w-3.5 h-3.5 text-blue-400" />
              <span>{profile.customResumeUrl ? 'Change Document' : 'Upload Document'}</span>
            </button>

            <button
              id="print-resume-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              id="close-resume-modal-btn"
              onClick={() => setIsResumeModalOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
              aria-label="Close CV Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        {viewMode === 'document' && profile.customResumeUrl ? (
          <div className="flex-1 overflow-y-auto bg-gray-100 p-4 sm:p-6 flex flex-col items-center justify-start min-h-[420px]">
            {profile.customResumeType?.includes('pdf') || profile.customResumeUrl.startsWith('data:application/pdf') ? (
              <iframe
                src={profile.customResumeUrl}
                title="CV Document PDF"
                className="w-full h-[70vh] rounded-xl border border-gray-300 shadow-md bg-white"
              />
            ) : (
              <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                <img
                  src={profile.customResumeUrl}
                  alt="Curriculum Vitae Document"
                  className="w-full h-auto object-contain"
                />
              </div>
            )}
            <div className="mt-5 flex items-center gap-3 flex-wrap justify-center">
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#1A1A1A] text-white hover:bg-gray-800 shadow-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Document</span>
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 cursor-pointer"
              >
                <Upload className="w-4 h-4 text-blue-600" />
                <span>Upload New Version</span>
              </button>
            </div>
          </div>
        ) : (
          /* Printable ATS-Style Resume Sheet */
          <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-[#1A1A1A] bg-white font-sans print:p-0">
            
            {/* Header */}
            <div className="border-b border-gray-200 pb-5 space-y-2 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] uppercase">
                {profile.name}
              </h1>
              <p className="text-sm sm:text-base font-bold text-blue-600">
                {profile.title} • {profile.specialisation}
              </p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-gray-600 pt-1">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  {profile.email}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  {profile.location} ({profile.university})
                </span>
                {profile.phone && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      {profile.phone}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] border-b border-gray-200 pb-1">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] border-b border-gray-200 pb-1 flex items-center justify-between">
                <span>Education</span>
                <GraduationCap className="w-4 h-4 text-blue-600" />
              </h2>
              
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="space-y-1 text-xs sm:text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold text-[#1A1A1A]">
                      <div>
                        <span>{edu.degree}</span>
                        <span className="font-normal text-blue-600"> — {edu.field}</span>
                      </div>
                      <span className="text-gray-400 text-xs font-normal">{edu.period}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600 font-medium">
                      <span>{edu.institution}, {edu.location}</span>
                      {edu.gpa && <span className="font-bold text-blue-600">{edu.gpa}</span>}
                    </div>
                    <ul className="list-disc list-inside text-xs text-gray-600 space-y-0.5 pt-1">
                      {edu.highlights.map((hl, idx) => (
                        <li key={idx}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Matrix */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] border-b border-gray-200 pb-1 flex items-center justify-between">
                <span>Technical Skills</span>
                <Code2 className="w-4 h-4 text-blue-600" />
              </h2>
              <div className="space-y-1 text-xs text-gray-700">
                {skillCategories.map((group, gIdx) => (
                  <div key={gIdx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <span className="font-bold text-[#1A1A1A] min-w-[170px]">{group.category}:</span>
                    <span className="text-gray-600">
                      {group.skills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Projects */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] border-b border-gray-200 pb-1">
                Key Projects
              </h2>
              <div className="space-y-3">
                {projects.slice(0, 3).map((proj) => (
                  <div key={proj.id} className="space-y-0.5 text-xs sm:text-sm">
                    <div className="font-bold text-[#1A1A1A] flex items-center justify-between">
                      <span>{proj.title}</span>
                      <span className="text-gray-400 text-[11px] font-normal">{proj.category}</span>
                    </div>
                    <p className="text-xs text-gray-600">{proj.description}</p>
                    <p className="text-[11px] text-blue-600 font-medium">
                      Tech Stack: {proj.tags.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] border-b border-gray-200 pb-1 flex items-center justify-between">
                <span>Certifications & Honors</span>
                <Award className="w-4 h-4 text-blue-600" />
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                {certifications.map((cert) => (
                  <div key={cert.id} className="p-2.5 rounded-lg bg-[#F9F9FB] border border-gray-200">
                    <div className="font-bold text-[#1A1A1A]">{cert.title}</div>
                    <div className="text-gray-500 text-[11px]">{cert.issuer} • {cert.date}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
