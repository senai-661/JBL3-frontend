import { type JSX } from 'react';
import Navegacao from '../../components/Navegacao/Navegacao';
import FormRegister from '../../components/Formularios/FormRegister/FormRegister';
import { Rodape } from '../../components/Rodape/Rodape';

function PRegister(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col">
      <Navegacao />

      <FormRegister />

      <Rodape />
    </div>
  );
}

export default PRegister;
