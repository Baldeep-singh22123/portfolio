import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  X, 
  ExternalLink, 
  Layers, 
  CheckCircle2, 
  Sparkles, 
  Activity, 
  Tag,
  ShieldCheck,
  Image as ImageIcon
} from 'lucide-react';
import { ProjectProofModal } from './ProjectProofModal';

export const ProjectModal: React.FC = () => {
  const { selectedProject, setSelectedProject } = useProfile();
  const [isProofOpen, setIsProofOpen] = useState(false);

  if (!selectedProject) return null;

  return (
    <div
      id="project-detail-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={() => setSelectedProject(null)}
    >
      <div
        id="project-detail-modal-content"
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 my-auto relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-[#1A1A1A] text-white rounded-t-2xl relative">
          {/* Close Button */}
          <button
            id="project-modal-close-btn"
            onClick={() => setSelectedProject(null)}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-2 pr-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] uppercase tracking-widest font-bold bg-blue-600 text-white shadow-xs">
              <Sparkles className="w-3 h-3 text-blue-200" />
              {selectedProject.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              {selectedProject.title}
            </h3>
            <p className="text-sm text-gray-300">
              {selectedProject.subtitle}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Subtitle & Full Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Project Overview
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              {selectedProject.longDescription || selectedProject.description}
            </p>
          </div>

          {/* Key Performance Metrics */}
          {selectedProject.metrics && selectedProject.metrics.length > 0 && (
            <div className="p-4 rounded-xl bg-[#F9F9FB] border border-gray-200 space-y-2">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-blue-600" />
                <span>Highlights</span>
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {selectedProject.metrics.map((metric, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-3 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-[#1A1A1A] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architectural Breakdown */}
          {selectedProject.architectureDetails && selectedProject.architectureDetails.length > 0 && (
            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Implementation Details</span>
              </h5>
              <div className="space-y-2">
                {selectedProject.architectureDetails.map((detail, dIdx) => (
                  <div
                    key={dIdx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F9F9FB] border border-gray-200 text-xs sm:text-sm text-gray-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div className="space-y-2">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              <span>Technologies Used</span>
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {selectedProject.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-100 text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Verified Proof Banner / Image Preview */}
          {selectedProject.proofImageUrl && (
            <div className="p-4 rounded-xl bg-[#F9F9FB] border border-gray-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Verified Application Proof</span>
                </h5>
                <button
                  onClick={() => setIsProofOpen(true)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>Expand Proof</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              <div
                onClick={() => setIsProofOpen(true)}
                className="relative group rounded-lg overflow-hidden border border-gray-200 cursor-pointer bg-white shadow-xs"
              >
                <img
                  src={selectedProject.proofImageUrl}
                  alt={selectedProject.title}
                  className="w-full h-44 object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-2">
                  <ImageIcon className="w-4 h-4" />
                  <span>Click to view full screenshot</span>
                </div>
              </div>
            </div>
          )}

          {/* Footer Action Buttons */}
          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              {selectedProject.proofImageUrl && (
                <button
                  id="modal-view-proof-btn"
                  onClick={() => setIsProofOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-blue-600 shadow-xs transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>View Proof Screenshot</span>
                </button>
              )}

              {selectedProject.githubUrl && (
                <a
                  id="modal-github-link"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-[#1A1A1A] cursor-pointer"
            >
              Close
            </button>
          </div>

        </div>
      </div>

      {/* Proof Viewer Modal */}
      {selectedProject.proofImageUrl && (
        <ProjectProofModal
          isOpen={isProofOpen}
          onClose={() => setIsProofOpen(false)}
          title={selectedProject.title}
          category={selectedProject.category}
          imageUrl={selectedProject.proofImageUrl}
          githubUrl={selectedProject.githubUrl}
        />
      )}
    </div>
  );
};
