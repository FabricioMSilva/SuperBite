import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const cursos = ['Robótica', 'Criação de Games', 'Programação', 'Desenvolvimento Web'];

export function AnimatedTitle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % cursos.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animated-title-container">
      <AnimatePresence mode="wait">
        <motion.h1
          key={index}
          className="animated-title"
          initial={{ opacity: 0.2, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.2, y: -12 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {cursos[index]}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
}
