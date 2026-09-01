import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ProfileData,
  EducationItem,
  CertificationItem,
  ExperienceItem,
  SkillCategory,
  ProjectItem,
  ContactMessage,
} from '../types';
import {
  initialProfileData,
  initialEducation,
  initialCertifications,
  initialExperience,
  initialSkillCategories,
  initialProjects,
} from '../data/defaultData';

interface ProfileContextType {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
  education: EducationItem[];
  setEducation: React.Dispatch<React.SetStateAction<EducationItem[]>>;
  certifications: CertificationItem[];
  setCertifications: React.Dispatch<React.SetStateAction<CertificationItem[]>>;
  experience: ExperienceItem[];
  setExperience: React.Dispatch<React.SetStateAction<ExperienceItem[]>>;
  skillCategories: SkillCategory[];
  setSkillCategories: React.Dispatch<React.SetStateAction<SkillCategory[]>>;
  projects: ProjectItem[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  isEditDrawerOpen: boolean;
  setIsEditDrawerOpen: (open: boolean) => void;
  isResumeModalOpen: boolean;
  setIsResumeModalOpen: (open: boolean) => void;
  selectedProject: ProjectItem | null;
  setSelectedProject: (project: ProjectItem | null) => void;
  messages: ContactMessage[];
  addContactMessage: (msg: ContactMessage) => void;
  resetToDefault: () => void;
  exportJSON: () => void;
  importJSON: (jsonString: string) => boolean;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'baldeep_portfolio_data_v11';

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_profile`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.avatarUrl && parsed.avatarUrl.includes('unsplash.com')) {
          parsed.avatarUrl = initialProfileData.avatarUrl;
        }
        return parsed;
      }
      return initialProfileData;
    } catch {
      return initialProfileData;
    }
  });

  const [education, setEducation] = useState<EducationItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_education`);
      return saved ? JSON.parse(saved) : initialEducation;
    } catch {
      return initialEducation;
    }
  });

  const [certifications, setCertifications] = useState<CertificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_certifications`);
      return saved ? JSON.parse(saved) : initialCertifications;
    } catch {
      return initialCertifications;
    }
  });

  const [experience, setExperience] = useState<ExperienceItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_experience`);
      return saved ? JSON.parse(saved) : initialExperience;
    } catch {
      return initialExperience;
    }
  });

  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_skills`);
      return saved ? JSON.parse(saved) : initialSkillCategories;
    } catch {
      return initialSkillCategories;
    }
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_projects`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed
            .filter((p: ProjectItem) => p.id !== 'proj-3')
            .map((p: ProjectItem) => {
              const defaultP = initialProjects.find((ip) => ip.id === p.id);
              return {
                ...p,
                proofImageUrl: p.proofImageUrl || defaultP?.proofImageUrl,
                proofTitle: p.proofTitle || defaultP?.proofTitle,
              };
            });
        }
      }
      return initialProjects;
    } catch {
      return initialProjects;
    }
  });

  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    try {
      const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_messages`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_profile`, JSON.stringify(profile));
    } catch (e) {
      console.warn('Storage limit reached', e);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_education`, JSON.stringify(education));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_certifications`, JSON.stringify(certifications));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_experience`, JSON.stringify(experience));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_skills`, JSON.stringify(skillCategories));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_projects`, JSON.stringify(projects));
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_messages`, JSON.stringify(messages));
    } catch (e) {
      console.warn('Storage error', e);
    }
  }, [education, certifications, experience, skillCategories, projects, messages]);

  const addContactMessage = (msg: ContactMessage) => {
    setMessages((prev) => [msg, ...prev]);
  };

  const resetToDefault = () => {
    setProfile(initialProfileData);
    setEducation(initialEducation);
    setCertifications(initialCertifications);
    setExperience(initialExperience);
    setSkillCategories(initialSkillCategories);
    setProjects(initialProjects);
  };

  const exportJSON = () => {
    const data = {
      profile,
      education,
      certifications,
      experience,
      skillCategories,
      projects,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.toLowerCase().replace(/\s+/g, '_')}_portfolio_data.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.profile) setProfile(parsed.profile);
      if (parsed.education) setEducation(parsed.education);
      if (parsed.certifications) setCertifications(parsed.certifications);
      if (parsed.experience) setExperience(parsed.experience);
      if (parsed.skillCategories) setSkillCategories(parsed.skillCategories);
      if (parsed.projects) setProjects(parsed.projects);
      return true;
    } catch (err) {
      console.error('Failed to import JSON', err);
      return false;
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        setProfile,
        education,
        setEducation,
        certifications,
        setCertifications,
        experience,
        setExperience,
        skillCategories,
        setSkillCategories,
        projects,
        setProjects,
        isEditDrawerOpen,
        setIsEditDrawerOpen,
        isResumeModalOpen,
        setIsResumeModalOpen,
        selectedProject,
        setSelectedProject,
        messages,
        addContactMessage,
        resetToDefault,
        exportJSON,
        importJSON,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
