import { Link } from 'react-router-dom';
import { configSite } from '../../configuracoes/configSite.jsx';
import './TituloSite.css';

export function TituloSite() {
  return (
    <div className="site-title-bar" role="banner">
      <Link to="/" className="site-title-link" aria-label={`${configSite.nomeSite} — Ir para a página inicial`}>
        <span className="site-title-mark" aria-hidden="true">
          //
        </span>
        <span className="site-title-text">{configSite.nomeSite}</span>
        <span className="site-title-mark" aria-hidden="true">
          //
        </span>
      </Link>
    </div>
  );
}
