function App() {
  return (
    <div className="page-shell">
      {/* HEADER COM LOGO */}
      <header className="header">
        <div className="logo-section">
          <img src="/images/logo/Logo_SuperBite.png" alt="Super Byte Logo" className="logo-img" />
          <div className="logo-text">SUPER BYTE VR</div>
        </div>
      </header>

      {/* HERO SECTION */}
      <header className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">Bem-vindo ao Super Byte</span>
          <h1>ROBÓTICA | GAMES | PROGRAMAÇÃO</h1>
          <p>
            Inserindo crianças e jovens no mundo da Tecnologia! Super Byte VR oferece cursos de Robótica,
            Criação de Jogos e Programação. Desenvolvendo o futuro, um aluno por vez.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="button primary">📚 Conheça os Cursos</a>
            <a href="#contato" className="button secondary">💬 Contato</a>
          </div>
        </div>
      </header>

      <main>
        {/* GALERIA DO INSTAGRAM */}
        <section id="menu" className="section section-menu">
          <h2>📸 Projetos e Criações dos Alunos</h2>
          <p>Confira os melhores trabalhos e momentos dos nossos criadores em desenvolvimento:</p>
          <div className="gallery">
            <div className="gallery-item">
              <img src="/images/fotosdoinstagram/foto1.jpg" alt="Prato 1" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/images/fotosdoinstagram/foto2.jpg" alt="Prato 2" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/images/fotosdoinstagram/foto3.jpg" alt="Prato 3" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/images/fotosdoinstagram/foto4.jpg" alt="Prato 4" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/images/fotosdoinstagram/foto5.jpg" alt="Prato 5" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/images/fotosdoinstagram/foto6.jpg" alt="Prato 6" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>
          <p style={{ marginTop: '32px', textAlign: 'center', fontSize: '0.9rem' }}>
            📱 Siga-nos no Instagram: <strong>@superbyte_voltaredonda</strong>
          </p>
        </section>

        {/* SEÇÃO DE CURSOS */}
        <section className="section section-menu">
          <h2>🚀 Nossos Cursos e Especialidades</h2>
          <div className="cards-grid">
            <article className="card">
              <h3>🤖 Robótica</h3>
              <p>Aprenda a programar robôs, entenda circuitos eletrônicos e desenvolva soluções criativas para problemas reais.</p>
            </article>
            <article className="card">
              <h3>🎮 Criação de Jogos</h3>
              <p>Desenvolva seus próprios jogos, aprenda game design e programação do zero até games complexos.</p>
            </article>
            <article className="card">
              <h3>💻 Programação</h3>
              <p>Domina Python, JavaScript, C++ e outras linguagens. Do iniciante ao avançado com projetos práticos.</p>
            </article>
            <article className="card">
              <h3>🎨 Desenvolvimento Web</h3>
              <p>Crie sites incríveis com HTML, CSS, React e JavaScript. Torne-se um desenvolvedor web profissional.</p>
            </article>
            <article className="card">
              <h3>🔧 Eletrônica Digital</h3>
              <p>Entenda componentes, circuitos e IoT. Projetos hands-on que conectam o mundo digital ao físico.</p>
            </article>
            <article className="card">
              <h3>👥 Aulas Personalizadas</h3>
              <p>Programas adaptados conforme seu ritmo e interesse. Desde iniciantes até preparação para competições tech.</p>
            </article>
          </div>
        </section>

        {/* SEÇÃO SOBRE */}
        <section className="section section-about">
          <div>
            <h2>⚡ Por que escolher a Super Byte?</h2>
            <p>
              Somos um centro de tecnologia dedicado a inspirar a próxima geração de inovadores e programadores.
              Com instrutores experientes, equipamento de ponta e uma comunidade vibrante, transformamos crianças
              e jovens em criadores de tecnologia. Seu futuro começa aqui em Volta Redonda!
            </p>
          </div>
          <div className="feature-list">
            <div className="feature-item">
              <strong>👨‍🏫 Instrutores Experientes</strong>
              <span>Profissionais com experiência em mercado de tech e paixão por ensinar.</span>
            </div>
            <div className="feature-item">
              <strong>🛠️ Hands-On & Projetos Reais</strong>
              <span>Aprenda fazendo. Cada aluno trabalha em projetos práticos e desafiadores.</span>
            </div>
            <div className="feature-item">
              <strong>🏆 Comunidade Tech</strong>
              <span>Faça parte de uma rede de criadores, participando de competições e eventos.</span>
            </div>
            <div className="feature-item">
              <strong>🚀 Currículo Atualizado</strong>
              <span>Siga as tendências do mercado com conteúdo sempre renovado e atual.</span>
            </div>
          </div>
        </section>

        {/* SEÇÃO CONTATO */}
        <section id="contato" className="section section-contact">
          <h2>📱 Entre em Contato Conosco</h2>
          <p>Tire suas dúvidas, conheça nossos cursos ou agende uma aula introdutória gratuita!</p>
          <div className="contact-cards">
            <div className="contact-card">
              <strong>💬 WhatsApp</strong>
              <a href="https://wa.me/5524999927645" target="_blank" rel="noopener noreferrer"><span>(24) 99992-7645</span></a>
            </div>
            <div className="contact-card">
              <strong>📸 Instagram</strong>
              <a href="https://instagram.com/superbyte_voltaredonda" target="_blank" rel="noopener noreferrer"><span>@superbyte_voltaredonda</span></a>
            </div>
            <div className="contact-card">
              <strong>📍 Localização</strong>
              <span>Avenida Paulo de Frontin, 267<br/>Aterrado, Volta Redonda - RJ</span>
            </div>
            <div className="contact-card">
              <strong>🕐 Horário</strong>
              <span>Terça a Sábado<br/>Agende sua aula online!</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Super Byte VR - Robótica, Games e Programação | Todos os direitos reservados</p>
        <p style={{ fontSize: '0.85rem', marginTop: '8px', opacity: 0.7 }}>
          Desenvolvido com ❤️ em React + Vite
        </p>
      </footer>
    </div>
  )
}

export default App
