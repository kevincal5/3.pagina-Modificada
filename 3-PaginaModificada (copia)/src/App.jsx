import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import MenuSuperior from './componentes/menu.jsx'
import ListaImagenes from './componentes/cuerpo.jsx'
import Pie from './componentes/footer.jsx'
import Autor from './componentes/autor.jsx'
import Pagina404 from './componentes/pagina404.jsx'
import MostrarProducto from './componentes/mostrarProducto.jsx'

function App() {
  const [total, setTotal] = useState(0)
  const [productos, setProductos] = useState([])
  return (
    <>
      <div className="App">
        <header>
          <MenuSuperior total={total} productos={productos} setProductos={setProductos} setTotal={setTotal} />
        </header>
        <main>
          <Routes>
            <Route path="/" element={<ListaImagenes setTotal={setTotal} setProductos={setProductos} total={total} productos={productos} />} />
            <Route path="/autor" element={<Autor />} />
            <Route path="/producto/:id" element={<MostrarProducto />} />
            <Route path="*" element={<Pagina404 />} />
          </Routes>
        </main>
        <footer>
          <Pie setProductos={setProductos} productos={productos} total={total} setTotal={setTotal} />
        </footer>
      </div>
    </>
  )
}

export default App
