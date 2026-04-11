import { motion } from 'framer-motion';

export function Empresa({ onBack }) {
  const features = [
    {
      emoji: '👨‍🏫',
      title: 'Instrutores Experientes',
      description: 'Profissionais com experiência em mercado de tech e paixão por ensinar.'
    },
    {
      emoji: '🛠️',
      title: 'Hands-On & Projetos Reais',
      description: 'Aprenda fazendo. Cada aluno trabalha em projetos práticos e desafiadores.'
    },
    {
      emoji: '🏆',
      title: 'Comunidade Tech',
      description: 'Faça parte de uma rede de criadores, participando de competições e eventos.'
    },
    {
      emoji: '🚀',
      title: 'Currículo Atualizado',
      description: 'Siga as tendências do mercado com conteúdo sempre renovado e atual.'
    }
  ];

  return (
    <motion.section
      className="section section-about modal-content"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.45 }}
    >
      <motion.button
        className="btn-back"
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Voltar
      </motion.button>
      <div>
        <h2>⚡ Por que escolher a Super Byte?</h2>
        <p>
          Somos um centro de tecnologia dedicado a inspirar a próxima geração de inovadores e
          programadores. Com instrutores experientes, equipamento de ponta e uma comunidade
          vibrante, transformamos crianças e jovens em criadores de tecnologia. Seu futuro começa
          aqui em Volta Redonda!
        </p>
      </div>
      <div className="feature-list">
        {features.map((feature, idx) => (
          <motion.div
            key={feature.title}
            className="feature-item"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.08 * idx }}
            whileHover={{ x: 4 }}
          >
            <strong>
              {feature.emoji} {feature.title}
            </strong>
            <span>{feature.description}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
