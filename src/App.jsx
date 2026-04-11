import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { Cursos } from './components/Cursos';
import { Empresa } from './components/Empresa';
import { Contato } from './components/Contato';
import { Footer } from './components/Footer';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [particles, setParticles] = useState([]);
  const [activeSection, setActiveSection] = useState(null);

  const launchMenu = () => {
    const newParticles = Array.from({ length: 22 }, (_, id) => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 72 + Math.random() * 80;
      return {
        id,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        size: 6 + Math.random() * 10,
        rotate: Math.random() * 360,
        color: Math.random() > 0.45 ? '#E50914' : '#111111',
        opacity: 0.5 + Math.random() * 0.5
      };
    });

    setParticles(newParticles);
    setTimeout(() => {
      setParticles([]);
      setMenuOpen(true);
    }, 520);
  };

  const handleNavigate = (section) => {
    setMenuOpen(false);
    setActiveSection(section);
  };

  const handleBack = () => {
    setActiveSection(null);
    setMenuOpen(false);
  };

  return (
    <div className="page-shell">
      <div className="fire-background">
        <div className="fire-particle" style={{left: '10%', animationDelay: '0s'}}></div>
        <div className="fire-particle" style={{left: '30%', animationDelay: '1s'}}></div>
        <div className="fire-particle" style={{left: '50%', animationDelay: '2s'}}></div>
        <div className="fire-particle" style={{left: '70%', animationDelay: '3s'}}></div>
        <div className="fire-particle" style={{left: '90%', animationDelay: '4s'}}></div>
        <div className="fire-particle" style={{left: '20%', animationDelay: '0.5s'}}></div>
        <div className="fire-particle" style={{left: '40%', animationDelay: '1.5s'}}></div>
        <div className="fire-particle" style={{left: '60%', animationDelay: '2.5s'}}></div>
        <div className="fire-particle" style={{left: '80%', animationDelay: '3.5s'}}></div>
        <div className="fire-particle" style={{left: '5%', animationDelay: '4.5s'}}></div>
      </div>
      <AnimatePresence mode="wait">
        {activeSection === null ? (
          <div key="header">
            <Header
              menuOpen={menuOpen}
              particles={particles}
              onLaunchMenu={launchMenu}
              onNavigate={handleNavigate}
            />
            <Footer />
          </div>
        ) : (
          <main key={activeSection}>
            {activeSection === 'cursos' && <Cursos onBack={handleBack} />}
            {activeSection === 'empresa' && <Empresa onBack={handleBack} />}
            {activeSection === 'contato' && <Contato onBack={handleBack} />}
            <Footer />
          </main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
