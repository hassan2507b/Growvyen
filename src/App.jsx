import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Process from './components/Process';
import TestimonialsAndContact from './components/TestimonialsAndContact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // ScrollSpy to update active section in navbar automatically
  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'work', 'process', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#08080a] text-white selection:bg-[#f5a623] selection:text-black font-sans relative overflow-x-hidden">
      {/* Navbar Header */}
      <Navbar activeSection={activeSection} />

      {/* Main Sections */}
      <main className="relative">
        {/* Hero Section */}
        <Hero />

        {/* About Me Section */}
        <About />

        {/* My Services Section */}
        <Services />

        {/* Featured Projects Section */}
        <Projects onSelectProject={(project) => setSelectedProject(project)} />

        {/* My Skills Section */}
        <Skills />

        {/* My Process Section */}
        <Process />

        {/* Testimonials & Contact Form Section */}
        <TestimonialsAndContact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Toast Notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
