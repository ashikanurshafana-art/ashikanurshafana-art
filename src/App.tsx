import { MotionConfig } from 'framer-motion';
import { LocaleProvider } from './context/LocaleContext';
import { CustomCursor } from './components/CustomCursor';
import { AmbientGlowLayer } from './components/AmbientGlowLayer';
import { Navbar } from './components/Navbar';
import { SideRail } from './components/SideRail';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationSection } from './components/CertificationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LocaleProvider>
        <div className="relative min-h-screen bg-graph-paper text-[#10203A] dark:text-[#F1F5F9] transition-colors duration-200">
          <AmbientGlowLayer />
          <CustomCursor />
          <Navbar />
        <SideRail />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <CertificationSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        </div>
      </LocaleProvider>
    </MotionConfig>
  );
}

export default App;
