import React from 'react';
import { ProfileProvider } from './context/ProfileContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { EditProfileDrawer } from './components/EditProfileDrawer';

export default function App() {
  return (
    <ProfileProvider>
      <div className="min-h-screen bg-[#F9F9FB] text-[#1A1A1A] font-sans flex flex-col selection:bg-blue-600 selection:text-white">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-grow">
          <HeroSection />
          <AboutSection />
          <ResumeSection />
          <SkillsSection />
          <ProjectsSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Modals & Live Customization Drawers */}
        <ProjectModal />
        <ResumeModal />
        <EditProfileDrawer />
      </div>
    </ProfileProvider>
  );
}
