import { type JSX } from 'react';
import { useCart } from '../../context/CartContext';

function Carrinho(): JSX.Element {
  const { items, remove, updateQty, clear } = useCart();

  const total = items.reduce((s, i) => s + i.preco * i.quantidade, 0);

  if (!items || items.length === 0) {
    return <div className="p-6 text-center text-gray-600">Seu carrinho está vazio.</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Seu Carrinho</h2>
      <div className="space-y-4">
        {items.map(item => (
          <div key={item.idProduto} className="flex items-center gap-4 bg-white p-4 rounded shadow">
            <div className="flex-1">
              <div className="font-semibold">{item.nome}</div>
              <div className="text-sm text-gray-500">R$ {item.preco.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(item.idProduto, item.quantidade - 1)} className="px-2 py-1 bg-gray-200 rounded">-</button>
              <div className="px-3">{item.quantidade}</div>
              <button onClick={() => updateQty(item.idProduto, item.quantidade + 1)} className="px-2 py-1 bg-gray-200 rounded">+</button>
            </div>
            <div className="w-24 text-right">R$ {(item.preco * item.quantidade).toFixed(2)}</div>
            <button onClick={() => remove(item.idProduto)} className="ml-4 text-red-600">Remover</button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between bg-white p-4 rounded shadow">
        <div className="text-lg">Total:</div>
        <div className="text-2xl font-bold text-amber-500">R$ {total.toFixed(2)}</div>
      </div>

      <div className="mt-4 flex gap-3">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Finalizar compra</button>
        <button onClick={() => clear()} className="bg-red-100 text-red-700 px-4 py-2 rounded">Limpar</button>
      </div>
    </div>
  );
}

export default Carrinho;
