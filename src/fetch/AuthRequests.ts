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
            const respostaAPI = await fetch('http://localhost:3333/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: credentials.email, senha: credentials.senha })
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

    async register(user: { nome: string; email: string; senha: string }): Promise<{ success: boolean; message?: string }> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.endpointAuth}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(user)
            });

            if (respostaAPI.ok) {
                return { success: true };
            } else {
                let message = '';
                try {
                    const json = await respostaAPI.json();
                    message = json.message || JSON.stringify(json);
                } catch (e) {
                    message = await respostaAPI.text();
                }
                console.error('Erro registro:', message);
                return { success: false, message };
            }
        } catch (error) {
            console.error(`Erro ao registrar usuário. ${error}`);
            return { success: false, message: String(error) };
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