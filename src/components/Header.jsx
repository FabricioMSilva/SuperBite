import { motion, AnimatePresence } from 'framer-motion';

export function Header({ menuOpen, particles, onLaunchMenu, onNavigate }) {
  return (
    <header className="hero-section">
      <div className="hero-content">
        <div className="logo-section">
          <img
            src="/images/logo/Logo_SuperBite.png"
            alt="Super Byte Logo"
            className="logo-img"
          />
        </div>
        <span className="eyebrow">Bem-vindo ao Super Byte</span>
        <h1>Robótica - Games - Programação - veja como Desenvolvimento Web</h1>
        <p>
          Inserindo crianças, jovens e adultos no mundo da Tecnologia! Super Byte VR oferece
          cursos de Robótica, Criação de Jogos, Programação, Robotica e criação Site e
          Aplicativos web. Desenvolvendo o futuro, um aluno por vez.
        </p>
        <div className="hero-actions">
          <AnimatePresence>
            {particles.length > 0 && (
              <motion.div
                className="explosion-overlay"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.3 }}
                transition={{ duration: 0.4 }}
              />
            )}
            {particles.map((particle) => (
              <motion.span
                key={particle.id}
                className="particle"
                style={{
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                  opacity: particle.opacity
                }}
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{
                  opacity: 0,
                  x: particle.x,
                  y: particle.y,
                  rotate: particle.rotate,
                  scale: 0.35
                }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />
            ))}
          </AnimatePresence>

          {!menuOpen ? (
            <motion.button
              className="button menu-button"
              onClick={onLaunchMenu}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              Clique Aqui
            </motion.button>
          ) : (
            <motion.div
              className="menu-options expanded"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              {[
                { label: 'Cursos', key: 'cursos' },
                { label: 'Contato', key: 'contato' },
                { label: 'Empresa', key: 'empresa' },
                { label: 'Agenda', key: 'contato' }
              ].map((item, index) => (
                <motion.button
                  key={item.label}
                  className="button menu-item"
                  onClick={() => onNavigate(item.key)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.12 * index }}
                  whileHover={{ y: -2, scale: 1.02 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}
