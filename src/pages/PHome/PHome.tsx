import { useEffect, useState } from "react";
import type { ProdutoDTO } from '../../dto/ProdutoDTO.js';
import { listarProdutos } from '../../fetch/ProdutoRequests.js';
import Navegacao from '../../components/Navegacao/Navegacao';
import { Rodape } from '../../components/Rodape/Rodape';

const PHome = () => {
  const [produtos, setProdutos] = useState<ProdutoDTO[]>([]);

  useEffect(() => {
    listarProdutos().then(setProdutos).catch(() => setProdutos([]));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navegacao />

      <main className="flex-1">
        <section className="bg-blue-600 text-white py-12">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Cuidando da sua saúde todos os dias</h1>
              <p className="mt-2">Qualidade, confiança e os melhores preços para você e sua família.</p>
              <button className="mt-4 bg-orange-400 text-white px-4 py-2 rounded">Ver Ofertas</button>
            </div>
            <div className="hidden md:block">
              <img src="/assets/banner-placeholder.png" alt="banner" className="w-80 h-40 object-cover rounded" />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-10">
          <h2 className="text-2xl font-semibold mb-6">Produtos em destaque</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {produtos.slice(0,6).map((p) => (
              <div key={p.idProduto} className="bg-white p-4 rounded shadow">
                <div className="h-40 bg-gray-100 flex items-center justify-center mb-3">
                  <img src={p.urlImagem || '/assets/product-placeholder.png'} alt={p.nome} className="max-h-full" />
                </div>
                <h3 className="font-semibold">{p.nome}</h3>
                <p className="text-sm text-gray-600">{p.marca}</p>
                <p className="mt-2 font-bold">R$ {p.preco}</p>
                <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded">Comprar</button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Rodape />
    </div>
  );
};

export default PHome;

