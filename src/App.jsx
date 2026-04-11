function App() {
  return (
    <div className="page-shell">
      <header className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">Bem-vindo ao Super Bite</span>
          <h1>O melhor sabor para sua casa</h1>
          <p>
            Experimente lanches crocantes, molhos especiais e combinações feitas para
            conquistar seu paladar. Entrega rápida e qualidade em cada mordida.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="button primary">Ver Cardápio</a>
            <a href="#contato" className="button secondary">Fale Conosco</a>
          </div>
        </div>
      </header>

      <main>
        <section id="menu" className="section section-menu">
          <h2>Nosso Cardápio</h2>
          <div className="cards-grid">
            <article className="card">
              <h3>Combo Super</h3>
              <p>Hambúrguer, batata frita e refrigerante por um preço especial.</p>
            </article>
            <article className="card">
              <h3>Porção Crocante</h3>
              <p>Seleção de fritas e nuggets com molho caseiro.</p>
            </article>
            <article className="card">
              <h3>Delícia Vegana</h3>
              <p>Opção saudável com sabor marcante e ingredientes frescos.</p>
            </article>
          </div>
        </section>

        <section className="section section-about">
          <div>
            <h2>Por que escolher o Super Bite?</h2>
            <p>
              Ingredientes frescos, preparo rápido e um atendimento pensado para
              quem ama comida com estilo. Faça seu pedido pelo site e receba em casa.
            </p>
          </div>
          <div className="feature-list">
            <div className="feature-item">
              <strong>Entrega rápida</strong>
              <span>Pedidos prontos em minutos.</span>
            </div>
            <div className="feature-item">
              <strong>Sabores exclusivos</strong>
              <span>Receitas pensadas para todos os gostos.</span>
            </div>
            <div className="feature-item">
              <strong>Promoções</strong>
              <span>Descontos especiais para clientes do site.</span>
            </div>
          </div>
        </section>

        <section id="contato" className="section section-contact">
          <h2>Contato</h2>
          <p>Envie seu pedido ou fale com nossa equipe pelo WhatsApp ou Instagram.</p>
          <div className="contact-cards">
            <div className="contact-card">
              <strong>WhatsApp</strong>
              <span>(11) 99999-9999</span>
            </div>
            <div className="contact-card">
              <strong>Instagram</strong>
              <span>@superbite</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Super Bite. Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}

export default App
