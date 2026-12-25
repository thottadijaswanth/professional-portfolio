import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem } from './data/portfolio';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const [ready, setReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [initialPlate, setInitialPlate] = useState(0);
  const [externalCertId, setExternalCertId] = useState<string | null>(null);

  const handlePreloaderComplete = useCallback(() => setReady(true), []);
  const handleSelectProject = useCallback((project: ProjectItem, plate = 0) => {
    setInitialPlate(plate);
    setSelectedProject(project);
  }, []);
  const handleCloseProject = useCallback(() => setSelectedProject(null), []);
  const handleOpenCertificate = useCallback((certId: string) => setExternalCertId(certId), []);
  const handleClearExternalCert = useCallback(() => setExternalCertId(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B1224]">
        <CustomCursor />
        <Preloader onComplete={handlePreloaderComplete} />
        <Navbar />

        <main>
          <Hero ready={ready} />
          <About />
          <Skills />
          <Projects onSelectProject={handleSelectProject} />
          <Achievements onOpenCertificate={handleOpenCertificate} />
          <Education />
          <Certifications
            externalSelectedId={externalCertId}
            onClearExternal={handleClearExternalCert}
          />
        </main>

        <Contact />

        <ProjectModal
          project={selectedProject}
          initialPlateIndex={initialPlate}
          onClose={handleCloseProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
