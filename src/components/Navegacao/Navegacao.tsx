import { type JSX, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthRequests from '../../fetch/AuthRequests.js';

function Navegacao(): JSX.Element {
    const navigate = useNavigate();

    const handleLogout = () => {
        AuthRequests.logout();
        navigate('/');
    };

    const [count, setCount] = useState(0);

    useEffect(() => {
        const getCount = () => {
            try {
                const raw = localStorage.getItem('cart') || '[]';
                const arr = JSON.parse(raw);
                const total = Array.isArray(arr) ? arr.reduce((s: number, i: any) => s + (i.quantidade || 0), 0) : 0;
                setCount(total);
            } catch {
                setCount(0);
            }
        };
        getCount();
        window.addEventListener('storage', getCount);
        return () => window.removeEventListener('storage', getCount);
    }, []);

    return (
        <header className="bg-blue-700 text-white">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link to="/" className="flex items-center gap-3">
                        <img src="/assets/logo.svg" alt="logo" className="h-10" />
                    </Link>

                                        <nav className="hidden md:flex gap-6 items-center">
                                                <Link to="/" className="hover:underline">Início</Link>
                                                <Link to="/loja" className="hover:underline">Loja</Link>
                                                <Link to="/lista/produtos" className="hover:underline">Administrar</Link>
                                                <Link to="/contato" className="hover:underline">Contato</Link>
                                                <Link to="/clientes/novo" className="hover:underline">Cadastrar Cliente</Link>
                                        </nav>
                </div>

                <div className="flex-1 mx-4">
                    <div className="relative">
                        <input placeholder="Busque medicamentos, marcas ou categorias" className="w-full rounded-full px-4 py-2 text-sm focus:outline-none" />
                        <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-amber-400 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">Buscar</button>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/carrinho" className="hidden sm:inline-flex items-center gap-2 bg-amber-400 text-blue-800 px-3 py-2 rounded-full font-semibold">
                        <span>Carrinho</span>
                        {count > 0 && <span className="bg-blue-800 text-white text-xs px-2 py-0.5 rounded-full">{count}</span>}
                    </Link>
                    {!AuthRequests.isAuthenticated() ? (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="text-sm">Entrar</Link>
                            <Link to="/register" className="bg-white text-blue-700 px-3 py-1 rounded">Cadastrar</Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <span className="text-sm">Olá, usuário</span>
                            <button onClick={handleLogout} className="text-sm underline">Sair</button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Navegacao;