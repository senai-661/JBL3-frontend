import { useEffect, useState, type JSX } from 'react';
import Navegacao from '../../components/Navegacao/Navegacao';
import { Rodape } from '../../components/Rodape/Rodape';
import type { ProdutoDTO } from '../../dto/ProdutoDTO';
import { listarProdutos } from '../../components/BoasVindas/BoasVindas';
import { useCart } from '../../context/CartContext';

const PLoja = (): JSX.Element => {
  const [produtos, setProdutos] = useState<ProdutoDTO[]>([]);

  useEffect(() => {
    listarProdutos().then(setProdutos).catch(() => setProdutos([]));
  }, []);
  const { add } = useCart();

  const addToCart = (p: ProdutoDTO) => {
    add({ idProduto: p.idProduto, nome: p.nome, preco: Number(p.preco) }, 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navegacao />

      <main className="container mx-auto px-4 py-10 flex-1">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Loja de Medicamentos</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {produtos.length > 0 ? (
            produtos.map((p) => (
              <div key={p.idProduto} className="bg-white rounded-lg shadow p-4 flex flex-col">
                <div className="h-40 bg-gray-100 flex items-center justify-center mb-3">
                  <img src={p.urlImagem || '/assets/product-placeholder.svg'} alt={p.nome} className="max-h-full" />
                </div>
                <h3 className="font-semibold text-lg">{p.nome}</h3>
                <p className="text-sm text-gray-500 mb-2">{p.marca}</p>
                <div className="mt-auto flex items-center justify-between">
                  <div className="text-xl font-bold text-amber-500">R$ {p.preco}</div>
                  <div className="flex gap-2">
                    <button onClick={() => addToCart(p)} className="bg-emerald-500 text-white px-3 py-1 rounded">Adicionar</button>
                    <button className="bg-blue-600 text-white px-3 py-1 rounded">Comprar</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500">Nenhum produto disponível no momento.</div>
          )}
        </div>
      </main>

      <Rodape />
    </div>
  );
};

export default PLoja;
