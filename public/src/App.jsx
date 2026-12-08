import './App.css';

const telefone = '5511983477753';
const mensagem = encodeURIComponent(
  'Olá, Claudio! Encontrei seu site e gostaria de solicitar um orçamento.'
);
const linkWhatsApp = `https://wa.me/${telefone}?text=${mensagem}`;

const fotos = [
  {
    arquivo: '01-medidor-de-tensao.webp',
    titulo: 'Medição elétrica',
    descricao: 'Verificação de tensão em instalação elétrica.',
  },
  {
    arquivo: '02-painel-de-comando.webp',
    titulo: 'Painel de comando',
    descricao: 'Montagem de painel com dispositivos de comando.',
  },
  {
    arquivo: '04-quadro-eletrico.webp',
    titulo: 'Quadro elétrico',
    descricao: 'Serviço em quadro de distribuição elétrica.',
  },
  {
    arquivo: '06-quadro-distribuicao.webp',
    titulo: 'Distribuição elétrica',
    descricao: 'Organização de componentes em quadro elétrico.',
  },
  {
    arquivo: '07-quadro-eletrico-residencial.webp',
    titulo: 'Instalação de disjuntores',
    descricao: 'Montagem de dispositivos de proteção.',
  },
  {
    arquivo: '08-quadro-eletrico-organizado.webp',
    titulo: 'Quadro de proteção',
    descricao: 'Componentes de proteção e distribuição.',
  },
  {
    arquivo: '09-iluminacao-ambiente.webp',
    titulo: 'Iluminação',
    descricao: 'Instalação de iluminação em ambiente residencial.',
  },
  {
    arquivo: '10-painel-de-comando-detalhe.webp',
    titulo: 'Comando elétrico',
    descricao: 'Detalhes de painel e componentes elétricos.',
  },
];

function App() {
  return (
    <>
      <header className="header">
        <nav className="navbar">
          <a href="#inicio" className="logo">
            <span>⚡</span>
            CLAUDIO <strong>ELETRICISTA</strong>
          </a>

          <div className="nav-links">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#servicos">Serviços</a>
            <a href="#galeria">Trabalhos</a>
            <a href="#contato">Contato</a>
          </div>

          <a
            href={linkWhatsApp}
            className="nav-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicitar orçamento
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow">
              ⚡ PROFISSIONALISMO E CONFIANÇA
            </span>

            <h1>
              Soluções elétricas
              <span> com qualidade e segurança.</span>
            </h1>

            <p>
              Serviços elétricos residenciais, comerciais e prediais.
              Mais de 20 anos de experiência atendendo São Paulo e ABC Paulista.
            </p>

            <div className="hero-buttons">
              <a
                href={linkWhatsApp}
                className="primary-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar orçamento →
              </a>

              <a href="#servicos" className="secondary-button">
                Conhecer serviços
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>20+</strong>
                <span>Anos de experiência</span>
              </div>

              <div>
                <strong>3</strong>
                <span>Áreas de atuação</span>
              </div>

              <div>
                <strong>SP + ABC</strong>
                <span>Região atendida</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <span className="bolt">⚡</span>
              <h2>Claudio Eletricista</h2>
              <p>Compromisso e qualidade em cada serviço.</p>
              <span className="visual-label">
                RESIDENCIAL • COMERCIAL • PREDIAL
              </span>
            </div>
          </div>
        </section>

        <section className="about section" id="sobre">
          <span className="section-tag">QUEM SOMOS</span>
          <h2>Experiência que faz a diferença.</h2>
          <p>
            Com mais de 20 anos de experiência, Claudio oferece
            serviços elétricos com responsabilidade, dedicação
            e atenção à segurança.
          </p>
        </section>

        <section className="services section" id="servicos">
          <div className="section-heading">
            <span className="section-tag">O QUE FAZEMOS</span>
            <h2>Nossos serviços</h2>
            <p>Soluções elétricas para diferentes necessidades.</p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <span className="service-icon">⌂</span>
              <h3>Elétrica Residencial</h3>
              <p>Instalações, reparos e manutenções elétricas residenciais.</p>
            </article>

            <article className="service-card">
              <span className="service-icon">▦</span>
              <h3>Elétrica Comercial</h3>
              <p>Soluções elétricas para lojas, escritórios e estabelecimentos.</p>
            </article>

            <article className="service-card">
              <span className="service-icon">▥</span>
              <h3>Elétrica Predial</h3>
              <p>Serviços elétricos para edifícios e condomínios.</p>
            </article>
          </div>
        </section>

        <section className="gallery section" id="galeria">
          <div className="section-heading">
            <span className="section-tag">TRABALHOS REALIZADOS</span>
            <h2>Um pouco do nosso trabalho</h2>
            <p>
              Alguns registros de serviços e instalações realizados por Claudio.
            </p>
          </div>

          <div className="gallery-grid">
            {fotos.map((foto) => (
              <article className="gallery-card" key={foto.arquivo}>
                <img
                  src={`/images/${foto.arquivo}`}
                  alt={foto.titulo}
                  loading="lazy"
                />
                <div className="gallery-caption">
                  <h3>{foto.titulo}</h3>
                  <p>{foto.descricao}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contato">
          <span className="section-tag">FALE CONOSCO</span>
          <h2>Precisa de um eletricista?</h2>
          <p>Entre em contato diretamente pelo WhatsApp e solicite seu orçamento.</p>

          <a
            href={linkWhatsApp}
            className="primary-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversar pelo WhatsApp →
          </a>

          <p className="contact-phone">
            WhatsApp: <a href={linkWhatsApp} target="_blank" rel="noopener noreferrer">
              (11) 98347-7753
            </a>
          </p>
        </section>
      </main>

      <footer className="footer">
        <a href="#inicio" className="logo">
          ⚡ CLAUDIO <strong>ELETRICISTA</strong>
        </a>
        <p>Atendimento em São Paulo e ABC Paulista.</p>
        <p>© 2026 Claudio Eletricista. Todos os direitos reservados.</p>
      </footer>

      <a
        className="whatsapp-float"
        href={linkWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com Claudio pelo WhatsApp"
      >
        WhatsApp
      </a>
    </>
  );
}

export default App;
