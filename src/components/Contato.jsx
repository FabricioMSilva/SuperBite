import { motion } from 'framer-motion';

export function Contato({ onBack }) {
  const contactData = [
    {
      emoji: '💬',
      title: 'WhatsApp',
      content: '(24) 99992-7645',
      link: 'https://wa.me/5524999927645'
    },
    {
      emoji: '📸',
      title: 'Instagram',
      content: '@superbyte_voltaredonda',
      link: 'https://instagram.com/superbyte_voltaredonda'
    },
    {
      emoji: '📍',
      title: 'Localização',
      content: 'Avenida Paulo de Frontin, 267 - Aterrado, Volta Redonda - RJ'
    },
    {
      emoji: '🕐',
      title: 'Horário',
      content: 'Terça a Sábado - Agende sua aula online!'
    }
  ];

  return (
    <motion.section
      className="section section-contact modal-content"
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
      <h2>📱 Entre em Contato Conosco</h2>
      <p>Tire suas dúvidas, conheça nossos cursos ou agende uma aula introdutória gratuita!</p>
      <div className="contact-cards">
        {contactData.map((contact, idx) => (
          <motion.div
            key={contact.title}
            className="contact-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.08 * idx }}
            whileHover={{ scale: 1.02, y: -2 }}
          >
            <strong>
              {contact.emoji} {contact.title}
            </strong>
            {contact.link ? (
              <a href={contact.link} target="_blank" rel="noopener noreferrer">
                <span>{contact.content}</span>
              </a>
            ) : (
              <span>{contact.content}</span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
