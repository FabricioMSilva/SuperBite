import { motion } from 'framer-motion';

export function Cursos({ onBack }) {
  const coursesData = [
    {
      emoji: '🤖',
      title: 'Robótica',
      description:
        'Aprenda a programar robôs, entenda circuitos eletrônicos e desenvolva soluções criativas para problemas reais.'
    },
    {
      emoji: '🎮',
      title: 'Criação de Jogos',
      description:
        'Desenvolva seus próprios jogos, aprenda game design e programação do zero até games complexos.'
    },
    {
      emoji: '💻',
      title: 'Programação',
      description:
        'Domina Python, JavaScript, C++ e outras linguagens. Do iniciante ao avançado com projetos práticos.'
    },
    {
      emoji: '🎨',
      title: 'Desenvolvimento Web',
      description:
        'Crie sites incríveis com HTML, CSS, React e JavaScript. Torne-se um desenvolvedor web profissional.'
    },
    {
      emoji: '🔧',
      title: 'Eletrônica Digital',
      description:
        'Entenda componentes, circuitos e IoT. Projetos hands-on que conectam o mundo digital ao físico.'
    },
    {
      emoji: '👥',
      title: 'Aulas Personalizadas',
      description:
        'Programas adaptados conforme seu ritmo e interesse. Desde iniciantes até preparação para competições tech.'
    }
  ];

  return (
    <motion.section
      className="section section-menu modal-content"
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
      <h2>🚀 Nossos Cursos e Especialidades</h2>
      <div className="cards-grid">
        {coursesData.map((course, idx) => (
          <motion.article
            key={course.title}
            className="card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 * idx }}
            whileHover={{ y: -4 }}
          >
            <h3>
              {course.emoji} {course.title}
            </h3>
            <p>{course.description}</p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
