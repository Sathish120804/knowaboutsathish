import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { SelectedWork } from './components/work/SelectedWork';
import { GitHubActivity } from './components/github/GitHubActivity';
import { Skills } from './components/skills/Skills';
import { Experience } from './components/experience/Experience';
import { Education } from './components/education/Education';
import { ResumeSection } from './components/resume/ResumeSection';
import { Contact } from './components/contact/Contact';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-textMain-light dark:text-textMain-dark transition-colors duration-200 relative">
        <Navbar />
        <main>
          <Hero />
          <About />
          <SelectedWork />
          <GitHubActivity />
          <Skills />
          <Experience />
          <Education />
          <ResumeSection />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </ThemeProvider>
  );
}

export default App;
