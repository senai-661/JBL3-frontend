import { type JSX } from 'react';
import Navegacao from '../../components/Navegacao/Navegacao';
import { Rodape } from '../../components/Rodape/Rodape';
import FormCliente from '../../components/Formularios/FormCliente/FormCliente';

function PCliente(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navegacao />
      <main className="container mx-auto px-4 py-8 flex-1">
        <FormCliente />
      </main>
      <Rodape />
    </div>
  );
}

export default PCliente;
