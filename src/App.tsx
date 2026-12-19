import { useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { AmbientBackground } from './components/AmbientBackground';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CurrentFocus } from './components/CurrentFocus';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';

export default function App() {
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080711] text-[#F5F5FA]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <AmbientBackground />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <Hero onResumeUnavailable={() => setResumeNoticeOpen(true)} />
        <About onResumeUnavailable={() => setResumeNoticeOpen(true)} />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <CurrentFocus />
        <Contact />
      </main>

      <Footer />

      <ResumeModal open={resumeNoticeOpen} onClose={() => setResumeNoticeOpen(false)} />
    </div>
  );
}
