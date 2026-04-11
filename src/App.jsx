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

  // Generate binary particles
  const binaryParticles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100 + '%',
    delay: Math.random() * 3 + 's',
    size: Math.random() * 6 + 2 + 'px',
    duration: (Math.random() * 2 + 2) + 's',
    digit: Math.random() > 0.5 ? '1' : '0'
  }));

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
        {binaryParticles.map(particle => (
          <div
            key={particle.id}
            className="binary-particle"
            style={{
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              fontSize: particle.size
            }}
          >
            {particle.digit}
          </div>
        ))}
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
