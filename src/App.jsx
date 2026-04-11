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

  // Generate Matrix-style binary particles
  const matrixParticles = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: (Math.floor(Math.random() * 25) * 4) + '%', // 25 columns
    delay: Math.random() * 4 + 's',
    size: (Math.random() * 20 + 12) + 'px', // Larger sizes 12-32px
    duration: (Math.random() * 3 + 3) + 's', // 3-6s duration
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
        {matrixParticles.map(particle => (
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
