import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { PageTransition } from './components/layout/PageTransition';
import { HomePage } from './pages/HomePage';
import { ManifestoPage } from './pages/ManifestoPage';
import { DirectorsPage } from './pages/DirectorsPage';
import { ExhibitionsPage } from './pages/ExhibitionsPage';
import { WorkshopsPage } from './pages/WorkshopsPage';
import { CollectivePage } from './pages/CollectivePage';

export const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 96);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <Navbar scrolled={scrolled} />
        <main>
          <PageTransition>
            {(displayLocation) => (
              <Routes location={displayLocation}>
                <Route path="/" element={<HomePage />} />
                <Route path="/manifesto" element={<ManifestoPage />} />
                <Route path="/directors" element={<DirectorsPage />} />
                <Route path="/exhibitions" element={<ExhibitionsPage />} />
                <Route path="/workshops" element={<WorkshopsPage />} />
                <Route path="/collective" element={<CollectivePage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            )}
          </PageTransition>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
