import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  ExternalLink, 
  ArrowUpRight, 
  Eye, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  Cpu,
  Image as ImageIcon
} from 'lucide-react';
import { ProjectItem } from '../types';
import { ProjectProofModal } from './ProjectProofModal';

export const ProjectsSection: React.FC = () => {
  const { projects, setSelectedProject } = useProfile();
  const [proofModalProject, setProofModalProject] = useState<ProjectItem | null>(null);

  const handleProofClick = (e: React.MouseEvent, project: ProjectItem) => {
    if (project.proofImageUrl) {
      e.preventDefault();
      setProofModalProject(project);
    }
  };

  return (
    <section id="projects" className="py-20 bg-[#F9F9FB]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold">
            Project Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
            Featured Projects
          </h2>
          <p className="text-base text-gray-600">
            Practical implementations combining generative AI services, cloud database integration, and embedded systems programming.
          </p>
        </div>

        {/* Projects Grid (Plain text, no pictures, clean card structure) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:border-gray-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header row with Category and Featured badge */}
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] uppercase tracking-widest font-bold bg-blue-50 text-blue-700 border border-blue-100">
                    {project.category}
                  </span>
                  
                  {project.metrics && project.metrics[0] && (
                    <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-200">
                      {project.metrics[0]}
                    </span>
                  )}
                </div>

                {/* Title and Subtitle */}
                <div>
                  <h3 
                    onClick={() => setSelectedProject(project)}
                    className="text-xl sm:text-2xl font-bold text-[#1A1A1A] hover:text-blue-600 transition-colors cursor-pointer flex items-center justify-between gap-2"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-transform" />
                  </h3>
                  <p className="text-sm font-medium text-blue-600 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Plain Text Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions with Proof button and Details */}
              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between gap-3">
                <button
                  id={`view-details-${project.id}`}
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-[#1A1A1A] flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-gray-400" />
                  <span>Details</span>
                </button>

                {project.proofImageUrl ? (
                  <button
                    id={`proof-btn-${project.id}`}
                    onClick={(e) => handleProofClick(e, project)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#1A1A1A] text-white hover:bg-blue-600 transition-all duration-150 shadow-xs cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Proof</span>
                    <ImageIcon className="w-3.5 h-3.5 text-blue-300" />
                  </button>
                ) : project.liveDemoUrl ? (
                  <a
                    id={`proof-btn-${project.id}`}
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#1A1A1A] text-white hover:bg-blue-600 transition-all duration-150 shadow-xs"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Proof</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : null}
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Proof Viewer Modal */}
      {proofModalProject && (
        <ProjectProofModal
          isOpen={!!proofModalProject}
          onClose={() => setProofModalProject(null)}
          title={proofModalProject.title}
          category={proofModalProject.category}
          imageUrl={proofModalProject.proofImageUrl || ''}
          githubUrl={proofModalProject.githubUrl}
        />
      )}
    </section>
  );
};

