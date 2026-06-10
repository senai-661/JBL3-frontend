  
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

    async createCliente(cliente: ClienteDTO): Promise<ClienteDTO> {
        try {
            const response = await fetch(`${this.serverUrl}${this.endpointClientes}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(cliente)
            });

            if (!response.ok) {
                const text = await response.text();
                throw new Error(text || 'Falha ao criar cliente');
            }

            return await response.json();
        } catch (error) {
            console.error('Erro ao criar cliente:', error);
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

