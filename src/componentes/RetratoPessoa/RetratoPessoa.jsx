import { useState } from 'react';
import './RetratoPessoa.css';

export function RetratoPessoa({
  urlImagem,
  altImagem,
  creditoImagem,
  nome,
  periodo,
  iniciais,
  destaque = 'red',
  compacto = false,
}) {
  const [falhou, setFalhou] = useState(false);

  return (
    <figure className={`person-portrait person-portrait--${destaque} ${compacto ? 'is-compact' : ''}`}>
      <div className="portrait-frame">
        {!falhou && urlImagem ? (
          <img
            src={urlImagem}
            alt={altImagem}
            className="portrait-img"
            loading="lazy"
            onError={() => setFalhou(true)}
          />
        ) : (
          <div className="portrait-fallback" role="img" aria-label={altImagem}>
            <span className="portrait-fallback-grid" aria-hidden="true" />
            <span className="portrait-fallback-initials">{iniciais}</span>
            <span className="portrait-fallback-name">{nome}</span>
          </div>
        )}
        <span className="portrait-badge">{periodo}</span>
      </div>

      <figcaption className="portrait-caption">
        <span className="portrait-caption-name">{nome}</span>
        {creditoImagem && <span className="portrait-caption-credit">Fonte: {creditoImagem}</span>}
      </figcaption>
    </figure>
  );
}
