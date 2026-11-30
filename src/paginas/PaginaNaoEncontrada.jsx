import { Link } from 'react-router-dom';
import './PaginaNaoEncontrada.css';

export function PaginaNaoEncontrada() {
  return (
    <section className="not-found-view" aria-labelledby="titulo-erro-404">
      <span className="not-found-code" aria-hidden="true">
        404
      </span>
      <span className="not-found-tag">ERRO DE ROTA // REGISTRO NÃO ENCONTRADO</span>
      <h1 id="titulo-erro-404" className="not-found-title">
        ESTA PÁGINA NÃO EXISTE NO ARQUIVO.
      </h1>
      <p className="not-found-text">
        O endereço acessado não corresponde a nenhuma categoria ou biografia registrada. Utilize o
        menu lateral ou retorne à página inicial para continuar navegando.
      </p>
      <div className="not-found-actions">
        <Link to="/" className="not-found-cta">
          ← VOLTAR PARA O INÍCIO
        </Link>
      </div>
    </section>
  );
}
