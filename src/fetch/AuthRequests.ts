import type { ClienteDTO } from "../dto/ClienteDTO";

interface LoginCredentials {
    email: string;
    senha: string;
}

interface LoginResponse {
    token: string;
    usuario?: ClienteDTO;
}

class AuthRequests {
    private serverURL;
    private endpointAuth;

    constructor() {
        this.serverURL = `http://localhost:3333`;
        this.endpointAuth = `/api/auth`;
    }

    async login(credentials: LoginCredentials): Promise<boolean> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.endpointAuth}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(credentials)
            });

            if (respostaAPI.ok) {
                const data: LoginResponse = await respostaAPI.json();
                localStorage.setItem('token', data.token);
                if (data.usuario) {
                    localStorage.setItem('usuario', JSON.stringify(data.usuario));
                }
                return true;
            } else {
                throw new Error("Falha na autenticação.");
            }
        } catch (error) {
            console.error(`Erro ao fazer login. ${error}`);
            return false;
        }
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    isAuthenticated(): boolean {
        return !!localStorage.getItem('token');
    }
}

export default new AuthRequests();