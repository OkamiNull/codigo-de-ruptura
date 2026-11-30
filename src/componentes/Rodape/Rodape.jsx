import { Link } from 'react-router-dom';
import { configSite } from '../../configuracoes/configSite.jsx';
import './Rodape.css';

export function Rodape() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="footer-name">{configSite.nomeSite}</span>
          <p className="footer-tagline">{configSite.subtituloSite}</p>
        </div>

        <nav className="footer-nav" aria-label="Links rápidos do rodapé">
          {configSite.itensNavegacao.map((item) => (
            <Link key={item.id} to={item.caminho} className="footer-link">
              {item.codigo} // {item.rotulo}
            </Link>
          ))}
        </nav>

        <div className="footer-meta">
          <p>
            Projeto institucional informativo desenvolvido com rigor histórico e fontes verificáveis.
          </p>
          <p className="footer-copy">
            {configSite.etiquetaEdicao} — {configSite.ano}
          </p>
        </div>
      </div>
    </footer>
  );
}
