import { useEffect, useState } from "react";
import type { ProdutoDTO } from '../../dto/ProdutoDTO.js';
import { listarProdutos } from '../../fetch/ProdutoRequests.js';
const PHome = () => {
  const [produtos, setProdutos] = useState<ProdutoDTO[]>([]);

  useEffect(() => {
    listarProdutos().then(setProdutos);
  }, []);

  return (
    <div>
      <h2>Produtos</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {produtos.map((p) => (
          <div key={p.idProduto} style={{
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "8px"
          }}>
            <h3>{p.nome}</h3>
            <p>{p.marca}</p>
            <p>R$ {p.preco}</p>
            <button onClick={() => alert(`Comprou ${p.nome}`)}>
              Comprar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PHome;

