import { type JSX, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClienteRequests from '../../../fetch/ClienteRequests';
import type { ClienteDTO } from '../../../dto/ClienteDTO';

function FormCliente(): JSX.Element {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [situacao, setSituacao] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      const cliente: ClienteDTO = { nome, cpf, telefone, situacao };
      const created = await new ClienteRequests().createCliente(cliente);
      alert('Cliente cadastrado com sucesso. ID: ' + (created.idCliente ?? '—'));
      navigate('/lista/clientes');
    } catch (err: any) {
      console.error(err);
      alert('Erro ao cadastrar cliente: ' + (err?.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex justify-center py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Cadastrar Cliente</h2>

        <label className="block mb-3">
          <span className="text-sm">Nome</span>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>

        <label className="block mb-3">
          <span className="text-sm">CPF</span>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={cpf} onChange={(e) => setCpf(e.target.value)} required />
        </label>

        <label className="block mb-3">
          <span className="text-sm">Telefone</span>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={telefone} onChange={(e) => setTelefone(e.target.value)} required />
        </label>

        <label className="flex items-center gap-2 mb-4">
          <input type="checkbox" checked={situacao} onChange={(e) => setSituacao(e.target.checked)} />
          <span className="text-sm">Ativo</span>
        </label>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded" disabled={loading}>{loading ? 'Enviando...' : 'Cadastrar'}</button>
      </form>
    </section>
  );
}

export default FormCliente;
