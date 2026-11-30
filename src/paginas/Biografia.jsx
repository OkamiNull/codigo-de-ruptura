import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { biografias } from '../dados/biografias.jsx';
import { configSite } from '../configuracoes/configSite.jsx';
import { RetratoPessoa } from '../componentes/RetratoPessoa/RetratoPessoa.jsx';
import { PaginaNaoEncontrada } from './PaginaNaoEncontrada.jsx';
import './Biografia.css';

export function Biografia() {
  const { slug } = useParams();
  const bio = biografias[slug];

  useEffect(() => {
    if (!bio) return;
    document.title = `${bio.nome} — Biografia | ${configSite.nomeSite}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [bio]);

  if (!bio) {
    return <PaginaNaoEncontrada />;
  }

  return (
    <article className={`biography-page biography-page--${bio.destaque}`} aria-labelledby="bio-nome">
      <div className="bio-top-nav">
        <Link to={bio.rotaTema} className="bio-back-link">
          ← VOLTAR PARA {bio.nomeTema.toUpperCase()}
        </Link>
        <span className="bio-axis-tag">BIOGRAFIA DOCUMENTADA // {bio.nomeTema.toUpperCase()}</span>
      </div>

      <header className="bio-header-grid">
        <div className="bio-header-text">
          <span className="bio-lifespan">{bio.periodo}</span>
          <h1 id="bio-nome" className="bio-name">
            {bio.nome}
          </h1>
          <p className="bio-headline">{bio.chamada}</p>
          <blockquote className="bio-summary-quote">{bio.citacaoResumo}</blockquote>
        </div>

        <div className="bio-header-portrait">
          <RetratoPessoa
            urlImagem={bio.urlImagem}
            altImagem={bio.altImagem}
            creditoImagem={bio.creditoImagem}
            nome={bio.nome}
            periodo={bio.periodo}
            iniciais={bio.iniciais}
            destaque={bio.destaque}
            compacto
          />
        </div>
      </header>

      <div className="bio-sections-grid">
        {bio.secoes.map((sec) => (
          <section key={sec.id} className="bio-section-card" aria-labelledby={`bio-sec-${sec.id}`}>
            <div className="bio-section-head">
              <span className="bio-section-num" aria-hidden="true">
                {sec.numero}
              </span>
              <h2 id={`bio-sec-${sec.id}`} className="bio-section-title">
                {sec.titulo}
              </h2>
            </div>
            <div className="bio-section-body">
              {sec.paragrafos.map((texto, i) => (
                <p key={i}>{texto}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="bio-sources-box" aria-labelledby="bio-fontes-titulo">
        <h2 id="bio-fontes-titulo" className="bio-sources-title">
          FONTES VERIFICÁVEIS DESTA BIOGRAFIA
        </h2>
        <ul className="bio-sources-list">
          {bio.fontes.map((fonte) => (
            <li key={fonte.url}>
              <a href={fonte.url} target="_blank" rel="noopener noreferrer" className="bio-source-item">
                <span>{fonte.titulo}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="bio-bottom-actions">
          <Link to={bio.rotaTema} className="bio-back-cta">
            ← RETORNAR AO DOSSIÊ DE {bio.nomeTema.toUpperCase()}
          </Link>
        </div>
      </footer>
    </article>
  );
}
