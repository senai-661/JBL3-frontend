import type { CompraDTO } from '../dto/CompraDTO.js';

class CompraRequests {
  private static baseUrl = "http://localhost:3333/api/compras";

  static async get(id: number): Promise<CompraDTO> {
    const response = await fetch(`${this.baseUrl}/${id}`);
    if (!response.ok) {
      throw new Error("Erro ao buscar compra");
    }
    return response.json();
  }

  static async getAll(): Promise<CompraDTO[]> {
    const response = await fetch(this.baseUrl);
    if (!response.ok) {
      throw new Error("Erro ao buscar compras");
    }
    return response.json();
  }

  static async finalizarCompra(compra: CompraDTO): Promise<CompraDTO> {
    console.log("Compra enviada:", compra);
    await new Promise((resolve) => setTimeout(resolve, 200));
    return compra;
  }
}

export default CompraRequests;