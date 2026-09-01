import React from 'react';
import { X, ExternalLink, ShieldCheck, Download } from 'lucide-react';

interface ProjectProofModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  category: string;
  imageUrl: string;
  githubUrl?: string;
}

export const ProjectProofModal: React.FC<ProjectProofModalProps> = ({
  isOpen,
  onClose,
  title,
  category,
  imageUrl,
  githubUrl,
}) => {
  if (!isOpen || !imageUrl) return null;

  return (
    <div
      id="proof-viewer-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="proof-viewer-modal-content"
        className="bg-[#1A1A1A] rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-gray-800 overflow-hidden relative animate-in zoom-in-95 duration-200 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="px-5 py-3.5 bg-[#141414] text-white flex items-center justify-between gap-3 border-b border-gray-800 flex-shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white truncate flex items-center gap-2">
                <span>{title}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-600/30 text-blue-300 border border-blue-500/30 hidden sm:inline-block">
                  Verified Proof
                </span>
              </h3>
              <p className="text-[11px] text-gray-400 truncate">
                {category} • Live Working Application Interface Proof
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            <a
              href={imageUrl}
              download={`${title.replace(/\s+/g, '_')}_Proof.png`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Save Image</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Image Body */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-[#0F0F0F] flex flex-col items-center justify-center min-h-[350px]">
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl overflow-hidden border border-gray-800">
            <img
              src={imageUrl}
              alt={`${title} Proof Screenshot`}
              className="w-full h-auto object-contain block"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
