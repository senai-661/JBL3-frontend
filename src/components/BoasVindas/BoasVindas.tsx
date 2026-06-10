import type { ProdutoDTO } from '../../dto/ProdutoDTO';
export const listarProdutos = async (): Promise<ProdutoDTO[]> => {
    const response = await fetch('/api/produtos')
    const data = await response.json()
    return data
};
export class ProdutoRequests {
  private static baseUrl = "http://localhost:8080/api/produtos";
  

  public static async getAllProdutos(): Promise<ProdutoDTO[]> {
    const response = await fetch(this.baseUrl);
    if (!response.ok) {
      throw new Error("Erro ao buscar produtos");
    }
    return response.json();
  }

  public static async getProdutoById(id: number): Promise<ProdutoDTO> {
    const response = await fetch(`${this.baseUrl}/${id}`);
    if (!response.ok) {
      throw new Error("Erro ao buscar produto");
    }
    return response.json();
  }

  public static async createProduto(produto: ProdutoDTO): Promise<ProdutoDTO> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(produto),
    });
    if (!response.ok) {
      throw new Error("Erro ao criar produto");
    }
    return response.json();
  }

  public static async updateProduto(id: number, produto: ProdutoDTO): Promise<ProdutoDTO> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(produto),
    });
    if (!response.ok) {
      throw new Error("Erro ao atualizar produto");
    }
    return response.json();
  }

  public static async deleteProduto(id: number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Erro ao excluir produto");
    }
  }

}