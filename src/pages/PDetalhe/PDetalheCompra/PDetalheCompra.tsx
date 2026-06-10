import { type JSX } from "react";
import Navegacao from "../../../components/Navegacao/Navegacao";
import DetalheCompra from "../../../components/Listagens/DetalheCompra/DetalheCompra";
import { Rodape } from "../../../components/Rodape/Rodape";
import { useParams } from "react-router-dom";

function PDetalheCompra(): JSX.Element {
    const { id_compra } = useParams();  // Recebe o ID do registro acessado

    return (
        <div className="min-h-screen flex flex-col">
            <Navegacao />
            <DetalheCompra id_compra={Number(id_compra)} />  {/* Envia o ID para o componente */}
            <Rodape />
        </div>
    );
}

export default PDetalheCompra;