import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { configSite } from '../../configuracoes/configSite.jsx';
import './MenuLateral.css';

export function MenuLateral() {
  const [menuAberto, setMenuAberto] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuAberto(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuAberto) return;

    function aoApertarTecla(e) {
      if (e.key === 'Escape') {
        setMenuAberto(false);
      }
    }

    window.addEventListener('keydown', aoApertarTecla);
    return () => window.removeEventListener('keydown', aoApertarTecla);
  }, [menuAberto]);

  let itemAtivo = configSite.itensNavegacao.find((item) =>
    item.caminho === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(item.caminho)
  );

  if (!itemAtivo) {
    itemAtivo = location.pathname.startsWith('/biografias/')
      ? { codigo: 'BIO', rotulo: 'Biografia' }
      : { codigo: '404', rotulo: 'Rota' };
  }

  return (
    <aside className="hero-sidebar" aria-label="Navegação principal do arquivo">
      <div className="sidebar-mobile-bar">
        <div className="sidebar-mobile-status">
          <span className="status-dot" aria-hidden="true" />
          <span className="sidebar-mobile-code">{itemAtivo.codigo}</span>
          <span className="sidebar-mobile-label">{itemAtivo.rotulo}</span>
        </div>

        <button
          type="button"
          className="sidebar-toggle-btn"
          aria-expanded={menuAberto}
          aria-controls="lista-navegacao-lateral"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? 'FECHAR [×]' : 'MENU [≡]'}
        </button>
      </div>

      <div id="lista-navegacao-lateral" className={`sidebar-inner ${menuAberto ? 'is-open' : ''}`}>
        <div className="sidebar-top-meta">
          <span className="sidebar-kicker">ÍNDICE // FRENTES</span>
          <span className="sidebar-route-badge" aria-live="polite">
            {itemAtivo.codigo}
          </span>
        </div>

        <nav className="sidebar-nav" aria-label="Seções temáticas">
          <ul className="sidebar-list">
            {configSite.itensNavegacao.map((item) => (
              <li key={item.id} className="sidebar-item">
                <NavLink
                  to={item.caminho}
                  end={item.caminho === '/'}
                  className={({ isActive }) =>
                    `sidebar-link sidebar-link--${item.destaque} ${isActive ? 'is-active' : ''}`
                  }
                >
                  <span className="sidebar-link-code" aria-hidden="true">
                    {item.codigo}
                  </span>
                  <span className="sidebar-link-copy">
                    <span className="sidebar-link-label">{item.rotulo}</span>
                    <span className="sidebar-link-sub">{item.resumo}</span>
                  </span>
                  <span className="sidebar-link-arrow" aria-hidden="true">
                    →
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer-note">
          <p className="sidebar-manifesto-line">
            SISTEMA EM CONFRONTO.
            <br />
            SELECIONE UM EIXO PARA INVESTIGAR.
          </p>
          <a href="#conteudo-complementar" className="sidebar-scroll-anchor">
            ↓ APROFUNDAR ABAIXO
          </a>
        </div>
      </div>
    </aside>
  );
}
