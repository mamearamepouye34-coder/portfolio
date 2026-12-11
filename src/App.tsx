import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AboutSection from './components/portfolio/AboutSection';
import ContactSection from './components/portfolio/ContactSection';
import CustomCursor from './components/portfolio/CustomCursor';
import ExpertisesSection from './components/portfolio/ExpertisesSection';
import HeroSection from './components/portfolio/HeroSection';
import ImmersiveQuoteSection from './components/portfolio/ImmersiveQuoteSection';
import LoaderScreen from './components/portfolio/LoaderScreen';
import Navbar from './components/portfolio/Navbar';
import ProjectModal from './components/portfolio/ProjectModal';
import ProjectsSection from './components/portfolio/ProjectsSection';
import { PortfolioProvider } from './context/PortfolioContext';
import type { ProjectItem } from './data/portfolio';
import AdminPage from './pages/AdminPage';

function PortfolioHome() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-[var(--pf-bg)] text-[var(--pf-fg)]">
      <LoaderScreen />
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ExpertisesSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ImmersiveQuoteSection />
      </main>

      <ContactSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PortfolioProvider>
  );
}
