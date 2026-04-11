import { motion } from 'framer-motion';

export function BackButton({ onClick, label = 'Voltar' }) {
  return (
    <motion.button
      type="button"
      className="btn-back"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="btn-back__arrow" aria-hidden="true">←</span>
      <span className="btn-back__label">{label}</span>
    </motion.button>
  );
}
