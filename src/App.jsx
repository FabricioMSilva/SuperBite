import { useState, useEffect } from 'react';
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
  const [currentLogo, setCurrentLogo] = useState(null);
  const [spaceshipPosition, setSpaceshipPosition] = useState(50); // percentage
  const [laserActive, setLaserActive] = useState(false);
  const [explosion, setExplosion] = useState(null);

  // Generate binary particles
  const binaryParticles = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: (Math.floor(Math.random() * 25) * 4) + '%',
    delay: Math.random() * 4 + 's',
    size: (Math.random() * 20 + 12) + 'px',
    duration: (Math.random() * 3 + 3) + 's',
    digit: Math.random() > 0.5 ? '1' : '0'
  }));

  // Spawn next logo
  const spawnLogo = () => {
    const newLogo = {
      id: Date.now(),
      left: Math.random() * 80 + 10 + '%', // 10-90%
      size: (Math.random() * 80 + 60) + 'px',
      startTime: Date.now()
    };
    setCurrentLogo(newLogo);
    // Spaceship slides to new position
    setSpaceshipPosition(parseFloat(newLogo.left));
  };

  // Check logo position
  useEffect(() => {
    if (!currentLogo) return;

    const checkPosition = () => {
      const elapsed = (Date.now() - currentLogo.startTime) / 1000;
      const duration = 3; // match CSS duration
      const progress = elapsed / duration;

      if (progress >= 0.5 && progress < 0.6 && !laserActive) { // 50% height
        setLaserActive(true);
      } else if (progress >= 0.6 && laserActive) { // 60% height
        setExplosion({ left: currentLogo.left, top: '60%' });
        setCurrentLogo(null);
        setLaserActive(false);
        setTimeout(() => {
          setExplosion(null);
          spawnLogo(); // Spawn next logo after 1.2s
        }, 1200);
      }
    };

    const interval = setInterval(checkPosition, 50); // More frequent checks
    return () => clearInterval(interval);
  }, [currentLogo, laserActive]);

  // Initial spawn
  useEffect(() => {
    spawnLogo();
  }, []);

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
        {currentLogo && (
          <div
            className="logo-particle"
            style={{
              left: currentLogo.left,
              width: currentLogo.size,
              height: currentLogo.size,
              animation: 'fall 3s linear infinite'
            }}
          >
            <img
              src="/images/logo/Logo_SuperBite.png"
              alt="Super Bite Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        )}
        {explosion && (
          <div
            className="explosion"
            style={{
              left: explosion.left,
              top: explosion.top
            }}
          >
            💥
          </div>
        )}
      </div>
      <div className="spaceship-container">
        <div
          className="spaceship"
          style={{
            left: spaceshipPosition + '%',
            animation: 'none' // Disable default animation when repositioning
          }}
        >
          <div className="spaceship-body"></div>
          <div className="spaceship-wing"></div>
          <div className="spaceship-cockpit"></div>
          <div className={`laser-beam ${laserActive ? 'active' : ''}`}></div>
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
