import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PHome from './pages/PHome/PHome'
import PLogin from './pages/PLogin/PLogin'
import PRegister from './pages/PRegister/PRegister'
import PListagemCliente from './pages/PListagem/PListagemCliente/PListagemCliente'
import PListagemCompra from './pages/PListagem/PListagemCompra/PListagemCompra'
import PListagemProduto from './pages/PListagem/PListagemProduto/PListagemProduto'
import PLoja from './pages/PLoja/PLoja'
import PCarrinho from './pages/PCarrinho/PCarrinho'
import PContato from './pages/PContato/PContato'
import PDetalheCliente from './pages/PDetalhe/PDetalheCliente/PDetalheCliente'
import PCliente from './pages/PCliente/PCliente'
// import ProtectedRoute from './components/Rotas/ProtectedRoutes'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PHome />} />
        <Route path='/login' element={<PLogin />} />
        <Route path='/register' element={<PRegister />} />
        <Route path='/loja' element={<PLoja />} />
        <Route path='/carrinho' element={<PCarrinho />} />
        <Route path='/contato' element={<PContato />} />
        <Route path='/lista/clientes' element={<PListagemCliente />} />
        <Route path='/lista/compras' element={<PListagemCompra />} />
        <Route path='/lista/produtos' element={<PListagemProduto />} />
        <Route path='/clientes/novo' element={<PCliente />} />
        <Route path='/detalhes/cliente/:id_cliente' element={<PDetalheCliente />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App