import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Process from './components/Process';
import TestimonialsAndContact from './components/TestimonialsAndContact';
import HireMe from './components/HireMe';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';
import ClientRequestsModal from './components/ClientRequestsModal';
import { getMe, logoutUser } from './lib/api';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState(null);

  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [viewMode, setViewMode] = useState(() =>
    window.location.pathname === '/admin' ? 'admin' : 'user'
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState('client');
  const [myRequestsOpen, setMyRequestsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Web Design');
  const [selectedEngagement, setSelectedEngagement] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  // Load current session from backend cookie on mount
  useEffect(() => {
    let active = true;
    getMe()
      .then((data) => {
        if (!active) return;
        const currentUser = data.user || null;
        setUser(currentUser);
        if (window.location.pathname === '/admin') {
          if (currentUser?.role === 'admin') {
            setViewMode('admin');
          } else {
            setViewMode('user');
            setAuthInitialTab('admin');
            setAuthModalOpen(true);
          }
        }
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  // Sync browser back/forward button for /admin
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/admin') {
        if (user?.role === 'admin') {
          setViewMode('admin');
        } else {
          setViewMode('user');
          setAuthInitialTab('admin');
          setAuthModalOpen(true);
        }
      } else {
        setViewMode('user');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [user]);

  // ScrollSpy to update active section in navbar automatically
  useEffect(() => {
    if (viewMode === 'admin') return;
    const sectionIds = ['home', 'about', 'services', 'skills', 'work', 'process', 'hire', 'contact'];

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
  }, [viewMode]);

  const navigateToMode = (mode) => {
    setViewMode(mode);
    const targetPath = mode === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (tab = 'client') => {
    setAuthInitialTab(tab);
    setAuthModalOpen(true);
  };

  const handleOpenAdminEntry = () => {
    if (user?.role === 'admin') {
      navigateToMode('admin');
    } else {
      handleOpenAuth('admin');
    }
  };

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setAuthModalOpen(false);
    if (loggedInUser?.role === 'admin') {
      navigateToMode('admin');
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // ignore
    }
    setUser(null);
    setMyRequestsOpen(false);
    if (viewMode === 'admin') {
      navigateToMode('user');
    }
    showToast('Logged out successfully.', 'success');
  };

  if (authChecked && viewMode === 'admin' && user?.role === 'admin') {
    return (
      <>
        <AdminPanel
          adminUser={user}
          onBackToPortfolio={() => navigateToMode('user')}
          onLogout={handleLogout}
          onShowToast={showToast}
        />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#08080a] text-white selection:bg-[#f5a623] selection:text-black font-sans relative overflow-x-hidden">
      {/* Navbar Header */}
      <Navbar
        activeSection={activeSection}
        user={user}
        onOpenAuth={handleOpenAuth}
        onOpenAdminPanel={handleOpenAdminEntry}
        onOpenMyRequests={() => setMyRequestsOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Sections (User Panel) */}
      <main className="relative">
        <Hero />
        <About />
        <Services
          onSelectService={(title) => {
            setSelectedService(title);
            setSelectedEngagement({ engagementType: 'Project Inquiry', serviceType: title });
          }}
        />
        <Skills />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <Process />
        <HireMe onSelectEngagement={(eng) => setSelectedEngagement(eng)} />
        <TestimonialsAndContact
          user={user}
          selectedService={selectedService}
          selectedEngagement={selectedEngagement}
          onAuthSuccess={handleAuthSuccess}
          onOpenAdminLogin={() => handleOpenAuth('admin')}
          onOpenAdminPanel={() => navigateToMode('admin')}
          onOpenMyRequests={() => setMyRequestsOpen(true)}
          onLogout={handleLogout}
          onShowToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={handleOpenAdminEntry} />

      {/* Interactive Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Client / Admin Login Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialTab={authInitialTab}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        onShowToast={showToast}
      />

      {/* Client My Requests Modal */}
      <ClientRequestsModal
        isOpen={myRequestsOpen}
        user={user}
        onClose={() => setMyRequestsOpen(false)}
      />

      {/* Interactive Toast Notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
