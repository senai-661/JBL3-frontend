import { type JSX, useState } from 'react';
import Navegacao from '../../components/Navegacao/Navegacao';
import { Rodape } from '../../components/Rodape/Rodape';

const PContato = (): JSX.Element => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus('Enviando...');
    try {
      const res = await fetch('http://localhost:3333/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, mensagem })
      });
      if (res.ok) {
        setStatus('Mensagem enviada com sucesso.');
        setNome(''); setEmail(''); setMensagem('');
      } else {
        const txt = await res.text();
        setStatus(`Erro: ${txt}`);
      }
    } catch (err) {
      console.error(err);
      setStatus('Erro ao enviar mensagem.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navegacao />
      <main className="container mx-auto px-4 py-10 flex-1">
        <h1 className="text-2xl font-bold mb-4">Contato</h1>
        <div className="max-w-lg bg-white p-6 rounded shadow">
          <form onSubmit={handleSubmit}>
            <label className="block mb-3">
              <span className="text-sm text-gray-600">Nome</span>
              <input value={nome} onChange={(e) => setNome(e.target.value)} required className="mt-1 block w-full border rounded px-3 py-2" />
            </label>
            <label className="block mb-3">
              <span className="text-sm text-gray-600">E-mail</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full border rounded px-3 py-2" />
            </label>
            <label className="block mb-3">
              <span className="text-sm text-gray-600">Mensagem</span>
              <textarea value={mensagem} onChange={(e) => setMensagem(e.target.value)} required className="mt-1 block w-full border rounded px-3 py-2 h-28" />
            </label>
            <div className="flex items-center gap-3">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Enviar</button>
              <div className="text-sm text-gray-600">{status}</div>
            </div>
          </form>
        </div>
      </main>
      <Rodape />
    </div>
  );
};

export default PContato;
