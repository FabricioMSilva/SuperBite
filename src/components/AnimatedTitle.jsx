import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const cursos = ['Robótica', 'Criação de Games', 'Programação', 'Desenvolvimento Web'];

export function AnimatedTitle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % cursos.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    enter: {
      opacity: 0,
      filter: 'blur(8px)'
    },
    center: {
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    },
    exit: {
      opacity: 0,
      filter: 'blur(8px)',
      transition: {
        duration: 0.6,
        ease: 'easeIn'
      }
    }
  };

  return (
    <div className="animated-title-container">
      <AnimatePresence mode="wait">
        <motion.h1
          key={index}
          className="animated-title"
          variants={containerVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {cursos[index]}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
}
