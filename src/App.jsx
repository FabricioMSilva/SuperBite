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

  // Generate Matrix-style particles (binary + occasional logos)
  const matrixParticles = Array.from({ length: 80 }, (_, i) => {
    const isLogo = Math.random() < 0.025; // 2.5% chance for logo (even less frequent)
    return {
      id: i,
      left: isLogo ? Math.random() * 90 + '% ' : (Math.floor(Math.random() * 25) * 4) + '%', // Random positions for logos, columns for binary
      delay: Math.random() * 4 + 's',
      size: isLogo ? (Math.random() * 80 + 60) + 'px' : (Math.random() * 20 + 12) + 'px',
      duration: (Math.random() * 3 + 3) + 's',
      type: isLogo ? 'logo' : 'binary',
      digit: isLogo ? null : (Math.random() > 0.5 ? '1' : '0')
    };
  });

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
            className={particle.type === 'logo' ? 'logo-particle' : 'binary-particle'}
            style={{
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              fontSize: particle.size,
              width: particle.type === 'logo' ? particle.size : 'auto',
              height: particle.type === 'logo' ? particle.size : 'auto'
            }}
          >
            {particle.type === 'binary' ? particle.digit : (
              <img
                src="/images/logo/Logo_SuperBite.png"
                alt="Super Bite Logo"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="spaceship-container">
        <div className="spaceship">
          <div className="spaceship-body"></div>
          <div className="spaceship-wing"></div>
          <div className="spaceship-cockpit"></div>
          <div className="laser-beam"></div>
        </div>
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
