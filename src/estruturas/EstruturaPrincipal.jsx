import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { TituloSite } from '../componentes/TituloSite/TituloSite.jsx';
import { MenuLateral } from '../componentes/MenuLateral/MenuLateral.jsx';
import { ConteudoComplementar } from '../componentes/ConteudoComplementar/ConteudoComplementar.jsx';
import { Rodape } from '../componentes/Rodape/Rodape.jsx';
import { configSite } from '../configuracoes/configSite.jsx';
import './EstruturaPrincipal.css';

const titulosPorRota = {
  '/': `${configSite.nomeSite} — Contra o Preconceito na Tecnologia`,
  '/misoginia': `Misoginia — ${configSite.nomeSite}`,
  '/homofobia': `Homofobia — ${configSite.nomeSite}`,
  '/racismo': `Racismo — ${configSite.nomeSite}`,
  '/transfobia': `Transfobia — ${configSite.nomeSite}`,
};

export function EstruturaPrincipal() {
  const location = useLocation();

  useEffect(() => {
    document.title = titulosPorRota[location.pathname] || `${configSite.nomeSite} — Arquivo Histórico`;
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a href="#hero-content" className="skip-link">
        Ir para o conteúdo principal
      </a>

      <TituloSite />

      <section className="hero-viewport" aria-label="Área principal de navegação e conteúdo">
        <div className="hero-frame">
          <span className="hero-corner hero-corner--tl" aria-hidden="true" />
          <span className="hero-corner hero-corner--tr" aria-hidden="true" />
          <span className="hero-corner hero-corner--bl" aria-hidden="true" />
          <span className="hero-corner hero-corner--br" aria-hidden="true" />

          <MenuLateral />

          <main id="hero-content" className="hero-stage" tabIndex={-1}>
            <div key={location.pathname} className="hero-stage-inner panel-reveal">
              <Outlet />
            </div>
          </main>
        </div>
      </section>

      <ConteudoComplementar />

      <Rodape />
    </div>
  );
}
