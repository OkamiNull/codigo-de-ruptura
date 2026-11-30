import { dadosComplementares } from '../../dados/conteudoComplementar.jsx';
import './ConteudoComplementar.css';

export function ConteudoComplementar() {
  const { sociedade, tecnologia, impactos, outrasHistorias } = dadosComplementares;

  return (
    <div id="conteudo-complementar" className="complementary-wrapper">
      <div className="complementary-banner" aria-hidden="true">
        <span>// APROFUNDAMENTO CRÍTICO //</span>
        <span>CONTEÚDO COMPLEMENTAR PERMANENTE</span>
        <span>// DADOS E CONTEXTO HISTÓRICO //</span>
      </div>

      <section className="comp-section" aria-labelledby="sec-sociedade">
        <div className="comp-container">
          <header className="comp-section-header">
            <span className="comp-code">{sociedade.codigo}</span>
            <h2 id="sec-sociedade" className="comp-title">
              {sociedade.titulo}
            </h2>
            <p className="comp-lead">{sociedade.introducao}</p>
          </header>

          <div className="society-grid">
            {sociedade.pilares.map((pilar) => (
              <article key={pilar.id} className="society-card">
                <span className="society-tag">{pilar.etiqueta}</span>
                <h3 className="society-card-title">{pilar.titulo}</h3>
                <dl className="society-dl">
                  <div>
                    <dt>SIGNIFICADO</dt>
                    <dd>{pilar.significado}</dd>
                  </div>
                  <div>
                    <dt>MANIFESTAÇÕES</dt>
                    <dd>{pilar.manifestacoes}</dd>
                  </div>
                  <div>
                    <dt>CONSEQUÊNCIAS</dt>
                    <dd>{pilar.consequencias}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="comp-section comp-section--alt" aria-labelledby="sec-tecnologia">
        <div className="comp-container">
          <header className="comp-section-header">
            <span className="comp-code comp-code--lime">{tecnologia.codigo}</span>
            <h2 id="sec-tecnologia" className="comp-title">
              {tecnologia.titulo}
            </h2>
            <p className="comp-lead">{tecnologia.introducao}</p>
          </header>

          <div className="tech-arenas-list">
            {tecnologia.frentes.map((item, idx) => (
              <article key={item.area} className="tech-arena-row">
                <div className="arena-index" aria-hidden="true">
                  0{idx + 1}
                </div>
                <div className="arena-body">
                  <h3 className="arena-title">{item.area}</h3>
                  <p className="arena-text">{item.detalhe}</p>
                  <a
                    href={item.urlFonte}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-source-link"
                  >
                    FONTE: {item.nomeFonte} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="comp-section" aria-labelledby="sec-impactos">
        <div className="comp-container">
          <header className="comp-section-header">
            <span className="comp-code">{impactos.codigo}</span>
            <h2 id="sec-impactos" className="comp-title">
              {impactos.titulo}
            </h2>
            <p className="comp-lead">{impactos.introducao}</p>
          </header>

          <div className="metrics-band">
            {impactos.metricas.map((metrica) => (
              <div key={metrica.descricao} className="metric-block">
                <span className="metric-value">{metrica.valor}</span>
                <p className="metric-label">{metrica.descricao}</p>
                <a
                  href={metrica.urlFonte}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-source-link"
                >
                  {metrica.nomeFonte} ↗
                </a>
              </div>
            ))}
          </div>

          <div className="dimensions-grid">
            {impactos.dimensoes.map((dim) => (
              <article key={dim.titulo} className="dimension-card">
                <h3 className="dimension-title">{dim.titulo}</h3>
                <p className="dimension-text">{dim.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="comp-section comp-section--alt" aria-labelledby="sec-outras-historias">
        <div className="comp-container">
          <header className="comp-section-header">
            <span className="comp-code comp-code--lime">{outrasHistorias.codigo}</span>
            <h2 id="sec-outras-historias" className="comp-title">
              {outrasHistorias.titulo}
            </h2>
            <p className="comp-lead">{outrasHistorias.introducao}</p>
          </header>

          <div className="pioneers-grid">
            {outrasHistorias.pioneiros.map((pioneiro) => (
              <article key={pioneiro.nome} className="pioneer-card">
                <div className="pioneer-top">
                  <span className="pioneer-axis">{pioneiro.eixo}</span>
                  <span className="pioneer-years">{pioneiro.periodo}</span>
                </div>
                <h3 className="pioneer-name">{pioneiro.nome}</h3>
                <p className="pioneer-block">
                  <strong>Contribuição:</strong> {pioneiro.contribuicao}
                </p>
                <p className="pioneer-block">
                  <strong>Barreiras enfrentadas:</strong> {pioneiro.barreira}
                </p>
                <a
                  href={pioneiro.urlFonte}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-source-link"
                >
                  VER FONTE: {pioneiro.nomeFonte} ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
