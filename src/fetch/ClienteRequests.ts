  
import type { ClienteDTO } from '../dto/ClienteDTO.js';
class ClienteRequests {
    private serverUrl: string;
    private endpointClientes: string;

    
    constructor() {
        this.serverUrl = 'http://localhost:3333';
        this.endpointClientes = '/api/clientes';
    }

    
    async getClientes(): Promise<ClienteDTO[]> {
        try {
            const response = await fetch(`${this.serverUrl}${this.endpointClientes}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Falha ao obter a lista de clientes');
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erro: ', error);
            throw error;
        }
    }

    static async get(id: number): Promise<ClienteDTO> {
        try {
            const response = await fetch(`http://localhost:3333/api/clientes/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Falha ao obter o cliente');
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erro: ', error);
            throw error;
        }
    }
}

export default ClienteRequests;

