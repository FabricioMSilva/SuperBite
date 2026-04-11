function App() {
  return (
    <div className="page-shell">
      {/* HEADER COM LOGO */}
      <header className="header">
        <div className="logo-section">
          <img src="/logo/Logo_SuperBite.PNG" alt="Super Byte Logo" />
          <div className="logo-text">SUPER BYTE</div>
        </div>
      </header>

      {/* HERO SECTION */}
      <header className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">Bem-vindo ao Super Byte</span>
          <h1>O MELHOR SABOR DE VOLTA REDONDA</h1>
          <p>
            Experimente lanches crocantes, molhos especiais e combinações feitas para
            conquistar seu paladar. Entrega rápida e qualidade em cada mordida.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="button primary">🛒 Ver Cardápio</a>
            <a href="#contato" className="button secondary">💬 Fale Conosco</a>
          </div>
        </div>
      </header>

      <main>
        {/* GALERIA DO INSTAGRAM */}
        <section id="menu" className="section section-menu">
          <h2>📸 Galeria - Nossas Criações</h2>
          <p>Veja os melhores momentos do Super Byte direto do Instagram:</p>
          <div className="gallery">
            <div className="gallery-item">
              <img src="/fotosdoinstagram/foto1.jpg" alt="Prato 1" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/fotosdoinstagram/foto2.jpg" alt="Prato 2" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/fotosdoinstagram/foto3.jpg" alt="Prato 3" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/fotosdoinstagram/foto4.jpg" alt="Prato 4" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/fotosdoinstagram/foto5.jpg" alt="Prato 5" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <div className="gallery-item">
              <img src="/fotosdoinstagram/foto6.jpg" alt="Prato 6" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>
          <p style={{ marginTop: '32px', textAlign: 'center', fontSize: '0.9rem' }}>
            📱 Siga-nos no Instagram: <strong>@superbyte_voltaredonda</strong>
          </p>
        </section>

        {/* SEÇÃO DE CARDÁPIO */}
        <section className="section section-menu">
          <h2>🍔 Nosso Cardápio</h2>
          <div className="cards-grid">
            <article className="card">
              <h3>Combo Super</h3>
              <p>Hambúrguer artesanal, batata frita crocante e refrigerante. A combinação perfeita para sua fome.</p>
            </article>
            <article className="card">
              <h3>Porção Crocante</h3>
              <p>Seleção premium de fritas, nuggets suculentos e molho caseiro que faz a diferença.</p>
            </article>
            <article className="card">
              <h3>Delícia Vegana</h3>
              <p>Hambúrguer com proteína vegetal, salada fresca e molho especial. Sabor e consciência.</p>
            </article>
            <article className="card">
              <h3>Doce Tentação</h3>
              <p>Sobremesas artesanais que completam perfeitamente sua experiência no Super Byte.</p>
            </article>
            <article className="card">
              <h3>Bebidas Premium</h3>
              <p>Refrigerantes, sucos naturais e bebidas especiais para acompanhar seu lanche favorito.</p>
            </article>
            <article className="card">
              <h3>Promoção do Dia</h3>
              <p>Desconto especial em combos selecionados. Consulte nosso cardápio completo no WhatsApp!</p>
            </article>
          </div>
        </section>

        {/* SEÇÃO SOBRE */}
        <section className="section section-about">
          <div>
            <h2>⚡ Por que escolher o Super Byte?</h2>
            <p>
              Somos uma lanchonete moderna e descontraída que leva o sabor e a qualidade muito a sério. 
              Ingredientes frescos, preparo rápido e um atendimento pensado para quem ama comida com estilo.
              Faça seu pedido pelo site, WhatsApp ou venha nos visitar em Volta Redonda!
            </p>
          </div>
          <div className="feature-list">
            <div className="feature-item">
              <strong>⚡ Entrega Rápida</strong>
              <span>Pedidos prontos em poucos minutos. Qualidade sem demora.</span>
            </div>
            <div className="feature-item">
              <strong>🔥 Sabores Exclusivos</strong>
              <span>Receitas criativas pensadas para conquistar seu paladar.</span>
            </div>
            <div className="feature-item">
              <strong>🎉 Promoções Especiais</strong>
              <span>Descontos incríveis para clientes do site e Apps.</span>
            </div>
            <div className="feature-item">
              <strong>👨‍🍳 Preparo Artesanal</strong>
              <span>Cada prato é feito com cuidado e dedicação do nosso chef.</span>
            </div>
          </div>
        </section>

        {/* SEÇÃO CONTATO */}
        <section id="contato" className="section section-contact">
          <h2>📱 Entre em Contato</h2>
          <p>Envie seu pedido, tire suas dúvidas ou venha nos visitar no coração de Volta Redonda!</p>
          <div className="contact-cards">
            <div className="contact-card">
              <strong>💬 WhatsApp</strong>
              <span>(24) 99999-9999</span>
            </div>
            <div className="contact-card">
              <strong>📸 Instagram</strong>
              <span>@superbyte_voltaredonda</span>
            </div>
            <div className="contact-card">
              <strong>📍 Localização</strong>
              <span>Volta Redonda, RJ</span>
            </div>
            <div className="contact-card">
              <strong>🕐 Horário</strong>
              <span>Seg-Dom: 10h às 23h</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Super Byte - O Melhor Sabor de Volta Redonda | Todos os direitos reservados</p>
        <p style={{ fontSize: '0.85rem', marginTop: '8px', opacity: 0.7 }}>
          Desenvolvido com ❤️ em React + Vite
        </p>
      </footer>
    </div>
  )
}

export default App
