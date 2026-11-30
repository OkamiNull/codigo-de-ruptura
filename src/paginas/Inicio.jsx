import { Link } from 'react-router-dom';
import { listaTemas } from '../dados/temas.jsx';
import './Inicio.css';

export function Inicio() {
  return (
    <section className="home-manifesto" aria-labelledby="titulo-inicio">
      <div className="home-top-strip">
        <span className="home-badge">MANIFESTO // ARQUIVO VIVO</span>
        <span className="home-coords">04 FRENTES · 04 BIOGRAFIAS DOCUMENTADAS</span>
      </div>

      <div className="home-hero-body">
        <div className="home-headline-col">
          <h1 id="titulo-inicio" className="home-headline">
            A HISTÓRIA DA TECNOLOGIA{' '}
            <span className="home-headline-accent">NÃO É NEUTRA.</span>
          </h1>

          <p className="home-lead">
            Por trás de algoritmos, microchips, missões espaciais e linguagens de programação existem
            pessoas que transformaram o mundo enquanto enfrentavam misoginia, homofobia, racismo e
            transfobia — dentro das leis, das empresas e da própria memória científica.
          </p>

          <p className="home-subtext">
            Este espaço institucional denuncia como o preconceito moldou exclusões históricas na
            computação e expõe por que enfrentar essas barreiras continua urgente hoje. Use o menu
            lateral ou escolha um dossiê abaixo para iniciar a leitura.
          </p>

          <div className="home-cta-row">
            <Link to="/misoginia" className="home-primary-cta">
              INICIAR PELO DOSSIÊ 01 <span aria-hidden="true">→</span>
            </Link>
            <a href="#conteudo-complementar" className="home-secondary-cta">
              EXPLORAR DADOS E HISTÓRIAS ↓
            </a>
          </div>
        </div>

        <div className="home-index-col" aria-label="Acesso direto às quatro frentes">
          <span className="home-index-label"><br/><br/><br/><br/>SELECIONE UM DOSSIÊ</span>
          <div className="home-dossier-grid">
            {listaTemas.map((tema) => (
              <Link
                key={tema.id}
                to={tema.rota}
                className={`dossier-tile dossier-tile--${tema.destaque}`}
              >
                <div className="dossier-tile-top">
                  <span className="dossier-code">{tema.codigo}</span>
                  <span className="dossier-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <strong className="dossier-title">{tema.titulo}</strong>
                <span className="dossier-person">{tema.pessoa.nome}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="home-bottom-bar">
        <span>RIGOR DOCUMENTAL · FONTES VERIFICÁVEIS · ACESSIBILIDADE</span>
        <span>ROLE PARA APROFUNDAR O CONTEXTO SOCIAL E TECNOLÓGICO ↓</span>
      </div>
    </section>
  );
}
