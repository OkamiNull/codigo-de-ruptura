import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { EstruturaPrincipal } from '../estruturas/EstruturaPrincipal.jsx';
import { Inicio } from '../paginas/Inicio.jsx';
import { Misoginia } from '../paginas/Misoginia.jsx';
import { Homofobia } from '../paginas/Homofobia.jsx';
import { Racismo } from '../paginas/Racismo.jsx';
import { Transfobia } from '../paginas/Transfobia.jsx';
import { Biografia } from '../paginas/Biografia.jsx';
import { PaginaNaoEncontrada } from '../paginas/PaginaNaoEncontrada.jsx';

export function RotasApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EstruturaPrincipal />}>
          <Route index element={<Inicio />} />
          <Route path="misoginia" element={<Misoginia />} />
          <Route path="homofobia" element={<Homofobia />} />
          <Route path="racismo" element={<Racismo />} />
          <Route path="transfobia" element={<Transfobia />} />
          <Route path="biografias/:slug" element={<Biografia />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
