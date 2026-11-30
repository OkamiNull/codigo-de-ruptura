import { Link } from 'react-router-dom';
import { RetratoPessoa } from '../RetratoPessoa/RetratoPessoa.jsx';
import './VisualizacaoCategoria.css';

export function VisualizacaoCategoria({ tema }) {
  const { pessoa } = tema;

  return (
    <article
      className={`category-view category-view--${tema.destaque}`}
      aria-labelledby={`titulo-${tema.id}`}
    >
      <span className="category-bg-code" aria-hidden="true">
        {tema.codigo}
      </span>

      <header className="category-header">
        <div className="category-meta-row">
          <span className="category-pill">DOSSIÊ // {tema.codigo}</span>
          <a
            href={tema.urlFonte}
            target="_blank"
            rel="noopener noreferrer"
            className="category-source-link"
          >
            FONTE PRINCIPAL: {tema.nomeFonte} ↗
          </a>
        </div>

        <h1 id={`titulo-${tema.id}`} className="category-title">
          {tema.titulo}
        </h1>
        <p className="category-subtitle">{tema.subtitulo}</p>
      </header>

      <div className="category-editorial-grid">
        <div className="category-main-col">
          <div className="category-context-strip">
            <div className="context-block">
              <h2 className="micro-heading">O TEMA</h2>
              <p>{tema.definicao}</p>
            </div>
            <div className="context-block">
              <h2 className="micro-heading">CONTEXTO HISTÓRICO</h2>
              <p>{tema.contextoHistorico}</p>
            </div>
          </div>

          <section className="person-spotlight" aria-label={`Personalidade histórica: ${pessoa.nome}`}>
            <div className="spotlight-header">
              <span className="spotlight-kicker">PERSONALIDADE EM FOCO</span>
              <h2 className="spotlight-name">{pessoa.nome}</h2>
              <p className="spotlight-role">{pessoa.papel}</p>
            </div>

            <div className="spotlight-columns">
              <div>
                <h3 className="micro-heading">CONTRIBUIÇÃO TECNOLÓGICA</h3>
                <p>{pessoa.resumoContribuicao}</p>
              </div>
              <div>
                <h3 className="micro-heading">PRECONCEITO ENFRENTADO</h3>
                <p>{pessoa.resumoPreconceito}</p>
              </div>
            </div>

            <div className="spotlight-fact-box">
              <span className="fact-label">{pessoa.etiquetaFato}</span>
              <p className="fact-text">{pessoa.fatoChave}</p>
            </div>

            <div className="spotlight-actions">
              <Link
                to={`/biografias/${pessoa.slugBiografia}`}
                className={`cta-biography cta-biography--${tema.destaque}`}
              >
                LER BIOGRAFIA COMPLETA
                <span aria-hidden="true">→</span>
              </Link>
              <a href="#conteudo-complementar" className="cta-secondary-link">
                VER DADOS E CONTEXTO GERAL ↓
              </a>
            </div>
          </section>
        </div>

        <div className="category-portrait-col">
          <RetratoPessoa
            urlImagem={pessoa.urlImagem}
            altImagem={pessoa.altImagem}
            creditoImagem={pessoa.creditoImagem}
            nome={pessoa.nome}
            periodo={pessoa.periodo}
            iniciais={pessoa.iniciais}
            destaque={tema.destaque}
            compacto
          />
        </div>
      </div>
    </article>
  );
}
