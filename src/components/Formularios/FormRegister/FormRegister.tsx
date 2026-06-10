import { type JSX, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthRequests from '../../../fetch/AuthRequests.js';

function FormRegister(): JSX.Element {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const result = await AuthRequests.register({ nome, email, senha });
      if (result.success) {
        alert('Cadastro realizado com sucesso. Faça login.');
        navigate('/login');
      } else {
        const message = result.message || 'Erro no cadastro. Verifique os dados e tente novamente.';
        alert(message);
      }
    } catch (err) {
      console.error(err);
      alert('Erro ao cadastrar usuário. Verifique os dados.');
    }
  };

  return (
    <section className="flex justify-center py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Cadastrar</h2>

        <label className="block mb-3">
          <span className="text-sm">Nome</span>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>

        <label className="block mb-3">
          <span className="text-sm">E-mail</span>
          <input type="email" className="mt-1 block w-full border rounded px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Senha</span>
          <input type="password" className="mt-1 block w-full border rounded px-3 py-2" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </label>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Cadastrar</button>
      </form>
    </section>
  );
}

export default FormRegister;
