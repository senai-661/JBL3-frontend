import { type JSX, useState } from 'react';
import AuthRequests from '../../../fetch/AuthRequests.js';
import { useNavigate } from 'react-router-dom';

function LoginForm(): JSX.Element {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const navigate = useNavigate();

    interface LoginData {
        email: string;
        senha: string;
    }

    interface FormEvent {
        preventDefault: () => void;
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const login: LoginData = { email: email, senha: senha };

        try {
            if (await AuthRequests.login(login)) {
                navigate('/');
            } else {
                alert('Credenciais inválidas.');
            }
        } catch (error) {
            console.error(`Erro ao tentar fazer login: ${error}`);
            alert('Erro ao fazer login, verifique se usuário e/ou senha estão corretos.');
        }
    };

    return (
        <section className="flex justify-center items-start py-12 bg-gray-50 min-h-[70vh]">
            <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold mb-4 text-center text-slate-800">Entrar na sua conta</h2>

                <label className="block mb-3">
                    <span className="text-sm text-slate-600">E-mail</span>
                    <input type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full border rounded px-3 py-2" />
                </label>

                <label className="block mb-4">
                    <span className="text-sm text-slate-600">Senha</span>
                    <input type="password" placeholder="********" value={senha} onChange={(e) => setSenha(e.target.value)} required className="mt-1 block w-full border rounded px-3 py-2" />
                </label>

                <button type="submit" className="w-full bg-amber-500 text-blue-900 font-semibold py-2 rounded">Entrar</button>

                <p className="text-center text-sm text-slate-600 mt-4">Ainda não tem conta? <a href="/register" className="text-blue-600 underline">Cadastre-se</a></p>
            </form>
        </section>
    );
}

export default LoginForm;